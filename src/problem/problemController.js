const express = require('express');
const problemService = require('./problemService');
const { requireLogin } = require('../auth/roleMiddleware');

const router = express.Router();
router.use(requireLogin);

router.post('/', async (req, res) => {
  const result = await problemService.submitProblem(req.session.userId, req.body);
  if (!result.ok) {
    return res.status(400).json({ error: result.message });
  }
  return res.status(201).json({ message: 'Problem submitted successfully' });
});

router.post('/:id/vote', async (req, res) => {
  const { vote, rating } = req.body;
  const result = await problemService.voteProblem(Number(req.params.id), req.session.userId, vote, rating);
  if (!result.ok) {
    return res.status(400).json({ error: result.message });
  }
  return res.json({ message: 'Vote recorded' });
});

module.exports = router;
