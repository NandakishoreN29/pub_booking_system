import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import API from '../services/api';

export default function PaymentSuccess() {
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const confirmBooking = async () => {
      try {
        const eventId = searchParams.get('eventId');
        const tickets = searchParams.get('tickets');
        const token = localStorage.getItem('token');
        if (!eventId || !tickets) return;

        await API.post(
          '/bookings/confirm',
          { eventId, tickets },
          { headers: { Authorization: `Bearer ${token}` } }
        );
      } catch (err) {
        console.error('Booking confirmation failed:', err);
      }
    };

    confirmBooking();
  }, [searchParams]);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>✅ Payment Successful!</h2>
      <p>Your booking has been confirmed.</p>
    </div>
  );
}
