import React, { useEffect, useState } from 'react';
import API from '../services/api';

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await API.get('/bookings/me', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setBookings(res.data);
      } catch (err) {
        console.error('Failed to fetch bookings', err);
      }
    };
    fetchBookings();
  }, [token]);

  const handleCancel = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    try {
      await API.delete(`/bookings/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setBookings(bookings.filter(b => b.id !== id));
      alert('Booking cancelled');
    } catch (err) {
      alert('Failed to cancel booking');
    }
  };

  if (!token) return <p>Please login to view bookings.</p>;

  return (
    <div style={{ padding: '20px' }}>
      <h2>My Bookings</h2>
      {bookings.length === 0 ? (
        <p>No bookings yet.</p>
      ) : (
        <ul>
          {bookings.map(b => (
            <li key={b.id} style={{ marginBottom: '15px' }}>
              <strong>{b.Event?.name}</strong>  
              <br />
              Date: {b.Event?.eventDate} {b.Event?.startTime}  
              <br />
              Venue: {b.Event?.Pub?.name}  
              <br />
              🎟 Tickets Booked: {b.tickets}  
              <br />
              Status: {b.status}  
              <br />
              <button onClick={() => handleCancel(b.id)}>Cancel</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
