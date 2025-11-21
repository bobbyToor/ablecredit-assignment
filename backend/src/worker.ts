import { Worker } from 'bullmq';
import { FILE_ANALYSIS_QUEUE } from './queue';
import { redisConnection } from './redis';
import { logger } from './logger';
import { processFileJob } from './services/analysisService';

const worker = new Worker(
  FILE_ANALYSIS_QUEUE,
  async (job) => {
    processFileJob(job.data.analysisId).catch((e) => console.error('processFileJob', job, e));
  },
  { connection: redisConnection },
);

worker.on('ready', () => logger.info('Worker started', {}));
worker.on('completed', (job) => logger.info('Job completed', { id: job.id }));
worker.on('failed', (job, err) => logger.error('Job failed', { id: job?.id, error: err.message }));
