import multer from 'multer';
import path from 'path';
import fs from 'fs';

// Ensure upload directories exist
const uploadDirs = [
    'uploads/videos',
    'uploads/thumbnails',
    'uploads/avatars'
];

uploadDirs.forEach(dir => {
    const fullPath = path.join(__dirname, '../../', dir);
    if (!fs.existsSync(fullPath)) {
        fs.mkdirSync(fullPath, { recursive: true });
    }
});

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        if (file.fieldname === 'video') {
            cb(null, 'uploads/videos');
        } else if (file.fieldname === 'thumbnail') {
            cb(null, 'uploads/thumbnails');
        } else {
            cb(null, 'uploads/avatars');
        }
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

export const upload = multer({
    storage: storage,
    limits: {
        fileSize: 500 * 1024 * 1024, // 500 MB limit
    },
    fileFilter: (req, file, cb: any) => {
        if (file.fieldname === 'video') {
            if (!file.mimetype.startsWith('video/')) {
                return cb(new Error('Only video files are allowed!'));
            }
        } else if (file.fieldname === 'thumbnail' || file.fieldname === 'avatar') {
            if (!file.mimetype.startsWith('image/')) {
                return cb(new Error('Only image files are allowed!'));
            }
        }
        cb(null, true);
    }
});
