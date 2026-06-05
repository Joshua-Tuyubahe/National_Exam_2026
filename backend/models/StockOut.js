/**
 * StockOut model - records outgoing inventory
 */
const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const User = require('./User');

const StockOut = sequelize.define(
  'StockOut',
  {
    stockout_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    item_name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    quantity_out: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    stockout_date: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
  },
  {
    tableName: 'stockout',
    timestamps: false,
  }
);

StockOut.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

module.exports = StockOut;
