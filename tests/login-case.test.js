// MPS-TST-002 CR-001 regression test (TC-03)
const bcrypt = require('bcryptjs');
const db = require('../src/db');
const authService = require('../src/auth/authService');

describe('CR-001 password case sensitivity', () => {
  beforeEach(async () => {
    const hash = await bcrypt.hash('Meta@2026', 4);
    db.query = jest.fn((sql) => {
      if (sql.startsWith('SELECT')) {
        return Promise.resolve([{ user_id: 2, role_id: 1, full_name: 'Policy User', email: 'farysha@fkmt.upsi.edu.my', password_hash: hash, failed_attempts: 0, is_active: 1 }]);
      }
      return Promise.resolve([]);
    });
  });

  test('TC-03: login succeeds with a valid password that follows the complexity rule', async () => {
    const result = await authService.login('Farysha@FKMT.upsi.edu.my', 'Meta@2026');
    expect(result.ok).toBe(true);
  });

  test('TC-03b: password stays case-sensitive (lower-case version is rejected)', async () => {
    const result = await authService.login('farysha@fkmt.upsi.edu.my', 'meta@2026');
    expect(result.ok).toBe(false);
  });
});
