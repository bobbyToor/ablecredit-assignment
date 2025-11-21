import fs from 'fs';
import { v4 as uuid } from 'uuid';
import { db } from '../db';
import { config } from '../config';
import { NotFoundException } from '../exceptions';
import { FileStatus, File } from '../types/fileAnalysis';
import { addToFileProcessQ } from '../queue';

export const ensureUploadDir = () => {
  if (!fs.existsSync(config.uploadDir)) {
    fs.mkdirSync(config.uploadDir, { recursive: true });
  }
};

export async function uploadFile(
  userId: string,
  originalName: string,
  storagePath: string,
  mimeType: string,
  size: number,
) {
  const id = uuid();
  const file: File = {
    id,
    user_id: userId,
    original_name: originalName,
    storage_path: storagePath,
    mime_type: mimeType,
    size_bytes: size,
    status: 'UPLOADED',
    metadata: null,
    report: null,
    failure_reason: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  await db('files').insert(file);

  await addToFileProcessQ(file.id);

  return file;
}

export async function updateFileStatus(
  id: string,
  status: FileStatus,
  extra: Partial<Pick<File, 'metadata' | 'report' | 'failure_reason'>> = {},
) {
  await db('files')
    .where({ id })
    .update({ status, ...extra, updated_at: db.fn.now() });
}

export async function getFileById(id: string, userId: string) {
  const record = await db<File>('files').where({ id, user_id: userId }).first();
  if (!record) {
    throw new NotFoundException('File not found');
  }
  return record;
}

export async function listFiles(userId: string, pageIndex: number) {
  pageIndex = Math.max(1, pageIndex);

  const LIMIT_PER_PAGE = 10;

  const files: File[] = await db('files')
    .where({ user_id: userId })
    .orderBy('created_at', 'desc')
    .offset((pageIndex - 1) * LIMIT_PER_PAGE)
    .limit(LIMIT_PER_PAGE);

  const rowCountQ = await db('files').where({ user_id: userId }).count('id');
  const totalCount = parseInt(rowCountQ[0].count.toString());

  const pageCount = Math.ceil(totalCount / LIMIT_PER_PAGE);

  return { files, pageCount, totalCount, pageIndex };
}
