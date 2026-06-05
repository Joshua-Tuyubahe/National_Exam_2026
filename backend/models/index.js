/**
 * Model index - exports all Sequelize models and associations
 */
const User = require('./User');
const StockIn = require('./StockIn');
const StockOut = require('./StockOut');

User.hasMany(StockIn, { foreignKey: 'user_id', as: 'stockIns' });
User.hasMany(StockOut, { foreignKey: 'user_id', as: 'stockOuts' });

module.exports = { User, StockIn, StockOut };
