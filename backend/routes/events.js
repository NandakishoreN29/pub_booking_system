const express = require('express');
const { Event, Pub } = require('../models');
const { authenticate, authorize } = require('../middleware/auth');
const router = express.Router();

// List (public) with optional filters
router.get('/', async (req, res) => {
  try {
    const { pubId, date } = req.query;
    const where = {};
    if (pubId) where.pubId = pubId;
    if (date) where.eventDate = date;

    const events = await Event.findAll({
      where,
      include: [{ model: Pub, attributes: ['id', 'name', 'location'] }],
      order: [['eventDate', 'ASC'], ['startTime', 'ASC']]
    });
    res.json(events);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// Create (admin)
router.post('/', authenticate, authorize('admin'), async (req, res) => {
  try {
    const { pubId, name, eventDate, startTime, price = 0, totalSeats } = req.body;
    if (!pubId || !name || !eventDate || !startTime || !totalSeats)
      return res.status(400).json({ error: 'pubId, name, eventDate, startTime, totalSeats required' });

    const ev = await Event.create({ pubId, name, eventDate, startTime, price, totalSeats, availableSeats: totalSeats });
    res.status(201).json(ev);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// Update (admin)
router.put('/:id', authenticate, authorize('admin'), async (req, res) => {
  try {
    const ev = await Event.findByPk(req.params.id);
    if (!ev) return res.status(404).json({ error: 'Event not found' });

    const { name, eventDate, startTime, price, totalSeats, pubId } = req.body;

    if (totalSeats !== undefined) {
      const booked = ev.totalSeats - ev.availableSeats;
      if (totalSeats < booked) return res.status(400).json({ error: 'totalSeats less than already booked' });
      ev.totalSeats = totalSeats;
      ev.availableSeats = totalSeats - booked;
    }

    if (pubId !== undefined) ev.pubId = pubId;
    if (name !== undefined) ev.name = name;
    if (eventDate !== undefined) ev.eventDate = eventDate;
    if (startTime !== undefined) ev.startTime = startTime;
    if (price !== undefined) ev.price = price;

    await ev.save();
    res.json(ev);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// Delete (admin)
router.delete('/:id', authenticate, authorize('admin'), async (req, res) => {
  try {
    const ev = await Event.findByPk(req.params.id);
    if (!ev) return res.status(404).json({ error: 'Event not found' });
    await ev.destroy();
    res.json({ message: 'Event deleted' });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

module.exports = router;
