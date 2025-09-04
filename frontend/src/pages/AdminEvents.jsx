import { useEffect, useState } from 'react';
import API from '../services/api';

export default function AdminEvents() {
  const [events, setEvents] = useState([]);
  const [pubs, setPubs] = useState([]);
  const [form, setForm] = useState({ pubId: '', name: '', eventDate: '', startTime: '', price: '', totalSeats: '' });
  const [editId, setEditId] = useState(null);

  const load = async () => {
    try {
      const [evRes, pubRes] = await Promise.all([API.get('/events'), API.get('/pubs')]);
      setEvents(evRes.data);
      setPubs(Array.isArray(pubRes.data) ? pubRes.data : pubRes.data?.pubs || []);
    } catch {
      alert('Failed to load events/pubs');
    }
  };
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await API.put(`/events/${editId}`, form);
        alert('Event updated');
      } else {
        await API.post('/events', form);
        alert('Event created');
      }
      setForm({ pubId: '', name: '', eventDate: '', startTime: '', price: '', totalSeats: '' });
      setEditId(null);
      load();
    } catch (e) {
      alert(e.response?.data?.error || 'Failed to save event');
    }
  };

  const edit = (ev) => {
    setEditId(ev.id);
    setForm({
      pubId: ev.pubId,
      name: ev.name,
      eventDate: ev.eventDate,
      startTime: ev.startTime,
      price: ev.price,
      totalSeats: ev.totalSeats
    });
  };

  const remove = async (id) => {
    if (!confirm('Delete this event?')) return;
    try { await API.delete(`/events/${id}`); setEvents(events.filter(e => e.id !== id)); } catch { alert('Delete failed'); }
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Manage Events</h2>

      <form onSubmit={submit} className="bg-white p-4 rounded shadow space-y-3 mb-6">
        <select className="w-full border p-2 rounded" value={form.pubId} onChange={e => setForm({ ...form, pubId: e.target.value })} required>
          <option value="">Select Pub</option>
          {pubs.map(p => <option key={p.id} value={p.id}>{p.name} ({p.location})</option>)}
        </select>
        <input className="w-full border p-2 rounded" placeholder="Event Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
        <input className="w-full border p-2 rounded" type="date" value={form.eventDate} onChange={e => setForm({ ...form, eventDate: e.target.value })} required />
        <input className="w-full border p-2 rounded" type="time" value={form.startTime} onChange={e => setForm({ ...form, startTime: e.target.value })} required />
        <input className="w-full border p-2 rounded" type="number" placeholder="Price" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
        <input className="w-full border p-2 rounded" type="number" placeholder="Total Seats" value={form.totalSeats} onChange={e => setForm({ ...form, totalSeats: e.target.value })} required />
        <div className="space-x-2">
          <button className="bg-blue-600 text-white px-3 py-1 rounded">{editId ? 'Update Event' : 'Create Event'}</button>
          {editId && <button type="button" onClick={() => { setEditId(null); setForm({ pubId: '', name: '', eventDate: '', startTime: '', price: '', totalSeats: '' }); }} className="bg-gray-300 px-3 py-1 rounded">Cancel</button>}
        </div>
      </form>

      <ul className="space-y-3">
        {events.map(ev => (
          <li key={ev.id} className="bg-white p-4 rounded shadow flex items-center justify-between">
            <div>
              <div className="font-medium">{ev.name}</div>
              <div className="text-sm text-gray-600">{ev.Pub?.name} • {ev.Pub?.location}</div>
              <div className="text-sm">{ev.eventDate} • {ev.startTime}</div>
              <div className="text-sm">₹{Number(ev.price || 0).toFixed(2)} • Seats {ev.availableSeats}/{ev.totalSeats}</div>
            </div>
            <div className="space-x-2">
              <button onClick={() => edit(ev)} className="bg-yellow-500 text-white px-3 py-1 rounded">Edit</button>
              <button onClick={() => remove(ev.id)} className="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
