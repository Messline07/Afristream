import { Router } from 'express';
import { uploadVideo, getVideos, getVideoById, incrementView } from '../controllers/videoController';
import { requireAuth, requireCreator } from '../middlewares/auth';
import { upload } from '../middlewares/upload';

const router = Router();

router.post(
    '/upload',
    requireAuth,
    requireCreator,
    upload.fields([{ name: 'video', maxCount: 1 }, { name: 'thumbnail', maxCount: 1 }]),
    uploadVideo
);

router.get('/', getVideos);
router.get('/:id', getVideoById);
router.post('/:id/view', incrementView);

export default router;
