// MPS-TST-002 Create account tests (TC-05)
const { validateAccount } = require('../src/auth/accountService');

describe('Create account validation (FR001)', () => {
  test('TC-05: accepts a valid email and strong password', () => {
    expect(validateAccount({ email: 'aisyah@fkmt.upsi.edu.my', password: 'Meta@2026' }).valid).toBe(true);
  });

  test('TC-05b: rejects an invalid email format', () => {
    expect(validateAccount({ email: 'aisyah.fkmt', password: 'Meta@2026' }).valid).toBe(false);
  });

  test('TC-05c: rejects a weak password', () => {
    expect(validateAccount({ email: 'aisyah@fkmt.upsi.edu.my', password: 'password' }).valid).toBe(false);
  });
});
