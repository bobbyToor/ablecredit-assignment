import { RedisOptions } from 'ioredis';
import { config } from './config';

const redisUrl = new URL(config.redisUrl);

export const redisConnection: RedisOptions = {
  host: redisUrl.hostname,
  port: Number(redisUrl.port || 6379),
  password: redisUrl.password || undefined,
  maxRetriesPerRequest: null,
  enableReadyCheck: false,
  lazyConnect: true,
  connectionName: 'file-analysis-queue',
};
