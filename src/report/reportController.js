const express = require('express');
const reportService = require('./reportService');
const { requireLogin } = require('../auth/roleMiddleware');

const router = express.Router();
router.use(requireLogin);

router.get('/problems', async (req, res) => {
  const summary = await reportService.getProblemSummary();
  res.json(summary);
});

module.exports = router;
