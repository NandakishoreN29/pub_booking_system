import React, { useEffect, useState } from 'react';
import API from '../services/api';

export default function Events() {
  const [events, setEvents] = useState([]);
  const [tickets, setTickets] = useState({}); // store ticket count per event
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await API.get('/events');
        setEvents(res.data);
      } catch (err) {
        console.error('Failed to fetch events', err);
      }
    };
    fetchEvents();
  }, []);

  const handleTicketsChange = (eventId, value) => {
    setTickets({ ...tickets, [eventId]: value });
  };

  const handleBook = async (eventId, price) => {
    if (!token) {
      alert('Please login to book.');
      return;
    }

    const numTickets = tickets[eventId] || 1;

    try {
      const res = await API.post(
        '/bookings/pay',
        { eventId, tickets: numTickets },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      window.location.href = res.data.url; // redirect to Stripe Checkout
    } catch (err) {
      alert(err.response?.data?.error || 'Booking failed');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Available Events</h2>
      <ul>
        {events.map(ev => (
          <li key={ev.id} style={{ marginBottom: '20px' }}>
            <strong>{ev.name}</strong> ({ev.eventDate} {ev.startTime}) <br />
            Venue: {ev.Pub?.name} ({ev.Pub?.location}) <br />
            Price: ₹{ev.price} | Seats left: {ev.availableSeats}/{ev.totalSeats}
            <br />
            <input
              type="number"
              min="1"
              max={ev.availableSeats}
              value={tickets[ev.id] || 1}
              onChange={(e) => handleTicketsChange(ev.id, parseInt(e.target.value))}
              style={{ width: '60px', marginRight: '10px' }}
            />
            <button onClick={() => handleBook(ev.id, ev.price)}>Book Now</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
