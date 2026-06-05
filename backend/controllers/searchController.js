/**
 * Search controller - global search across stock in records
 * Search by item name, supplier name, and date
 */
const { StockIn, StockOut } = require('../models');
const { Op } = require('sequelize');

const searchItems = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q || q.trim() === '') {
      return res.json({ stockin: [], stockout: [] });
    }

    const searchTerm = q.trim();

    const stockin = await StockIn.findAll({
      where: {
        [Op.or]: [
          { item_name: { [Op.like]: `%${searchTerm}%` } },
          { supplier_name: { [Op.like]: `%${searchTerm}%` } },
          { stockin_date: { [Op.like]: `%${searchTerm}%` } },
        ],
      },
      order: [['stockin_date', 'DESC']],
    });

    const stockout = await StockOut.findAll({
      where: {
        [Op.or]: [
          { item_name: { [Op.like]: `%${searchTerm}%` } },
          { stockout_date: { [Op.like]: `%${searchTerm}%` } },
        ],
      },
      order: [['stockout_date', 'DESC']],
    });

    return res.json({ stockin, stockout });
  } catch (error) {
    console.error('Search error:', error);
    return res.status(500).json({ message: 'Search failed' });
  }
};

module.exports = { searchItems };
