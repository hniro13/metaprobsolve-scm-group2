// MPS-TST-002 Resource repository tests (TC-09)
const db = require('../src/db');
const repositoryService = require('../src/repository/repositoryService');

describe('Resource repository (FR008, FR009)', () => {
  test('TC-09: duplicate repository name is rejected', async () => {
    db.query = jest.fn().mockResolvedValue([{ repository_id: 1 }]);
    const result = await repositoryService.createRepository(5, { name: 'SE Past Year Papers' });
    expect(result.ok).toBe(false);
  });

  test('TC-09b: accepts a PDF resource under 20 MB', () => {
    expect(repositoryService.validateResource({ fileName: 'notes.pdf', size: 5 * 1024 * 1024 }).valid).toBe(true);
  });

  test('TC-09c: rejects an unsupported file type', () => {
    expect(repositoryService.validateResource({ fileName: 'setup.exe', size: 1000 }).valid).toBe(false);
  });
});
