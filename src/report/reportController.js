const express = require('express');
const reportService = require('./reportService');
const pdfExport = require('./pdfExport');
const { requireLogin } = require('../auth/roleMiddleware');

const router = express.Router();
router.use(requireLogin);

router.get('/problems', async (req, res) => {
  const summary = await reportService.getProblemSummary();
  res.json(summary);
});

// CR-002 (FR018): export the problem summary as a PDF file
router.get('/problems/export', async (req, res) => {
  const summary = await reportService.getProblemSummary();
  const pdf = await pdfExport.build(summary);
  res.set({ 'Content-Type': 'application/pdf', 'Content-Disposition': 'attachment; filename="problem-summary.pdf"' });
  res.send(pdf);
});

module.exports = router;
