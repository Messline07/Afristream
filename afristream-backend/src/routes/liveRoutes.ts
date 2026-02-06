import { Router } from 'express';
import { createLive, getLives, getLiveById, onPublish, onPublishDone } from '../controllers/liveController';
import { requireAuth, requireCreator } from '../middlewares/auth';

const router = Router();

// Client routes
router.post('/create', requireAuth, requireCreator, createLive);
router.get('/', getLives);
router.get('/:id', getLiveById);

// Nginx Webhooks
// Note: These should be protected or IP whitelisted in production
router.post('/webhook/publish', onPublish);
router.post('/webhook/done', onPublishDone);

export default router;
