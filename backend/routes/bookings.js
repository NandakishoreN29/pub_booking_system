const express = require('express');
const { Booking, Event } = require('../models');
const { authenticate, authorize } = require('../middleware/auth');
const router = express.Router();

// Create Booking (User only)
router.post('/', authenticate, authorize('user'), async (req, res) => {
  try {
    const { eventId, tickets } = req.body;
    const event = await Event.findByPk(eventId);

    if (!event) return res.status(404).json({ error: 'Event not found' });
    if (tickets > event.availableSeats)
      return res.status(400).json({ error: 'Not enough seats available' });

    const booking = await Booking.create({
      userId: req.user.id,
      eventId,
      tickets,
      status: 'confirmed'
    });

    // Decrease available seats
    event.availableSeats -= tickets;
    await event.save();

    res.status(201).json({ success: true, booking });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Get User Bookings
router.get('/me', authenticate, authorize('user'), async (req, res) => {
  try {
    const bookings = await Booking.findAll({
      where: { userId: req.user.id },
      include: [{ model: Event, include: ['Pub'] }]
    });
    res.json(bookings);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Cancel Booking
router.delete('/:id', authenticate, authorize('user'), async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id, { include: Event });
    if (!booking) return res.status(404).json({ error: 'Booking not found' });
    if (booking.userId !== req.user.id) 
      return res.status(403).json({ error: 'Not your booking' });

    if (booking.status === 'cancelled')
      return res.status(400).json({ error: 'Booking already cancelled' });

    // Restore seats
    booking.Event.availableSeats += booking.tickets;
    await booking.Event.save();

    booking.status = 'cancelled';
    await booking.save();

    res.json({ success: true, message: 'Booking cancelled' });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

module.exports = router;
