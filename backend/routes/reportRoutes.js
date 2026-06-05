const express = require('express');
const router = express.Router();
const { requireAuth } = require('../middleware/auth');
const { getDailyStockStatus, getDashboardStats } = require('../controllers/reportController');

router.use(requireAuth);

router.get('/daily-stock-status', getDailyStockStatus);
router.get('/dashboard-stats', getDashboardStats);

module.exports = router;
