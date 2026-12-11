import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DEFAULT_DB_PATH = path.resolve(__dirname, '..', 'data', 'resumepulse.db');

/**
 * Opens (or creates) a SQLite database and initializes application tables.
 * @param {string} [dbPath]
 */
export function createDatabase(dbPath = process.env.DB_PATH || DEFAULT_DB_PATH) {
  if (dbPath !== ':memory:') {
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  }

  const db = new DatabaseSync(dbPath);
  db.exec('PRAGMA foreign_keys = ON;');

  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      verified INTEGER NOT NULL DEFAULT 0,
      verification_code_hash TEXT,
      verification_expires_at INTEGER,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS sessions (
      token_hash TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL,
      expires_at INTEGER NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS resumes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      title TEXT NOT NULL,
      file_name TEXT,
      source_format TEXT NOT NULL,
      target_role TEXT,
      resume_text TEXT NOT NULL,
      overall_score INTEGER NOT NULL,
      ats_score INTEGER NOT NULL,
      grade TEXT NOT NULL,
      top_company_name TEXT,
      top_company_fit INTEGER,
      analysis_json TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_resumes_user_created ON resumes(user_id, created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);
  `);

  // Safe migration for existing databases created prior to username support
  const userCols = db.prepare('PRAGMA table_info(users)').all();
  if (!userCols.some((c) => c.name === 'username')) {
    db.exec('ALTER TABLE users ADD COLUMN username TEXT;');
  }
  db.exec('CREATE UNIQUE INDEX IF NOT EXISTS idx_users_username ON users(username);');

  return {
    db,

    close() {
      db.close();
    },

    findUserByEmail(email) {
      return db
        .prepare('SELECT * FROM users WHERE email = ?')
        .get(String(email || '').trim().toLowerCase()) || null;
    },

    findUserByUsername(username) {
      return db
        .prepare('SELECT * FROM users WHERE username = ?')
        .get(String(username || '').trim().toLowerCase()) || null;
    },

    findUserByIdentifier(identifier) {
      const normalized = String(identifier || '').trim().toLowerCase();
      if (!normalized) return null;
      return db
        .prepare('SELECT * FROM users WHERE email = ? OR username = ?')
        .get(normalized, normalized) || null;
    },

    findUserById(id) {
      return db
        .prepare('SELECT id, username, name, email, verified, created_at FROM users WHERE id = ?')
        .get(id) || null;
    },

    createUser({ username, name, email, passwordHash, verificationCodeHash, verificationExpiresAt }) {
      const normalizedEmail = String(email).trim().toLowerCase();
      const normalizedUsername = String(username).trim().toLowerCase();
      const stmt = db.prepare(`
        INSERT INTO users (username, name, email, password_hash, verified, verification_code_hash, verification_expires_at)
        VALUES (?, ?, ?, ?, 0, ?, ?)
      `);
      const result = stmt.run(
        normalizedUsername,
        String(name).trim(),
        normalizedEmail,
        passwordHash,
        verificationCodeHash,
        verificationExpiresAt
      );
      return this.findUserById(Number(result.lastInsertRowid));
    },

    updateVerificationCode(userId, codeHash, expiresAt) {
      db.prepare(`
        UPDATE users
        SET verification_code_hash = ?, verification_expires_at = ?
        WHERE id = ?
      `).run(codeHash, expiresAt, userId);
    },

    markUserVerified(userId) {
      db.prepare(`
        UPDATE users
        SET verified = 1, verification_code_hash = NULL, verification_expires_at = NULL
        WHERE id = ?
      `).run(userId);
      return this.findUserById(userId);
    },

    createSession(tokenHash, userId, expiresAt) {
      db.prepare(`
        INSERT INTO sessions (token_hash, user_id, expires_at)
        VALUES (?, ?, ?)
      `).run(tokenHash, userId, expiresAt);
    },

    findSessionWithUser(tokenHash) {
      const row = db.prepare(`
        SELECT s.token_hash, s.expires_at, u.id AS user_id, u.username, u.name, u.email, u.verified
        FROM sessions s
        JOIN users u ON u.id = s.user_id
        WHERE s.token_hash = ?
      `).get(tokenHash);
      if (!row) return null;
      if (row.expires_at < Date.now()) {
        this.deleteSession(tokenHash);
        return null;
      }
      return row;
    },

    deleteSession(tokenHash) {
      db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(tokenHash);
    },

    saveResume({
      userId,
      title,
      fileName,
      sourceFormat,
      targetRole,
      resumeText,
      analysis,
    }) {
      const topPick = analysis.companyRecommendations?.topPick || {};
      const stmt = db.prepare(`
        INSERT INTO resumes (
          user_id, title, file_name, source_format, target_role, resume_text,
          overall_score, ats_score, grade, top_company_name, top_company_fit, analysis_json
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);
      const result = stmt.run(
        userId,
        title,
        fileName || null,
        sourceFormat || 'TEXT',
        targetRole || null,
        resumeText,
        analysis.overallScore,
        analysis.atsAudit?.atsScore ?? analysis.dimensions.atsCompatibility,
        analysis.grade,
        topPick.name || null,
        topPick.fitPercentage ?? null,
        JSON.stringify(analysis)
      );
      return this.getResumeById(Number(result.lastInsertRowid), userId);
    },

    listResumesByUser(userId) {
      return db.prepare(`
        SELECT
          id, title, file_name AS fileName, source_format AS sourceFormat,
          target_role AS targetRole, overall_score AS overallScore,
          ats_score AS atsScore, grade, top_company_name AS topCompanyName,
          top_company_fit AS topCompanyFit, created_at AS createdAt
        FROM resumes
        WHERE user_id = ?
        ORDER BY id DESC
      `).all(userId);
    },

    getResumeById(id, userId) {
      const row = db.prepare(`
        SELECT
          id, user_id AS userId, title, file_name AS fileName,
          source_format AS sourceFormat, target_role AS targetRole,
          resume_text AS resumeText, overall_score AS overallScore,
          ats_score AS atsScore, grade, top_company_name AS topCompanyName,
          top_company_fit AS topCompanyFit, analysis_json AS analysisJson,
          created_at AS createdAt
        FROM resumes
        WHERE id = ? AND user_id = ?
      `).get(id, userId);

      if (!row) return null;
      return {
        ...row,
        analysis: JSON.parse(row.analysisJson),
      };
    },

    renameResume(id, userId, title) {
      const info = db
        .prepare('UPDATE resumes SET title = ? WHERE id = ? AND user_id = ?')
        .run(String(title).trim(), id, userId);
      return info.changes > 0 ? this.getResumeById(id, userId) : null;
    },

    deleteResume(id, userId) {
      const info = db
        .prepare('DELETE FROM resumes WHERE id = ? AND user_id = ?')
        .run(id, userId);
      return info.changes > 0;
    },
  };
}
