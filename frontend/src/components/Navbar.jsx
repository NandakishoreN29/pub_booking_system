import { Link, useNavigate } from 'react-router-dom';
import { isLoggedIn, getRole, logoutStore } from '../utils/auth';

export default function Navbar() {
  const navigate = useNavigate();
  const role = getRole();

  return (
    <nav className="bg-blue-600 text-white px-4 py-3 flex justify-between">
      <div className="space-x-4">
        <Link to="/" className="hover:underline">Events</Link>
        {isLoggedIn() && role === 'user' && <Link to="/my-bookings" className="hover:underline">My Bookings</Link>}
        {isLoggedIn() && role === 'admin' && (
          <>
            <Link to="/admin/pubs" className="hover:underline">Manage Pubs</Link>
            <Link to="/admin/events" className="hover:underline">Manage Events</Link>
          </>
        )}
      </div>
      <div>
        {isLoggedIn() ? (
          <button
            onClick={() => { logoutStore(); navigate('/login'); }}
            className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded"
          >Logout</button>
        ) : (
          <Link to="/login" className="bg-green-500 hover:bg-green-600 px-3 py-1 rounded">Login</Link>
        )}
      </div>
    </nav>
  );
}
