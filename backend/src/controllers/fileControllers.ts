import { Request, Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
import { uploadFile, getFileById, listFiles } from '../services/fileService';
import { logger } from '../logger';
import { controllerV1 } from './generalController';
import { BadRequestException, UnauthorizedException } from '../exceptions';

export async function uploadFileController(req: AuthRequest, res: Response) {
  return controllerV1(req, res, async () => {
    if (!req.user) {
      throw new UnauthorizedException();
    }

    const file = req.file;
    if (!file) {
      throw new BadRequestException('File is required');
    }

    const record = await uploadFile(
      req.user.id,
      file.originalname,
      file.path,
      file.mimetype,
      file.size,
    );
    return { status: 201, data: { file: record } };
  });
}

export async function getFileController(req: AuthRequest, res: Response) {
  return controllerV1(req, res, async () => {
    if (!req.user) {
      throw new UnauthorizedException();
    }

    const { id } = req.params;
    const file = await getFileById(id, req.user!.id);
    return { data: { file } };
  });
}

export async function listUserFilesC(req: AuthRequest, res: Response) {
  return controllerV1(req, res, async () => {
    if (!req.user) {
      throw new UnauthorizedException();
    }

    const index = parseInt(req.query.index?.toString() ?? '1') || 1;

    const { files, pageCount, pageIndex, totalCount } = await listFiles(req.user!.id, index);
    return { data: { files, pageCount, pageIndex, totalCount } };
  });
}

export async function webhookHandler(req: Request, res: Response) {
  return controllerV1(req, res, async () => {
    logger.info('Webhook received', req.body);
    return { data: { ok: true } };
  });
}
