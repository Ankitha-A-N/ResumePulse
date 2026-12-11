import express from 'express';
import multer from 'multer';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { analyzeResume } from './analyzer.js';
import {
  clearSessionCookie,
  extractSessionToken,
  generateSessionToken,
  generateVerificationCode,
  hashPassword,
  hashToken,
  setSessionCookie,
  verifyPassword,
} from './auth.js';
import { compareResumes } from './compare.js';
import { createDatabase } from './db.js';
import { findMatchingLiveJobs } from './liveJobs.js';
import { extractResumeText } from './parser.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PUBLIC_DIR = path.resolve(__dirname, '..', 'public');
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const USERNAME_REGEX = /^[a-z0-9_.-]{3,24}$/;

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 8 * 1024 * 1024, // 8 MB max upload
  },
});

function sanitizeUser(row) {
  if (!row) return null;
  return {
    id: row.user_id ?? row.id,
    username: row.username || null,
    name: row.name,
    email: row.email,
    verified: Boolean(row.verified),
  };
}

function buildDefaultTitle(sourceMeta, targetRole) {
  if (sourceMeta.fileName) return sourceMeta.fileName;
  if (targetRole) return `${targetRole} Resume`;
  const stamp = new Date().toISOString().slice(0, 16).replace('T', ' ');
  return `Scanned Resume (${stamp})`;
}

export function createApp(options = {}) {
  const app = express();
  const db = createDatabase(options.dbPath);
  app.locals.db = db;

  app.use(express.json({ limit: '2mb' }));
  app.use(express.static(PUBLIC_DIR));

  // Attach req.user if a valid session cookie or Bearer token is present
  app.use((req, _res, next) => {
    const rawToken = extractSessionToken(req);
    if (!rawToken) {
      req.user = null;
      return next();
    }
    const session = db.findSessionWithUser(hashToken(rawToken));
    req.user = session ? sanitizeUser(session) : null;
    req.sessionTokenHash = session ? session.token_hash : null;
    next();
  });

  function requireAuth(req, res, next) {
    if (!req.user) {
      return res.status(401).json({ error: 'Please sign in to access saved resumes and comparisons.' });
    }
    if (!req.user.verified) {
      return res.status(403).json({ error: 'Please verify your account first.' });
    }
    next();
  }

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'resume-analyzer' });
  });

  // --- Auth & Email Verification ---

  app.get('/api/auth/me', (req, res) => {
    res.json({ user: req.user });
  });

  app.post('/api/auth/register', (req, res) => {
    const username = String(req.body?.username || '').trim().toLowerCase();
    const name = String(req.body?.name || username || '').trim();
    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');

    if (!USERNAME_REGEX.test(username)) {
      return res.status(400).json({
        error: 'Username must be 3–24 characters (letters, numbers, _, ., -).',
      });
    }
    if (name.length < 2) {
      return res.status(400).json({ error: 'Please enter your name (at least 2 characters).' });
    }
    if (!EMAIL_REGEX.test(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }
    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters.' });
    }

    const existingEmail = db.findUserByEmail(email);
    const existingUsername = db.findUserByUsername(username);
    if (existingUsername && (!existingEmail || existingUsername.id !== existingEmail.id)) {
      return res.status(409).json({ error: 'That username is already taken. Please choose another.' });
    }

    const { code, codeHash, expiresAt } = generateVerificationCode();

    if (existingEmail) {
      if (existingEmail.verified) {
        return res.status(409).json({ error: 'An account with this email already exists. Please sign in.' });
      }
      db.updateVerificationCode(existingEmail.id, codeHash, expiresAt);
      console.log(`[Auth] Verification code for @${existingEmail.username || username} (${email}): ${code}`);
      return res.status(200).json({
        message: 'Account pending verification. A fresh 6-digit code has been issued.',
        requiresVerification: true,
        username: existingEmail.username || username,
        email,
        devVerificationCode: code,
      });
    }

    const passwordHash = hashPassword(password);
    db.createUser({
      username,
      name,
      email,
      passwordHash,
      verificationCodeHash: codeHash,
      verificationExpiresAt: expiresAt,
    });

    console.log(`[Auth] Verification code for @${username} (${email}): ${code}`);
    return res.status(201).json({
      message: 'Account created! Enter the 6-digit verification code to activate sign-in.',
      requiresVerification: true,
      username,
      email,
      devVerificationCode: code,
    });
  });

  app.post('/api/auth/resend-code', (req, res) => {
    const identifier = String(req.body?.identifier || req.body?.email || req.body?.username || '').trim().toLowerCase();
    const user = db.findUserByIdentifier(identifier);
    if (!user) {
      return res.status(404).json({ error: 'No account found for that username or email.' });
    }
    if (user.verified) {
      return res.status(400).json({ error: 'This account is already verified. Please sign in.' });
    }

    const { code, codeHash, expiresAt } = generateVerificationCode();
    db.updateVerificationCode(user.id, codeHash, expiresAt);
    console.log(`[Auth] Resent verification code for @${user.username || user.email}: ${code}`);

    return res.json({
      message: 'A new 6-digit verification code was generated.',
      username: user.username,
      email: user.email,
      devVerificationCode: code,
    });
  });

  app.post('/api/auth/verify', (req, res) => {
    const identifier = String(req.body?.identifier || req.body?.email || req.body?.username || '').trim().toLowerCase();
    const code = String(req.body?.code || '').trim();

    if (!identifier || !/^\d{6}$/.test(code)) {
      return res.status(400).json({ error: 'Please provide your username/email and the 6-digit verification code.' });
    }

    const user = db.findUserByIdentifier(identifier);
    if (!user) {
      return res.status(404).json({ error: 'Account not found.' });
    }
    if (user.verified) {
      return res.status(400).json({ error: 'Account is already verified. You can sign in directly.' });
    }
    if (!user.verification_expires_at || user.verification_expires_at < Date.now()) {
      return res.status(400).json({ error: 'Verification code has expired. Please request a new code.' });
    }
    if (hashToken(code) !== user.verification_code_hash) {
      return res.status(400).json({ error: 'Invalid verification code. Please check and try again.' });
    }

    const verifiedUser = db.markUserVerified(user.id);
    const { token, tokenHash, expiresAt } = generateSessionToken();
    db.createSession(tokenHash, verifiedUser.id, expiresAt);
    setSessionCookie(res, token);

    return res.json({
      message: 'Account verified and signed in!',
      user: sanitizeUser(verifiedUser),
    });
  });

  app.post('/api/auth/login', (req, res) => {
    const identifier = String(req.body?.identifier || req.body?.username || req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');

    const user = db.findUserByIdentifier(identifier);
    if (!user || !verifyPassword(password, user.password_hash)) {
      return res.status(401).json({ error: 'Invalid username/email or password.' });
    }

    if (!user.verified) {
      const { code, codeHash, expiresAt } = generateVerificationCode();
      db.updateVerificationCode(user.id, codeHash, expiresAt);
      console.log(`[Auth] Verification code for @${user.username || user.email}: ${code}`);
      return res.status(403).json({
        error: 'Your account is not verified yet. Enter the 6-digit verification code to sign in.',
        requiresVerification: true,
        username: user.username,
        email: user.email,
        devVerificationCode: code,
      });
    }

    const { token, tokenHash, expiresAt } = generateSessionToken();
    db.createSession(tokenHash, user.id, expiresAt);
    setSessionCookie(res, token);

    return res.json({
      message: 'Signed in successfully.',
      user: sanitizeUser(user),
    });
  });

  app.post('/api/auth/logout', (req, res) => {
    if (req.sessionTokenHash) {
      db.deleteSession(req.sessionTokenHash);
    }
    clearSessionCookie(res);
    res.json({ message: 'Signed out.' });
  });

  // --- Resume Scan & Auto-Save (Requires Verified Sign-In) ---

  app.post('/api/analyze', requireAuth, upload.single('resume'), async (req, res) => {
    try {
      const jobDescription = req.body?.jobDescription || '';
      const targetRole = req.body?.targetRole || '';
      const customTitle = String(req.body?.title || '').trim();
      const saveToHistory = req.body?.saveToHistory !== 'false';

      let resumeText = '';
      let sourceMeta = { format: 'TEXT', fileName: null, pageCount: null };

      if (req.file) {
        const extracted = await extractResumeText(
          req.file.buffer,
          req.file.originalname,
          req.file.mimetype
        );
        resumeText = extracted.text;
        sourceMeta = {
          format: extracted.format,
          fileName: req.file.originalname,
          pageCount: extracted.pageCount,
        };
      } else if (typeof req.body?.resumeText === 'string' && req.body.resumeText.trim()) {
        resumeText = req.body.resumeText.trim();
      } else {
        return res.status(400).json({
          error: 'Please upload a resume file (PDF, DOCX, TXT, MD) or paste your resume text.',
        });
      }

      const analysis = analyzeResume(resumeText, { jobDescription, targetRole });

      let savedResume = null;
      if (req.user && req.user.verified && saveToHistory) {
        const title = customTitle || buildDefaultTitle(sourceMeta, targetRole);
        const stored = db.saveResume({
          userId: req.user.id,
          title,
          fileName: sourceMeta.fileName,
          sourceFormat: sourceMeta.format,
          targetRole: targetRole || null,
          resumeText,
          analysis,
        });
        savedResume = {
          id: stored.id,
          title: stored.title,
          createdAt: stored.createdAt,
        };
      }

      return res.json({
        source: sourceMeta,
        extractedTextPreview: resumeText.slice(0, 1500),
        analysis,
        savedResume,
      });
    } catch (err) {
      const message = err?.message || 'Failed to analyze resume.';
      return res.status(400).json({ error: message });
    }
  });

  // --- Live Active Jobs & Internships Feed (Authenticated) ---

  app.get('/api/jobs/live', requireAuth, async (req, res) => {
    try {
      const role = String(req.query?.role || '').trim();
      const seniority = String(req.query?.seniority || '').trim();
      const jobType = String(req.query?.type || 'all').trim();
      const query = String(req.query?.q || '').trim();
      const skillsParam = String(req.query?.skills || '').trim();
      const skills = skillsParam ? skillsParam.split(',').map((s) => s.trim()).filter(Boolean) : [];
      const limit = Math.min(30, Math.max(1, Number(req.query?.limit) || 12));

      const fetcher = options.liveJobsFetcher || findMatchingLiveJobs;
      const data = await fetcher({ role, seniority, skills, jobType, query, limit });
      return res.json(data);
    } catch (err) {
      return res.status(502).json({
        error: err?.message || 'Unable to fetch live active job boards right now.',
      });
    }
  });

  // --- Saved Resumes History & Comparison (Authenticated) ---

  app.get('/api/resumes', requireAuth, (req, res) => {
    const resumes = db.listResumesByUser(req.user.id);
    res.json({ resumes });
  });

  app.post('/api/resumes/compare', requireAuth, (req, res) => {
    const baseId = Number(req.body?.baseId);
    const targetId = Number(req.body?.targetId);

    if (!Number.isInteger(baseId) || !Number.isInteger(targetId) || baseId <= 0 || targetId <= 0) {
      return res.status(400).json({ error: 'Please select two valid saved resumes to compare.' });
    }
    if (baseId === targetId) {
      return res.status(400).json({ error: 'Please select two different resumes to compare.' });
    }

    const baseRecord = db.getResumeById(baseId, req.user.id);
    const targetRecord = db.getResumeById(targetId, req.user.id);
    if (!baseRecord || !targetRecord) {
      return res.status(404).json({ error: 'One or both selected resumes were not found.' });
    }

    const comparison = compareResumes(baseRecord, targetRecord);
    return res.json({
      base: {
        id: baseRecord.id,
        title: baseRecord.title,
        fileName: baseRecord.fileName,
        sourceFormat: baseRecord.sourceFormat,
        createdAt: baseRecord.createdAt,
      },
      target: {
        id: targetRecord.id,
        title: targetRecord.title,
        fileName: targetRecord.fileName,
        sourceFormat: targetRecord.sourceFormat,
        createdAt: targetRecord.createdAt,
      },
      comparison,
    });
  });

  app.get('/api/resumes/:id', requireAuth, (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: 'Invalid resume ID.' });
    }
    const record = db.getResumeById(id, req.user.id);
    if (!record) {
      return res.status(404).json({ error: 'Saved resume not found.' });
    }
    return res.json({
      id: record.id,
      title: record.title,
      source: {
        format: record.sourceFormat,
        fileName: record.fileName,
        pageCount: null,
      },
      resumeText: record.resumeText,
      createdAt: record.createdAt,
      analysis: record.analysis,
    });
  });

  app.patch('/api/resumes/:id', requireAuth, (req, res) => {
    const id = Number(req.params.id);
    const title = String(req.body?.title || '').trim();
    if (!Number.isInteger(id) || id <= 0 || title.length < 1) {
      return res.status(400).json({ error: 'Valid resume ID and title are required.' });
    }
    const updated = db.renameResume(id, req.user.id, title);
    if (!updated) {
      return res.status(404).json({ error: 'Saved resume not found.' });
    }
    return res.json({ id: updated.id, title: updated.title });
  });

  app.delete('/api/resumes/:id', requireAuth, (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: 'Invalid resume ID.' });
    }
    const deleted = db.deleteResume(id, req.user.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Saved resume not found.' });
    }
    return res.json({ deleted: true });
  });

  // Fallback for Multer errors (e.g. file too large)
  app.use((err, _req, res, _next) => {
    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({ error: 'File exceeds the 8 MB size limit.' });
      }
      return res.status(400).json({ error: err.message });
    }
    return res.status(500).json({ error: 'Unexpected server error.' });
  });

  return app;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === __filename;
if (isMain) {
  const port = Number(process.env.PORT) || 3000;
  const host = process.env.HOST || '0.0.0.0';
  const app = createApp();
  app.listen(port, host, () => {
    console.log(`Resume Analyzer running at http://localhost:${port}`);
    const nets = os.networkInterfaces();
    for (const ifaceList of Object.values(nets)) {
      for (const net of ifaceList || []) {
        if (net.family === 'IPv4' && !net.internal) {
          console.log(`LAN Access URL: http://${net.address}:${port}`);
        }
      }
    }
  });
}
