const express = require('express');
const authService = require('./authService');
const accountService = require('./accountService');
const { ROLES, requireRole } = require('./roleMiddleware');

const router = express.Router();

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }
  const result = await authService.login(email, password);
  if (!result.ok) {
    return res.status(401).json({ error: result.message });
  }
  req.session.userId = result.user.userId;
  req.session.role = result.user.roleId;
  return res.json({ message: 'Login successful.', user: result.user });
});

router.post('/logout', (req, res) => {
  req.session.destroy(() => res.json({ message: 'Logged out' }));
});

// FR001: only admins can create user accounts (CR001)
router.post('/accounts', requireRole(ROLES.ADMIN), async (req, res) => {
  const result = await accountService.createAccount(req.body);
  if (!result.ok) {
    return res.status(400).json({ error: result.message });
  }
  return res.status(201).json({ message: 'Account created' });
});

module.exports = router;
