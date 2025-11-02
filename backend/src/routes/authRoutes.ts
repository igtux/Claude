import { Router } from 'express';
// Import controller when created
// import * as authController from '../controllers/authController';

const router = Router();

// POST /api/auth/login
router.post('/login', (req, res) => {
  res.json({ message: 'Login endpoint - to be implemented' });
});

// POST /api/auth/register
router.post('/register', (req, res) => {
  res.json({ message: 'Register endpoint - to be implemented' });
});

// POST /api/auth/refresh
router.post('/refresh', (req, res) => {
  res.json({ message: 'Refresh token endpoint - to be implemented' });
});

export default router;
