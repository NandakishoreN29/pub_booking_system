import { useEffect, useState } from 'react';
import API from '../services/api';

export default function AdminPubs() {
  const [pubs, setPubs] = useState([]);
  const [form, setForm] = useState({ name: '', location: '', capacity: '', description: '' });
  const [edit, setEdit] = useState(null);

  const load = async () => {
    try { const res = await API.get('/pubs'); setPubs(res.data); } catch { alert('Failed to load pubs'); }
  };
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (edit) {
        await API.put(`/pubs/${edit.id}`, form);
        alert('Pub updated');
      } else {
        await API.post('/pubs', form);
        alert('Pub created');
      }
      setForm({ name: '', location: '', capacity: '', description: '' });
      setEdit(null);
      load();
    } catch (e) { alert(e.response?.data?.error || 'Failed to save'); }
  };

  const remove = async (id) => {
    if (!confirm('Delete this pub?')) return;
    try { await API.delete(`/pubs/${id}`); setPubs(pubs.filter(p => p.id !== id)); } catch { alert('Delete failed'); }
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Manage Pubs</h2>

      <form onSubmit={submit} className="bg-white p-4 rounded shadow space-y-3 mb-6">
        <input className="w-full border p-2 rounded" placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
        <input className="w-full border p-2 rounded" placeholder="Location" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} required />
        <input className="w-full border p-2 rounded" type="number" placeholder="Capacity" value={form.capacity} onChange={e => setForm({ ...form, capacity: e.target.value })} required />
        <input className="w-full border p-2 rounded" placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
        <div className="space-x-2">
          <button className="bg-blue-600 text-white px-3 py-1 rounded">{edit ? 'Update Pub' : 'Add Pub'}</button>
          {edit && <button type="button" onClick={() => { setEdit(null); setForm({ name: '', location: '', capacity: '', description: '' }); }} className="bg-gray-300 px-3 py-1 rounded">Cancel</button>}
        </div>
      </form>

      <ul className="space-y-3">
        {pubs.map(p => (
          <li key={p.id} className="bg-white p-4 rounded shadow flex items-center justify-between">
            <div>
              <div className="font-medium">{p.name}</div>
              <div className="text-sm text-gray-600">{p.location} • Capacity {p.capacity}</div>
            </div>
            <div className="space-x-2">
              <button onClick={() => { setEdit(p); setForm({ name: p.name, location: p.location, capacity: p.capacity, description: p.description || '' }); }} className="bg-yellow-500 text-white px-3 py-1 rounded">Edit</button>
              <button onClick={() => remove(p.id)} className="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
