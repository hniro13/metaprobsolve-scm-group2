const db = require('../db');

async function getProblemSummary() {
  // CR-003: one JOIN + GROUP BY query instead of one query per problem (N+1 fix)
  const rows = await db.query(
    'SELECT p.problem_id, p.title, p.category, p.status, ' +
      'COALESCE(SUM(v.vote), 0) AS voteTotal, AVG(v.rating) AS avgRating ' +
      'FROM problems p LEFT JOIN problem_votes v ON v.problem_id = p.problem_id ' +
      'WHERE p.status <> ? GROUP BY p.problem_id',
    ['Closed']
  );
  const problems = rows.map((row) => ({
    ...row,
    voteTotal: Number(row.voteTotal),
    avgRating: row.avgRating === null ? null : Number(row.avgRating),
  }));
  return { generatedAt: new Date().toISOString(), problems };
}

module.exports = { getProblemSummary };
