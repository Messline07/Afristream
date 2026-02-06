import { Router } from 'express';
import { initiatePayment, momoWebhook } from '../controllers/paymentController';
import { requireAuth } from '../middlewares/auth';

const router = Router();

router.post('/initiate', requireAuth, initiatePayment);
router.post('/webhook/momo', momoWebhook);
// router.post('/webhook/celtiis', celtiisWebhook);

export default router;
