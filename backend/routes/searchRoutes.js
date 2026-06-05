const express = require('express');
const router = express.Router();
const { requireAuth } = require('../middleware/auth');
const { searchItems } = require('../controllers/searchController');

router.use(requireAuth);

router.get('/items', searchItems);

module.exports = router;
