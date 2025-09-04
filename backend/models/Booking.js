const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const User = require('./User');
const Event = require('./Event');

const Booking = sequelize.define('Booking', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  tickets: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },
  status: { 
    type: DataTypes.ENUM('confirmed', 'cancelled'), 
    defaultValue: 'confirmed' 
  }
});

// Associations
User.hasMany(Booking, { foreignKey: 'userId' });
Booking.belongsTo(User, { foreignKey: 'userId' });

Event.hasMany(Booking, { foreignKey: 'eventId' });
Booking.belongsTo(Event, { foreignKey: 'eventId' });

module.exports = Booking;
