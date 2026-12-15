// MPS-TST-002 Problem summary tests (TC-15)
const db = require('../src/db');
const reportService = require('../src/report/reportService');

function fakeDb(sql) {
  if (sql.includes('JOIN')) {
    return Promise.resolve([{ problem_id: 1, title: 'WiFi down in FKMT', voteTotal: 3, avgRating: 4 }]);
  }
  if (sql.includes('FROM problems')) {
    return Promise.resolve([{ problem_id: 1, title: 'WiFi down in FKMT' }]);
  }
  if (sql.includes('FROM problem_votes')) {
    return Promise.resolve([{ total: 3, avgRating: 4 }]);
  }
  return Promise.resolve([]);
}

describe('Problem summary dashboard', () => {
  test('TC-15: summary shows each problem with its vote total and average rating', async () => {
    db.query = jest.fn(fakeDb);
    const summary = await reportService.getProblemSummary();
    expect(summary.problems).toHaveLength(1);
    expect(summary.problems[0].voteTotal).toBe(3);
    expect(summary.problems[0].avgRating).toBe(4);
  });
});
