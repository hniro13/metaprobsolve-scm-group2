// MPS-TST-002 CR-003 performance test (TC-12)
const db = require('../src/db');
const reportService = require('../src/report/reportService');

describe('CR-003 problem summary optimisation', () => {
  test('TC-12: summary for 500 problems uses a single database query', async () => {
    const rows = Array.from({ length: 500 }, (_, i) => ({ problem_id: i + 1, title: `Problem ${i + 1}`, voteTotal: '2', avgRating: '4.5' }));
    db.query = jest.fn().mockResolvedValue(rows);
    const summary = await reportService.getProblemSummary();
    expect(summary.problems).toHaveLength(500);
    expect(summary.problems[0].voteTotal).toBe(2);
    expect(db.query).toHaveBeenCalledTimes(1);
  });
});
