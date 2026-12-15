// MPS-TST-002 Submit problem and voting tests (TC-06, TC-07)
const db = require('../src/db');
const problemService = require('../src/problem/problemService');

describe('Submit problem (FR003)', () => {
  test('TC-06: accepts a problem in the required format', () => {
    const result = problemService.validateProblem({ title: 'Cannot access lab PC', description: 'Login fails in Lab 3', category: 'Technical' });
    expect(result.valid).toBe(true);
  });

  test('TC-06b: rejects a problem with a missing title', () => {
    const result = problemService.validateProblem({ title: '', description: 'No title', category: 'Technical' });
    expect(result.valid).toBe(false);
  });

  test('TC-06c: removes HTML tags before saving (QR002)', async () => {
    db.query = jest.fn().mockResolvedValue([]);
    await problemService.submitProblem(5, { title: '<b>WiFi down</b> in FKMT', description: 'No WiFi', category: 'Technical' });
    expect(db.query.mock.calls[0][1][1]).toBe('bWiFi down/b in FKMT');
  });
});

describe('Vote and rate (FR007)', () => {
  test('TC-07: a user can vote once on a problem', async () => {
    db.query = jest.fn().mockResolvedValue([]);
    const result = await problemService.voteProblem(10, 5, 1, 4);
    expect(result.ok).toBe(true);
  });

  test('TC-07b: a second vote by the same user is rejected (QR005)', async () => {
    db.query = jest.fn().mockResolvedValue([{ vote_id: 99 }]);
    const result = await problemService.voteProblem(10, 5, 1, 4);
    expect(result.ok).toBe(false);
  });
});
