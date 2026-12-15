const db = require('../db');
const authService = require('./authService');

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PASSWORD_PATTERN = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

function validateAccount({ email, password }) {
  if (!EMAIL_PATTERN.test(email || '')) {
    return { valid: false, reason: 'Invalid email format' };
  }
  if (!PASSWORD_PATTERN.test(password || '')) {
    return { valid: false, reason: 'Password must have 8+ characters with upper, lower, number and special character' };
  }
  return { valid: true };
}

async function createAccount({ fullName, email, password, roleId }) {
  const check = validateAccount({ email, password });
  if (!check.valid) {
    return { ok: false, message: check.reason };
  }
  const existing = await authService.findUserByEmail(email.toLowerCase());
  if (existing) {
    return { ok: false, message: 'An account with this email already exists' };
  }
  const hash = await authService.hashPassword(password);
  await db.query(
    'INSERT INTO users (full_name, email, password_hash, role_id, failed_attempts, is_active) VALUES (?, ?, ?, ?, 0, TRUE)',
    [fullName, email.toLowerCase(), hash, roleId]
  );
  return { ok: true };
}

module.exports = { validateAccount, createAccount };
