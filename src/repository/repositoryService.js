const path = require('path');
const db = require('../db');

const ALLOWED_TYPES = ['.pdf', '.docx', '.pptx', '.png', '.jpg', '.zip'];
const MAX_SIZE = 20 * 1024 * 1024; // 20 MB

function validateResource({ fileName, size }) {
  const ext = path.extname(fileName || '').toLowerCase();
  if (!ALLOWED_TYPES.includes(ext)) {
    return { valid: false, reason: 'File type not supported' };
  }
  if (size > MAX_SIZE) {
    return { valid: false, reason: 'File is larger than 20 MB' };
  }
  return { valid: true };
}

// FR008: repository names must be unique (UC005 business rule)
async function createRepository(userId, { name, description }) {
  const cleanName = String(name || '').trim();
  if (!cleanName) {
    return { ok: false, message: 'Repository name is required' };
  }
  const existing = await db.query('SELECT repository_id FROM repositories WHERE name = ?', [cleanName]);
  if (existing.length > 0) {
    return { ok: false, message: 'A repository with this name already exists' };
  }
  await db.query('INSERT INTO repositories (created_by, name, description) VALUES (?, ?, ?)', [userId, cleanName, description]);
  return { ok: true };
}

module.exports = { validateResource, createRepository, MAX_SIZE };
