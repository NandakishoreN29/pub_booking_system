const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Pub = sequelize.define('Pub', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false, unique: true },
  location: { type: DataTypes.STRING, allowNull: false },
  capacity: { type: DataTypes.INTEGER, allowNull: false },
  description: { type: DataTypes.TEXT }
});

module.exports = Pub;
