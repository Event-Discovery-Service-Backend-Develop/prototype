import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Navbar() {
  const { user, signOut } = useAuth();

  return (
    <header className="bg-slate-900 text-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            <Link to="/" className="text-lg font-semibold hover:text-sky-300">Event Discovery</Link>
            <Link to="/" className="text-sm text-slate-300 hover:text-white">Conferences</Link>
            {user?.is_staff && (
              <>
                <Link to="/admin/parser" className="text-sm text-slate-300 hover:text-white">Parser</Link>
                <Link to="/admin/conferences" className="text-sm text-slate-300 hover:text-white">Admin</Link>
                <Link to="/admin/metrics" className="text-sm text-slate-300 hover:text-white">Metrics</Link>
              </>
            )}
          </div>

          <div className="flex items-center gap-4">
            {user ? (
              <>
                <span className="text-sm text-slate-300">{user.email}</span>
                <Link to="/profile" className="text-sm text-slate-200 hover:text-white">Profile</Link>
                <button
                  onClick={signOut}
                  className="rounded-md bg-sky-500 px-3 py-1 text-sm font-medium text-white hover:bg-sky-400"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-sm text-slate-300 hover:text-white">Login</Link>
                <Link to="/register" className="rounded-md bg-sky-500 px-3 py-1 text-sm font-medium text-white hover:bg-sky-400">Register</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
