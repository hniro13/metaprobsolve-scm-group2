const express = require('express');
const db = require('../db');
const { ROLES, requireLogin, requireRole } = require('../auth/roleMiddleware');

const router = express.Router();
router.use(requireLogin);

// FR006: users and admins can access the workspace (CR006)
router.get('/:id/items', async (req, res) => {
  const items = await db.query('SELECT * FROM workspace_items WHERE workspace_id = ?', [req.params.id]);
  res.json(items);
});

// FR004: only admins can add content (CR004)
router.post('/:id/items', requireRole(ROLES.ADMIN), async (req, res) => {
  const { title, filePath } = req.body;
  await db.query(
    'INSERT INTO workspace_items (workspace_id, user_id, title, file_path) VALUES (?, ?, ?, ?)',
    [req.params.id, req.session.userId, title, filePath]
  );
  res.status(201).json({ message: 'Content added' });
});

// FR005: only admins can remove content (CR005)
router.delete('/:id/items/:itemId', requireRole(ROLES.ADMIN), async (req, res) => {
  await db.query('DELETE FROM workspace_items WHERE item_id = ? AND workspace_id = ?', [req.params.itemId, req.params.id]);
  res.json({ message: 'Content removed' });
});

module.exports = router;
