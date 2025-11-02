import { Router } from 'express';
import { authenticate } from '../middleware/auth';

const router = Router();

// Apply authentication to all routes
router.use(authenticate);

// GET /api/subscriptions - List all GCP subscriptions
router.get('/', (req, res) => {
  res.json({ message: 'Get all subscriptions - to be implemented' });
});

// GET /api/subscriptions/:id - Get subscription details
router.get('/:id', (req, res) => {
  res.json({ message: `Get subscription ${req.params.id} - to be implemented` });
});

// POST /api/subscriptions - Create new subscription
router.post('/', (req, res) => {
  res.json({ message: 'Create subscription - to be implemented' });
});

// PUT /api/subscriptions/:id - Update subscription
router.put('/:id', (req, res) => {
  res.json({ message: `Update subscription ${req.params.id} - to be implemented` });
});

// DELETE /api/subscriptions/:id - Delete subscription
router.delete('/:id', (req, res) => {
  res.json({ message: `Delete subscription ${req.params.id} - to be implemented` });
});

// GET /api/subscriptions/:id/billing - Get billing info
router.get('/:id/billing', (req, res) => {
  res.json({ message: `Get billing for ${req.params.id} - to be implemented` });
});

export default router;
