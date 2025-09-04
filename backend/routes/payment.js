const express = require('express');
const router = express.Router();
const Stripe = require('stripe');
const { Event, Booking } = require('../models');
const { authenticate, authorize } = require('../middleware/auth');

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// Create checkout session
router.post('/create-checkout-session', authenticate, async (req, res) => {
  try {
    const { eventId, tickets } = req.body;
    const event = await Event.findByPk(eventId);

    if (!event) return res.status(404).json({ error: 'Event not found' });
    if (tickets > event.availableSeats) {
      return res.status(400).json({ error: 'Not enough seats available' });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'inr',
            product_data: {
              name: event.name,
              description: `Pub Event at ${event.eventDate} ${event.startTime}`
            },
            unit_amount: Math.round(event.price * 100), // in paise
          },
          quantity: tickets,
        },
      ],
      mode: 'payment',
      success_url: `${process.env.FRONTEND_URL}/payment-success?session_id={CHECKOUT_SESSION_ID}&eventId=${event.id}&tickets=${tickets}`,
      cancel_url: `${process.env.FRONTEND_URL}/payment-cancel`,
    });

    res.json({ url: session.url });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Payment session creation failed' });
  }
});

module.exports = router;
