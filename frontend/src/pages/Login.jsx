import { useEffect, useState } from 'react';
import API from '../services/api';
import EventCard from '../components/EventCard';
import { isLoggedIn, getRole } from '../utils/auth';

export default function Events() {
  const [events, setEvents] = useState([]);
  const [err, setErr] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const res = await API.get('/events');
        setEvents(res.data);
      } catch {
        setErr('Failed to load events');
      }
    })();
  }, []);

  const handleBook = async (ev) => {
    if (!isLoggedIn()) {
      alert('Please login to book');
      return;
    }
    if (getRole() !== 'user') {
      alert('Only user accounts can book');
      return;
    }
    const count = prompt('How many seats?');
    const noOfSeats = Number(count || '0');
    if (!noOfSeats || noOfSeats < 1) return;

    try {
      await API.post('/bookings', { eventId: ev.id, noOfSeats });
      alert('Booked successfully!');
      const res = await API.get('/events');
      setEvents(res.data);
    } catch (e) {
      alert(e.response?.data?.error || 'Booking failed');
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Events</h2>
      {err && <p className="text-red-600">{err}</p>}
      {events.length === 0 ? <p>No events</p> : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {events.map(e => <EventCard key={e.id} ev={e} onBook={handleBook} />)}
        </div>
      )}
    </div>
  );
}
