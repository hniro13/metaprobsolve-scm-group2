// MPS-TST-002 Issue tracking tests (TC-10)
const { validateIssue } = require('../src/issue/issueService');

describe('Issue tracking (FR010 to FR012)', () => {
  test('TC-10: accepts a valid issue update', () => {
    expect(validateIssue({ title: 'Projector broken', status: 'In Progress', priority: 'High' }).valid).toBe(true);
  });

  test('TC-10b: rejects an unknown status', () => {
    expect(validateIssue({ title: 'Projector broken', status: 'Done?' }).valid).toBe(false);
  });
});
