import { Router } from 'express';
import healthRoutes from './health.routes.js';
<<<<<<< HEAD
=======
import chapterRoutes from './chapters.routes.js';
import authRoutes from './auth.routes.js';
import progressRoutes from './progress.routes.js';
import testRoutes from './tests.routes.js';
import examRoutes from './exam.routes.js';
>>>>>>> 42c36799d94a1b98a91202922ffab1ada18ce517

const router = Router();

router.use('/health', healthRoutes);
<<<<<<< HEAD
// TODO: router.use('/chapters', chapterRoutes);   // learning page
// TODO: router.use('/tests', testRoutes);         // testing page
// TODO: router.use('/progress', progressRoutes);  // user progression

export default router;
=======
router.use('/chapters', chapterRoutes);
router.use('/auth', authRoutes);
router.use('/progress', progressRoutes);
router.use('/tests', testRoutes);
router.use('/exam', examRoutes);

export default router;
>>>>>>> 42c36799d94a1b98a91202922ffab1ada18ce517
