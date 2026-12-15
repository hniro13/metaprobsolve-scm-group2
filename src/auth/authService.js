const bcrypt = require('bcryptjs');
const db = require('../db');

const MAX_ATTEMPTS = 3;

async function hashPassword(password) {
  return bcrypt.hash(password, 10);
}

async function findUserByEmail(email) {
  const rows = await db.query(
    'SELECT user_id, role_id, full_name, email, password_hash, failed_attempts, is_active FROM users WHERE email = ?',
    [email]
  );
  return rows[0] || null;
}

async function login(email, password) {
  // CR-001: only the email is normalised. The password must reach bcrypt exactly as typed,
  // because every valid password contains upper-case letters (UC002 complexity rule).
  const cleanEmail = email.trim().toLowerCase();

  const user = await findUserByEmail(cleanEmail);
  if (!user || !user.is_active) {
    return { ok: false, message: 'Invalid username or password. Please try again.' };
  }
  if (user.failed_attempts >= MAX_ATTEMPTS) {
    return { ok: false, message: 'Your account is temporarily locked.' };
  }

  const match = await bcrypt.compare(password, user.password_hash);
  if (!match) {
    await db.query('UPDATE users SET failed_attempts = failed_attempts + 1 WHERE user_id = ?', [user.user_id]);
    return { ok: false, message: 'Invalid username or password. Please try again.' };
  }
  await db.query('UPDATE users SET failed_attempts = 0 WHERE user_id = ?', [user.user_id]);
  return { ok: true, user: { userId: user.user_id, roleId: user.role_id, name: user.full_name } };
}

module.exports = { hashPassword, findUserByEmail, login, MAX_ATTEMPTS };
