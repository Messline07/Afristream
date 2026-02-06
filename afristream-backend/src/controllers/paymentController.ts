import { Request, Response, NextFunction } from 'express';
import prisma from '../config/database';
import { AuthRequest } from '../middlewares/auth';
import { initiateMomoPayment } from '../services/momo.service';
import { initiateCeltiisPayment } from '../services/celtiis.service';
import { z } from 'zod';

const paymentSchema = z.object({
    amount: z.number().min(100),
    phoneNumber: z.string().min(8),
    method: z.enum(['MOMO', 'CELTIIS']),
});

export const initiatePayment = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        if (!req.user) return res.status(401).json({ message: 'Unauthorized' });

        const { amount, phoneNumber, method } = paymentSchema.parse(req.body);

        let paymentResult;
        if (method === 'MOMO') {
            paymentResult = await initiateMomoPayment(amount, phoneNumber);
        } else {
            paymentResult = await initiateCeltiisPayment(amount, phoneNumber);
        }

        const payment = await prisma.payment.create({
            data: {
                userId: req.user.userId,
                amount,
                method,
                status: 'PENDING',
                phoneNumber,
                transactionId: paymentResult.transactionId,
            },
        });

        res.status(201).json({
            message: 'Payment initiated',
            paymentId: payment.id,
            transactionId: payment.transactionId,
        });
    } catch (error) {
        next(error);
    }
};

export const momoWebhook = async (req: Request, res: Response, next: NextFunction) => {
    try {
        // In production, verify signature
        const { externalId, status } = req.body;

        if (status === 'SUCCESSFUL') {
            const payment = await prisma.payment.findFirst({
                where: { transactionId: externalId },
            });

            if (payment) {
                await prisma.payment.update({
                    where: { id: payment.id },
                    data: { status: 'SUCCESS' },
                });

                // Update user subscription
                await prisma.user.update({
                    where: { id: payment.userId },
                    data: {
                        subscriptionStatus: 'PREMIUM',
                        subscriptionExpiry: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days
                    },
                });
            }
        }

        res.status(200).send('OK');
    } catch (error) {
        next(error);
    }
};
