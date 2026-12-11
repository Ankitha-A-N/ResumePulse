import { createRequire } from 'node:module';
import path from 'node:path';
import mammoth from 'mammoth';

const require = createRequire(import.meta.url);
// Import internal implementation directly to avoid pdf-parse's index.js test-file side effect in ESM.
const pdfParse = require('pdf-parse/lib/pdf-parse.js');

const SUPPORTED_EXTENSIONS = new Set(['.pdf', '.docx', '.txt', '.md']);

/**
 * Normalizes extracted resume text into clean, line-preserved UTF-8 text.
 * @param {string} raw
 * @returns {string}
 */
export function normalizeText(raw) {
  return String(raw || '')
    .replace(/\r\n?/g, '\n')
    .replace(/\u0000/g, '')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/**
 * Extracts plain text from an uploaded resume file buffer (PDF, DOCX, TXT, MD).
 * @param {Buffer} buffer
 * @param {string} originalName
 * @param {string} [mimeType]
 * @returns {Promise<{ text: string, format: string, pageCount: number | null }>}
 */
export async function extractResumeText(buffer, originalName, mimeType = '') {
  if (!buffer || buffer.length === 0) {
    throw new Error('Uploaded file is empty.');
  }

  const ext = path.extname(originalName || '').toLowerCase();
  if (!SUPPORTED_EXTENSIONS.has(ext)) {
    throw new Error(
      `Unsupported file type "${ext || mimeType || 'unknown'}". Please upload a PDF, DOCX, TXT, or MD file.`
    );
  }

  if (ext === '.pdf') {
    const data = await pdfParse(buffer);
    const text = normalizeText(data?.text || '');
    if (!text) {
      throw new Error(
        'Could not extract selectable text from this PDF. If it is a scanned image PDF, export it with OCR or paste the text directly.'
      );
    }
    return {
      text,
      format: 'PDF',
      pageCount: typeof data?.numpages === 'number' ? data.numpages : null,
    };
  }

  if (ext === '.docx') {
    const result = await mammoth.extractRawText({ buffer });
    const text = normalizeText(result?.value || '');
    if (!text) {
      throw new Error('Could not extract text from this DOCX file.');
    }
    return { text, format: 'DOCX', pageCount: null };
  }

  const text = normalizeText(buffer.toString('utf8'));
  if (!text) {
    throw new Error('The uploaded text file is empty.');
  }
  return { text, format: ext.slice(1).toUpperCase(), pageCount: null };
}
