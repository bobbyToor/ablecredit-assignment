import { Router } from 'express';
import authRoutes from './authRoutes';
import fileRoutes from './fileRoutes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/', fileRoutes);

export default router;
