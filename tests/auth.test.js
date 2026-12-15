// MPS-TST-002 Login tests (TC-01, TC-02, TC-14)
const bcrypt = require('bcryptjs');
const db = require('../src/db');
const authService = require('../src/auth/authService');

async function mockUser(plainPassword, failedAttempts = 0) {
  const hash = await bcrypt.hash(plainPassword, 4);
  db.query = jest.fn((sql) => {
    if (sql.startsWith('SELECT')) {
      return Promise.resolve([{ user_id: 1, role_id: 1, full_name: 'Test User', email: 'user@fkmt.upsi.edu.my', password_hash: hash, failed_attempts: failedAttempts, is_active: 1 }]);
    }
    return Promise.resolve([]);
  });
}

describe('Login (FR002)', () => {
  test('TC-01: login succeeds with valid email and password', async () => {
    await mockUser('student@123');
    const result = await authService.login('user@fkmt.upsi.edu.my', 'student@123');
    expect(result.ok).toBe(true);
    expect(result.user.userId).toBe(1);
  });

  test('TC-02: login fails with wrong password', async () => {
    await mockUser('student@123');
    const result = await authService.login('user@fkmt.upsi.edu.my', 'wrongpass');
    expect(result.ok).toBe(false);
  });

  test('TC-02b: account is locked after 3 failed attempts', async () => {
    await mockUser('student@123', 3);
    const result = await authService.login('user@fkmt.upsi.edu.my', 'student@123');
    expect(result.message).toContain('locked');
  });

  test('TC-14: password is stored as a bcrypt hash, not plain text', async () => {
    const hash = await authService.hashPassword('Secret@123');
    expect(hash).not.toBe('Secret@123');
    expect(hash.startsWith('$2')).toBe(true);
  });
});
