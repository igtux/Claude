import { Router } from 'express';
import subscriptionRoutes from './subscriptionRoutes';
import vmRoutes from './vmRoutes';
import postgresRoutes from './postgresRoutes';
import dockerRoutes from './dockerRoutes';
import authRoutes from './authRoutes';

const router = Router();

// Public routes
router.use('/auth', authRoutes);

// Protected routes (will require authentication)
router.use('/subscriptions', subscriptionRoutes);
router.use('/vms', vmRoutes);
router.use('/postgres', postgresRoutes);
router.use('/docker', dockerRoutes);

export default router;
