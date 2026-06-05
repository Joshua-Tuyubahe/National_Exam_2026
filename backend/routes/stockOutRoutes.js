const express = require('express');
const router = express.Router();
const { requireAuth } = require('../middleware/auth');
const {
  getAllStockOut,
  getStockOutById,
  createStockOut,
  updateStockOut,
  deleteStockOut,
  getItemNames,
} = require('../controllers/stockOutController');

router.use(requireAuth);

router.get('/items', getItemNames);
router.get('/', getAllStockOut);
router.get('/:id', getStockOutById);
router.post('/', createStockOut);
router.put('/:id', updateStockOut);
router.delete('/:id', deleteStockOut);

module.exports = router;
