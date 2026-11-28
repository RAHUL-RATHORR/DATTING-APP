import { Request, Response } from 'express';
import { getDatabaseStatus } from '../config/db';
import { sendSuccess } from '../utils/apiResponse';

export function getHealth(_req: Request, res: Response): void {
  sendSuccess(res, 200, 'Service is healthy', {
    status: 'ok',
    service: 'ai-companion-backend',
    database: getDatabaseStatus(),
    uptimeSeconds: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  });
}
