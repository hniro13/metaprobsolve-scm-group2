const express = require('express');
const db = require('../db');
const { ROLES, requireLogin, requireRole } = require('../auth/roleMiddleware');

const router = express.Router();
router.use(requireLogin);

// FR017: everyone can view events and news (CR017)
router.get('/', async (req, res) => {
  const events = await db.query('SELECT * FROM events_news ORDER BY event_date DESC', []);
  res.json(events);
});

// FR014: only admins can add (CR014)
router.post('/', requireRole(ROLES.ADMIN), async (req, res) => {
  const { title, description, eventDate, category } = req.body;
  await db.query(
    'INSERT INTO events_news (created_by, title, description, event_date, category) VALUES (?, ?, ?, ?, ?)',
    [req.session.userId, title, description, eventDate, category]
  );
  res.status(201).json({ message: 'Event added' });
});

// FR016: only admins can update (CR016)
router.put('/:id', requireRole(ROLES.ADMIN), async (req, res) => {
  const { title, description, eventDate, category } = req.body;
  await db.query(
    'UPDATE events_news SET title = ?, description = ?, event_date = ?, category = ? WHERE event_id = ?',
    [title, description, eventDate, category, req.params.id]
  );
  res.json({ message: 'Event updated' });
});

// FR015: only admins can delete (CR015)
router.delete('/:id', requireRole(ROLES.ADMIN), async (req, res) => {
  await db.query('DELETE FROM events_news WHERE event_id = ?', [req.params.id]);
  res.json({ message: 'Event deleted' });
});

module.exports = router;
