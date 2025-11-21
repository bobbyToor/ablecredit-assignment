import fs from 'fs/promises';
import exifr from 'exifr';
import Tesseract from 'tesseract.js';
import { config } from '../config';
import { PDFParse } from 'pdf-parse';

const imageMimeTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/tiff'];

type PdfParser = (data: Buffer) => Promise<{ text: string }>; // minimal shape needed
let pdfParser: PdfParser | null = null;
async function getPdfParser(): Promise<PdfParser> {
  if (pdfParser) {
    return pdfParser;
  }

  const mod = await import('pdf-parse');
  const candidate = (mod.default ?? mod) as unknown;
  if (typeof candidate !== 'function') {
    throw new Error('pdf-parse module did not export a parser function');
  }
  pdfParser = candidate as PdfParser;
  return pdfParser;
}

export async function extractExif(filePath: string) {
  try {
    const result = await exifr.parse(filePath);
    return result ?? null;
  } catch (err) {
    return null;
  }
}

export async function extractOcrText(filePath: string, mimeType: string) {
  if (!config.ocrEnabled) {
    return null;
  }

  // pdf
  if (mimeType === 'application/pdf') {
    const buffer = await fs.readFile(filePath);
    const parsed = await new PDFParse(new Uint8Array(buffer)).getText();
    return parsed.text.trim() || null;
  }

  // image
  if (imageMimeTypes.includes(mimeType)) {
    const result = await Tesseract.recognize(filePath, 'eng');
    return result.data;
  }

  return null;
}
