import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import { config } from '../config';
import { authMiddleware } from '../middleware/authMiddleware';
import {
  getFileController,
  listUserFilesC,
  uploadFileController,
} from '../controllers/fileControllers';
import { ensureUploadDir } from '../services/fileService';

ensureUploadDir();

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, config.uploadDir),
  filename: (_req, file, cb) => {
    const timestamp = Date.now();
    const ext = path.extname(file.originalname);
    const base = path.basename(file.originalname, ext).replace(/\s+/g, '_');
    cb(null, `${timestamp}-${base}${ext}`);
  },
});
const upload = multer({ storage });

const router = Router();

router.post('/upload', authMiddleware, upload.single('file'), uploadFileController);
router.get('/file/:id', authMiddleware, getFileController);
router.get('/files', authMiddleware, listUserFilesC);

export default router;
