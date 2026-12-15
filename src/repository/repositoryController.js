const express = require('express');
const db = require('../db');
const repositoryService = require('./repositoryService');
const { ROLES, requireLogin, requireRole } = require('../auth/roleMiddleware');

const router = express.Router();
router.use(requireLogin);

router.post('/', async (req, res) => {
  const result = await repositoryService.createRepository(req.session.userId, req.body);
  if (!result.ok) {
    return res.status(400).json({ error: result.message });
  }
  return res.status(201).json({ message: 'Repository created' });
});

// FR009: only admins can delete repositories (CR009)
router.delete('/:id', requireRole(ROLES.ADMIN), async (req, res) => {
  await db.query('DELETE FROM repositories WHERE repository_id = ?', [req.params.id]);
  res.json({ message: 'Repository deleted' });
});

module.exports = router;
