/**
 * StockOut controller - CRUD for outgoing stock with availability validation
 */
const { StockIn, StockOut, User } = require('../models');
const { Op } = require('sequelize');
const sequelize = require('../config/db');

/**
 * Calculate remaining stock for a given item name
 */
const getAvailableStock = async (itemName, excludeStockOutId = null) => {
  const totalIn = await StockIn.sum('quantity_in', {
    where: { item_name: itemName },
  });

  const outWhere = { item_name: itemName };
  if (excludeStockOutId) {
    outWhere.stockout_id = { [Op.ne]: excludeStockOutId };
  }

  const totalOut = await StockOut.sum('quantity_out', { where: outWhere });

  const received = totalIn || 0;
  const issued = totalOut || 0;
  return received - issued;
};

const getAllStockOut = async (req, res) => {
  try {
    const { q } = req.query;
    const where = {};

    if (q) {
      where[Op.or] = [{ item_name: { [Op.like]: `%${q}%` } }];
    }

    const records = await StockOut.findAll({
      where,
      include: [{ model: User, as: 'user', attributes: ['username'] }],
      order: [['stockout_id', 'DESC']],
    });

    return res.json(records);
  } catch (error) {
    console.error('Get stockout error:', error);
    return res.status(500).json({ message: 'Failed to fetch stock out records' });
  }
};

const getStockOutById = async (req, res) => {
  try {
    const record = await StockOut.findByPk(req.params.id, {
      include: [{ model: User, as: 'user', attributes: ['username'] }],
    });

    if (!record) {
      return res.status(404).json({ message: 'Stock out record not found' });
    }

    return res.json(record);
  } catch (error) {
    console.error('Get stockout by id error:', error);
    return res.status(500).json({ message: 'Failed to fetch stock out record' });
  }
};

const createStockOut = async (req, res) => {
  try {
    const { item_name, quantity_out, stockout_date } = req.body;

    if (!item_name || !quantity_out) {
      return res.status(400).json({ message: 'Item name and quantity are required' });
    }

    const qty = parseInt(quantity_out, 10);
    const available = await getAvailableStock(item_name);

    if (qty > available) {
      return res.status(400).json({ message: 'Insufficient stock available' });
    }

    const record = await StockOut.create({
      item_name,
      quantity_out: qty,
      stockout_date: stockout_date || new Date().toISOString().split('T')[0],
      user_id: req.session.user.id,
    });

    return res.status(201).json(record);
  } catch (error) {
    console.error('Create stockout error:', error);
    return res.status(500).json({ message: 'Failed to create stock out record' });
  }
};

const updateStockOut = async (req, res) => {
  try {
    const record = await StockOut.findByPk(req.params.id);

    if (!record) {
      return res.status(404).json({ message: 'Stock out record not found' });
    }

    const { item_name, quantity_out, stockout_date } = req.body;
    const newItemName = item_name || record.item_name;
    const newQty = quantity_out ? parseInt(quantity_out, 10) : record.quantity_out;

    const available = await getAvailableStock(newItemName, record.stockout_id);

    if (newQty > available) {
      return res.status(400).json({ message: 'Insufficient stock available' });
    }

    if (item_name) record.item_name = item_name;
    if (quantity_out) record.quantity_out = newQty;
    if (stockout_date) record.stockout_date = stockout_date;

    await record.save();
    return res.json(record);
  } catch (error) {
    console.error('Update stockout error:', error);
    return res.status(500).json({ message: 'Failed to update stock out record' });
  }
};

const deleteStockOut = async (req, res) => {
  try {
    const record = await StockOut.findByPk(req.params.id);

    if (!record) {
      return res.status(404).json({ message: 'Stock out record not found' });
    }

    await record.destroy();
    return res.json({ message: 'Stock out record deleted successfully' });
  } catch (error) {
    console.error('Delete stockout error:', error);
    return res.status(500).json({ message: 'Failed to delete stock out record' });
  }
};

const getItemNames = async (req, res) => {
  try {
    const [results] = await sequelize.query(`
      SELECT DISTINCT item_name FROM stockin
      UNION
      SELECT DISTINCT item_name FROM stockout
      ORDER BY item_name
    `);
    return res.json(results.map((r) => r.item_name));
  } catch (error) {
    console.error('Get item names error:', error);
    return res.status(500).json({ message: 'Failed to fetch item names' });
  }
};

module.exports = {
  getAllStockOut,
  getStockOutById,
  createStockOut,
  updateStockOut,
  deleteStockOut,
  getItemNames,
  getAvailableStock,
};
