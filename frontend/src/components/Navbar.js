import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <nav style={{ display: 'flex', gap: '10px', padding: '10px', background: '#222', color: '#fff' }}>
      <Link to="/">Events</Link>
      {token && <Link to="/bookings">My Bookings</Link>}
      {role === 'admin' && (
        <>
          <Link to="/admin/pubs">Manage Pubs</Link>
          <Link to="/admin/events">Manage Events</Link>
        </>
      )}
      {!token ? <Link to="/login">Login</Link> : <button onClick={handleLogout}>Logout</button>}
    </nav>
  );
}
