import { Router } from 'express';
import authRoutes from './auth.js';
import ticketRoutes from './tickets.js';
import userRoutes from './users.js';

const router = Router();

// Domain Routes
router.use('/auth', authRoutes);
router.use('/tickets', ticketRoutes);
router.use('/users', userRoutes);

// Health check endpoint
router.get('/health', (req, res) => {
  res.json({ success: true, message: 'API X2D Ticket App is running' });
});

export default router;
