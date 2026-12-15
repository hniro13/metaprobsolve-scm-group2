const db = require('../db');

async function getProblemSummary() {
  const problems = await db.query(
    'SELECT problem_id, title, category, status FROM problems WHERE status <> ?',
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
  return { generatedAt: new Date().toISOString(), problems };
}

module.exports = { getProblemSummary };
