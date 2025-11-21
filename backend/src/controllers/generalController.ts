import { Request, Response } from 'express';
import { BaseException } from '../exceptions';
import { logger } from '../logger';

function prepareStandardResponse(status: number, message: string | null, data: any) {
  return { status, message, data };
}

export async function controllerV1(
  _req: Request,
  res: Response,
  callback: () => Promise<{
    status?: number;
    message?: string | null;
    data: any;
  }>,
) {
  try {
    const result = await callback();

    const statusCode = result.status ?? 200;
    const response = prepareStandardResponse(statusCode, result.message ?? null, result.data);
    return res.status(statusCode).json(response);
  } catch (error) {
    // base exception
    if (error instanceof BaseException) {
      const response = prepareStandardResponse(error.status, error.message ?? null, {
        error: error.details,
      });
      return res.status(error.status).json(response);
    }

    // unknown error, send 500
    logger.error('Unhandled controller error', {
      error: (error as Error).message,
      stack: (error as Error).stack,
    });
    const response = prepareStandardResponse(500, 'Internal server error', {});
    return res.status(500).json(response);
  }
}
