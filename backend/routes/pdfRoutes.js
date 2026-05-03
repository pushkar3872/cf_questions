const express = require('express');
const router = express.Router();
const { getStats, generatePdfStream } = require('../controllers/pdfController');

router.get('/stats/:handle', getStats);
router.get('/download/:handle/:rating', generatePdfStream);

module.exports = router;
