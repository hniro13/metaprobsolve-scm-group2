const express = require('express');
const db = require('../db');
const { validateIssue } = require('./issueService');
const { ROLES, requireLogin, requireRole } = require('../auth/roleMiddleware');

const router = express.Router();
router.use(requireLogin);

// FR010
router.post('/', async (req, res) => {
  const check = validateIssue(req.body);
  if (!check.valid) {
    return res.status(400).json({ error: check.reason });
  }
  const { problemId, title, priority } = req.body;
  await db.query(
    'INSERT INTO issues (problem_id, reported_by, title, status, priority) VALUES (?, ?, ?, ?, ?)',
    [problemId, req.session.userId, title, 'Open', priority || 'Medium']
  );
  return res.status(201).json({ message: 'Issue added' });
});

// FR011
router.get('/', async (req, res) => {
  const issues = await db.query('SELECT * FROM issues ORDER BY updated_at DESC', []);
  res.json(issues);
});

// FR012
router.put('/:id', async (req, res) => {
  const check = validateIssue(req.body);
  if (!check.valid) {
    return res.status(400).json({ error: check.reason });
  }
  const { title, status, priority } = req.body;
  await db.query('UPDATE issues SET title = ?, status = ?, priority = ? WHERE issue_id = ?', [title, status, priority, req.params.id]);
  return res.json({ message: 'Issue updated' });
});

// FR013: only admins can delete issues (CR013)
router.delete('/:id', requireRole(ROLES.ADMIN), async (req, res) => {
  await db.query('DELETE FROM issues WHERE issue_id = ?', [req.params.id]);
  res.json({ message: 'Issue deleted' });
});

module.exports = router;
