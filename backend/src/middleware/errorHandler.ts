import { NextFunction, Request, Response } from 'express';
import { BaseException } from '../exceptions';
import { logger } from '../logger';

export const errorHandler = (err: Error, req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof BaseException) {
    logger.error(err.message, { stack: err.stack, code: err.code });
    return res.status(err.status).json({
      status: err.status,
      message: err.message,
      code: err.code,
      details: err.details ?? null,
    });
  }

  logger.error(err.message, { stack: err.stack });
  res.status(500).json({ status: 500, message: 'Internal server error' });
};
