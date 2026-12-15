const db = require('../db');

async function getProblemSummary() {
  // CR-002: newest problems first so the PDF report shows recent problems at the top
  const problems = await db.query(
    'SELECT problem_id, title, category, status, created_at FROM problems WHERE status <> ? ORDER BY created_at DESC',
    ['Closed']
  );
  for (const problem of problems) {
    const votes = await db.query(
      'SELECT COALESCE(SUM(vote), 0) AS total, AVG(rating) AS avgRating FROM problem_votes WHERE problem_id = ?',
      [problem.problem_id]
    );
    problem.voteTotal = Number(votes[0].total);
    problem.avgRating = votes[0].avgRating === null ? null : Number(votes[0].avgRating);
  }
  return { generatedAt: new Date().toISOString(), problems, exportable: true };
}

module.exports = { getProblemSummary };
