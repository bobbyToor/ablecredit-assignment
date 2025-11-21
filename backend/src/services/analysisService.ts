import fs from 'fs';
import { db } from '../db';
import { extractExif, extractOcrText } from '../services/metadataService';
import { simulateVirusScan } from '../services/virusScanService';
import { updateFileStatus } from '../services/fileService';
import { logger } from '../logger';
import { hitFileStatusWebhook } from './webhook';
import { File } from '../types/fileAnalysis';
import { AppError } from '../exceptions';

export async function processFileJob(fileId: string) {
  // Fetch file record
  const record: File | undefined = await db('files').where({ id: fileId }).first();
  if (!record) {
    throw new Error('File missing');
  }

  // Update status to PROCESSING
  await updateFileStatus(fileId, 'PROCESSING');

  try {
    // Check if file exists
    if (!fs.existsSync(record.storage_path)) {
      throw new Error('Stored file missing on disk');
    }

    // Extract metadata, OCR text, and perform virus scan in parallel
    const [exif, ocr, virusScan] = await Promise.all([
      extractExif(record.storage_path),
      extractOcrText(record.storage_path, record.mime_type),
      simulateVirusScan(),
    ]);

    // Compile report
    const metadata = {
      exif,
      size: record.size_bytes,
      mimeType: record.mime_type,
    };
    const report = {
      summary: {
        originalName: record.original_name,
        status: 'CLEAN',
      },
      metadata,
      ocr,
      virusScan,
    };

    // simulate crash
    if (Math.random() < 0.15) {
      throw new AppError('SAMPLE CRASH');
    }

    // Update status to COMPLETED with metadata and report
    await updateFileStatus(fileId, 'COMPLETED', {
      metadata,
      report,
      failure_reason: null,
    });

    // Trigger webhook for completion
    await hitFileStatusWebhook(fileId, record.original_name, 'COMPLETED', null, report);
  } catch (err) {
    const errorMessage = (err as Error).message || 'Unknown error';
    logger.error('Processing failed', { fileId, error: errorMessage });

    // Update status to FAILED with failure reason
    await updateFileStatus(fileId, 'FAILED', { failure_reason: errorMessage });

    // Trigger webhook for failure
    await hitFileStatusWebhook(fileId, record.original_name, 'FAILED', errorMessage, {});
  }
}
