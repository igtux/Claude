import { Request, Response, NextFunction } from 'express';
import { redisClient } from '../config/redis';
import { AppError } from './errorHandler';

const WINDOW_MS = parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000');
const MAX_REQUESTS = parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100');

export const rateLimiter = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const key = `rate_limit:${req.ip}`;
    const current = await redisClient.get(key);

    if (current && parseInt(current) >= MAX_REQUESTS) {
      throw new AppError('Too many requests, please try again later', 429);
    }

    if (current) {
      await redisClient.incr(key);
    } else {
      await redisClient.set(key, '1', { PX: WINDOW_MS });
    }

    next();
  } catch (error) {
    if (error instanceof AppError) {
      next(error);
    } else {
      // If Redis is down, allow the request
      next();
    }
  }
};
