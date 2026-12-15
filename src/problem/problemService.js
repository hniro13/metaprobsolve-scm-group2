const db = require('../db');

const CATEGORIES = ['Academic', 'Technical', 'Administrative', 'Personal'];

function sanitize(text) {
  return String(text || '').replace(/[<>]/g, '').trim();
}

// FR003 + CR003: problems must follow a predefined format (QR002 data integrity)
function validateProblem({ title, description, category }) {
  const cleanTitle = sanitize(title);
  if (cleanTitle.length < 5 || cleanTitle.length > 150) {
    return { valid: false, reason: 'Title must be 5 to 150 characters' };
  }
  if (!sanitize(description)) {
    return { valid: false, reason: 'Description is required' };
  }
  if (!CATEGORIES.includes(category)) {
    return { valid: false, reason: 'Invalid category' };
  }
  return { valid: true };
}

async function submitProblem(userId, problem) {
  const check = validateProblem(problem);
  if (!check.valid) {
    return { ok: false, message: check.reason };
  }
  await db.query(
    'INSERT INTO problems (user_id, title, description, category, status) VALUES (?, ?, ?, ?, ?)',
    [userId, sanitize(problem.title), sanitize(problem.description), problem.category, 'Open']
  );
  return { ok: true };
}

// FR007 + QR005: one vote per user per problem, rating 1 to 5
async function voteProblem(problemId, userId, vote, rating) {
  if (![1, -1].includes(vote) || rating < 1 || rating > 5) {
    return { ok: false, message: 'Vote must be +1 or -1 and rating 1 to 5' };
  }
  const existing = await db.query('SELECT vote_id FROM problem_votes WHERE problem_id = ? AND user_id = ?', [problemId, userId]);
  if (existing.length > 0) {
    return { ok: false, message: 'You have already voted on this problem' };
  }
  await db.query(
    'INSERT INTO problem_votes (problem_id, user_id, vote, rating) VALUES (?, ?, ?, ?)',
    [problemId, userId, vote, rating]
  );
  return { ok: true };
}

module.exports = { CATEGORIES, validateProblem, submitProblem, voteProblem };
