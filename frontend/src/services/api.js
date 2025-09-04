import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

export const createCheckoutSession = async (eventId, tickets, token) => {
  const res = await API.post('/payments/create-checkout-session', 
    { eventId, tickets }, 
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
};

export default API;
