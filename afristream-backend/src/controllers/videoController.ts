import { Request, Response, NextFunction } from 'express';
import prisma from '../config/database';
import { AuthRequest } from '../middlewares/auth';
import { z } from 'zod';

const createVideoSchema = z.object({
    title: z.string().min(3),
    description: z.string().optional(),
});

export const uploadVideo = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        if (!req.user) return res.status(401).json({ message: 'Unauthorized' });

        // Check files
        const files = req.files as { [fieldname: string]: Express.Multer.File[] };
        if (!files || !files.video) {
            return res.status(400).json({ message: 'Video file is required' });
        }

        const { title, description } = createVideoSchema.parse(req.body);
        const videoFile = files.video[0];
        const thumbnailFile = files.thumbnail ? files.thumbnail[0] : null;

        // Construct URL based on server address (for local dev)
        const baseUrl = process.env.BASE_URL || 'http://localhost:3001';
        const videoUrl = `${baseUrl}/uploads/videos/${videoFile.filename}`;
        const thumbnailUrl = thumbnailFile
            ? `${baseUrl}/uploads/thumbnails/${thumbnailFile.filename}`
            : null;

        const video = await prisma.video.create({
            data: {
                title,
                description,
                videoUrl,
                thumbnailUrl,
                creatorId: req.user.userId,
                type: 'VOD',
            },
        });

        res.status(201).json(video);
    } catch (error) {
        next(error);
    }
};

export const getVideos = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const videos = await prisma.video.findMany({
            orderBy: { createdAt: 'desc' },
            include: {
                creator: {
                    select: {
                        id: true,
                        channelName: true,
                        email: true, // Optional: might want to hide email
                    }
                }
            }
        });

        res.json(videos);
    } catch (error) {
        next(error);
    }
};

export const getVideoById = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const video = await prisma.video.findUnique({
            where: { id: id as string },
            include: {
                creator: {
                    select: {
                        id: true,
                        channelName: true,
                        email: true,
                    }
                }
            }
        });

        if (!video) {
            return res.status(404).json({ message: 'Video not found' });
        }

        res.json(video);
    } catch (error) {
        next(error);
    }
};

export const incrementView = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        await prisma.video.update({
            where: { id: id as string },
            data: {
                views: {
                    increment: 1
                }
            }
        });
        res.status(200).json({ message: 'View incremented' });
    } catch (error) {
        next(error);
    }
};
