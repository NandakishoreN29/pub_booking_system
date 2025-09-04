require('dotenv').config();
const bcrypt = require('bcryptjs');
const { sequelize, User, Pub, Event } = require('./models');

(async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();

    const adminEmail = 'admin@pub.com';
    let admin = await User.findOne({ where: { email: adminEmail } });
    if (!admin) {
      admin = await User.create({
        name: 'Admin',
        email: adminEmail,
        password: await bcrypt.hash('Admin@123', 10),
        role: 'admin'
      });
    }

    const pubName = 'Neon Nights Pub';
    let pub = await Pub.findOne({ where: { name: pubName } });
    if (!pub) {
      pub = await Pub.create({
        name: pubName,
        location: 'City Center',
        capacity: 120,
        description: 'Trendy pub with DJs'
      });
    }

    const eventName = 'Friday DJ Night';
    const date = '2025-08-24';
    let ev = await Event.findOne({ where: { name: eventName, eventDate: date, pubId: pub.id } });
    if (!ev) {
      ev = await Event.create({
        pubId: pub.id,
        name: eventName,
        eventDate: date,
        startTime: '20:00:00',
        price: 499.0,
        totalSeats: 100,
        availableSeats: 100
      });
    }

    console.log('✅ Seed complete. Admin -> admin@pub.com / Admin@123');
    process.exit(0);
  } catch (e) {
    console.error('Seed error:', e);
    process.exit(1);
  }
})();
