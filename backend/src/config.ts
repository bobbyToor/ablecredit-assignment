import path from 'path';
import dotenv from 'dotenv';

dotenv.config();

const required = (value: string | undefined, key: string) => {
  if (!value) {
    throw new Error(`Missing required env var ${key}`);
  }
  return value;
};

export const config = {
  port: Number(process.env.PORT ?? 4000),
  databaseUrl: required(process.env.DATABASE_URL, 'DATABASE_URL'),
  jwtSecret: required(process.env.JWT_SECRET, 'JWT_SECRET'),
  redisUrl: process.env.REDIS_URL ?? 'redis://localhost:6379',
  uploadDir: path.resolve(process.cwd(), process.env.UPLOAD_DIR ?? 'uploads'),
  webhookUrl: process.env.WEBHOOK_URL,
  ocrEnabled: (process.env.OCR_ENABLED ?? 'true') !== 'false',
};
