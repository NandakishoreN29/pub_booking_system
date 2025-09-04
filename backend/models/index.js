const sequelize = require('../config/db');
const User = require('./User');
const Pub = require('./Pub');
const Event = require('./Event');
const Booking = require('./Booking');

// Associations
Pub.hasMany(Event, { foreignKey: 'pubId', onDelete: 'CASCADE' });
Event.belongsTo(Pub, { foreignKey: 'pubId' });

User.hasMany(Booking, { foreignKey: 'userId', onDelete: 'CASCADE' });
Booking.belongsTo(User, { foreignKey: 'userId' });

Event.hasMany(Booking, { foreignKey: 'eventId', onDelete: 'CASCADE' });
Booking.belongsTo(Event, { foreignKey: 'eventId' });

module.exports = { sequelize, User, Pub, Event, Booking };
