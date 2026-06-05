/**
 * StockIn model - records incoming inventory
 */
const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const User = require('./User');

const StockIn = sequelize.define(
  'StockIn',
  {
    stockin_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    item_name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    quantity_in: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    supplier_name: {
      type: DataTypes.STRING(150),
      allowNull: true,
    },
    stockin_date: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
  },
  {
    tableName: 'stockin',
    timestamps: false,
  }
);

StockIn.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

module.exports = StockIn;
