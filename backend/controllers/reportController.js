/**
 * Report controller - daily stock status report
 * Remaining Stock = SUM(quantity_in) - SUM(quantity_out) per item
 */
const sequelize = require('../config/db');
const { User, StockIn, StockOut } = require('../models');

const getDailyStockStatus = async (req, res) => {
  try {
    const [report] = await sequelize.query(`
      SELECT
        COALESCE(si.item_name, so.item_name) AS item_name,
        COALESCE(si.total_received, 0) AS total_received,
        COALESCE(so.total_issued, 0) AS total_issued,
        COALESCE(si.total_received, 0) - COALESCE(so.total_issued, 0) AS remaining_stock
      FROM (
        SELECT item_name, SUM(quantity_in) AS total_received
        FROM stockin
        GROUP BY item_name
      ) si
      LEFT JOIN (
        SELECT item_name, SUM(quantity_out) AS total_issued
        FROM stockout
        GROUP BY item_name
      ) so ON si.item_name = so.item_name
      UNION
      SELECT
        so.item_name,
        COALESCE(si.total_received, 0) AS total_received,
        COALESCE(so.total_issued, 0) AS total_issued,
        COALESCE(si.total_received, 0) - COALESCE(so.total_issued, 0) AS remaining_stock
      FROM (
        SELECT item_name, SUM(quantity_out) AS total_issued
        FROM stockout
        GROUP BY item_name
      ) so
      LEFT JOIN (
        SELECT item_name, SUM(quantity_in) AS total_received
        FROM stockin
        GROUP BY item_name
      ) si ON so.item_name = si.item_name
      WHERE si.item_name IS NULL
      ORDER BY item_name
    `);

    return res.json(report);
  } catch (error) {
    console.error('Report error:', error);
    return res.status(500).json({ message: 'Failed to generate report' });
  }
};

const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.count();
    const totalStockReceived = (await StockIn.sum('quantity_in')) || 0;
    const totalStockIssued = (await StockOut.sum('quantity_out')) || 0;
    const remainingStock = totalStockReceived - totalStockIssued;

    return res.json({
      totalUsers,
      totalStockReceived,
      totalStockIssued,
      remainingStock,
    });
  } catch (error) {
    console.error('Dashboard stats error:', error);
    return res.status(500).json({ message: 'Failed to fetch dashboard stats' });
  }
};

module.exports = { getDailyStockStatus, getDashboardStats };
