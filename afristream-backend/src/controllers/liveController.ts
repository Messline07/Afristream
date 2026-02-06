import { Request, Response, NextFunction } from 'express';
import prisma from '../config/database';
import { AuthRequest } from '../middlewares/auth';
import { generateStreamKey } from '../utils/streamKey';
import { z } from 'zod';

const createLiveSchema = z.object({
    title: z.string().min(3),
    description: z.string().optional(),
});

export const createLive = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        if (!req.user) return res.status(401).json({ message: 'Unauthorized' });

        const { title, description } = createLiveSchema.parse(req.body);
        const streamKey = generateStreamKey();

        const live = await prisma.live.create({
            data: {
                title,
                description,
                streamKey,
                creatorId: req.user.userId,
                status: 'OFFLINE',
            },
        });

        res.status(201).json(live);
    } catch (error) {
        next(error);
    }
};

export const getLives = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const lives = await prisma.live.findMany({
            where: {
                status: 'LIVE',
            },
            include: {
                creator: {
                    select: {
                        id: true,
                        channelName: true,
                    }
                }
            },
            orderBy: {
                startedAt: 'desc',
            }
        });

        res.json(lives);
    } catch (error) {
        next(error);
    }
};

export const getLiveById = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const live = await prisma.live.findUnique({
            where: { id: id as string },
            include: {
                creator: {
                    select: {
                        id: true,
                        channelName: true,
                    }
                }
            }
        });

        if (!live) {
            return res.status(404).json({ message: 'Live not found' });
        }

        res.json(live);
    } catch (error) {
        next(error);
    }
};

// Webhooks from Nginx
export const onPublish = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { name } = req.body; // 'name' parameter from Nginx is the stream key usually, or stream name?
        // In our Nginx config: we push to /live so the stream key is the name usually.
        // Need to verify strict matching.

        // Nginx RTMP sends 'name' as the stream key if we stream to rtmp://server/app/stream_key
        const streamKey = name;

        const live = await prisma.live.findUnique({
            where: { streamKey },
        });

        if (!live) {
            return res.status(404).send('Stream key not found');
        }

        await prisma.live.update({
            where: { id: live.id },
            data: {
                status: 'LIVE',
                startedAt: new Date(),
                hlsUrl: `/hls/${streamKey}.m3u8`, // Construct HLS URL based on what Nginx generates
            }
        });

        res.status(201).send('OK');
    } catch (error) {
        next(error);
    }
};

export const onPublishDone = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { name } = req.body;
        const streamKey = name;

        const live = await prisma.live.findUnique({
            where: { streamKey },
        });

        if (live) {
            await prisma.live.update({
                where: { id: live.id },
                data: {
                    status: 'ENDED',
                    endedAt: new Date(),
                }
            });
        }

        res.send('OK');
    } catch (error) {
        next(error);
    }
};
