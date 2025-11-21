import { Queue, QueueEvents } from 'bullmq';
import { redisConnection } from './redis';
import { logger } from './logger';

export const FILE_ANALYSIS_QUEUE = 'file-analysis';

export const fileAnalysisQueue = new Queue(FILE_ANALYSIS_QUEUE, {
  connection: redisConnection,
});

const queueEvents = new QueueEvents(FILE_ANALYSIS_QUEUE, {
  connection: redisConnection,
});

queueEvents.on('failed', ({ jobId, failedReason }) => {
  logger.error('Queue job failed', { jobId, failedReason });
});

export async function addToFileProcessQ(analysisId: string) {
  await fileAnalysisQueue.add('process-file', { analysisId });
}
