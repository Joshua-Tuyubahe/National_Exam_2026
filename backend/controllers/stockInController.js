/**
 * StockIn controller - CRUD for incoming stock records
 */
const { StockIn, User } = require('../models');
const { Op } = require('sequelize');

const getAllStockIn = async (req, res) => {
  try {
    const { q } = req.query;
    const where = {};

    if (q) {
      where[Op.or] = [
        { item_name: { [Op.like]: `%${q}%` } },
        { supplier_name: { [Op.like]: `%${q}%` } },
        { description: { [Op.like]: `%${q}%` } },
      ];
    }

    const records = await StockIn.findAll({
      where,
      include: [{ model: User, as: 'user', attributes: ['username'] }],
      order: [['stockin_id', 'DESC']],
    });

    return res.json(records);
  } catch (error) {
    console.error('Get stockin error:', error);
    return res.status(500).json({ message: 'Failed to fetch stock in records' });
  }
};

const getStockInById = async (req, res) => {
  try {
    const record = await StockIn.findByPk(req.params.id, {
      include: [{ model: User, as: 'user', attributes: ['username'] }],
    });

    if (!record) {
      return res.status(404).json({ message: 'Stock in record not found' });
    }

    return res.json(record);
  } catch (error) {
    console.error('Get stockin by id error:', error);
    return res.status(500).json({ message: 'Failed to fetch stock in record' });
  }
};

const createStockIn = async (req, res) => {
  try {
    const { item_name, description, quantity_in, supplier_name, stockin_date } = req.body;

    if (!item_name || !quantity_in) {
      return res.status(400).json({ message: 'Item name and quantity are required' });
    }

    const record = await StockIn.create({
      item_name,
      description,
      quantity_in: parseInt(quantity_in, 10),
      supplier_name,
      stockin_date: stockin_date || new Date().toISOString().split('T')[0],
      user_id: req.session.user.id,
    });

    return res.status(201).json(record);
  } catch (error) {
    console.error('Create stockin error:', error);
    return res.status(500).json({ message: 'Failed to create stock in record' });
  }
};

const updateStockIn = async (req, res) => {
  try {
    const record = await StockIn.findByPk(req.params.id);

    if (!record) {
      return res.status(404).json({ message: 'Stock in record not found' });
    }

    const { item_name, description, quantity_in, supplier_name, stockin_date } = req.body;

    if (item_name) record.item_name = item_name;
    if (description !== undefined) record.description = description;
    if (quantity_in) record.quantity_in = parseInt(quantity_in, 10);
    if (supplier_name !== undefined) record.supplier_name = supplier_name;
    if (stockin_date) record.stockin_date = stockin_date;

    await record.save();
    return res.json(record);
  } catch (error) {
    console.error('Update stockin error:', error);
    return res.status(500).json({ message: 'Failed to update stock in record' });
  }
};

const deleteStockIn = async (req, res) => {
  try {
    const record = await StockIn.findByPk(req.params.id);

    if (!record) {
      return res.status(404).json({ message: 'Stock in record not found' });
    }

    await record.destroy();
    return res.json({ message: 'Stock in record deleted successfully' });
  } catch (error) {
    console.error('Delete stockin error:', error);
    return res.status(500).json({ message: 'Failed to delete stock in record' });
  }
};

module.exports = {
  getAllStockIn,
  getStockInById,
  createStockIn,
  updateStockIn,
  deleteStockIn,
};
