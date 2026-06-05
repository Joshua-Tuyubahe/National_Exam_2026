const express = require('express');
const router = express.Router();
const { requireAuth } = require('../middleware/auth');
const {
  getAllStockIn,
  getStockInById,
  createStockIn,
  updateStockIn,
  deleteStockIn,
} = require('../controllers/stockInController');

router.use(requireAuth);

router.get('/', getAllStockIn);
router.get('/:id', getStockInById);
router.post('/', createStockIn);
router.put('/:id', updateStockIn);
router.delete('/:id', deleteStockIn);

module.exports = router;
