import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import ConferenceDetail from './pages/ConferenceDetail';
import AdminParser from './pages/AdminParser';
import AdminConferences from './pages/AdminConferences';
import Metrics from './pages/Metrics';

function ProtectedRoute({ children, adminOnly = false }) {
  const { user } = useAuth();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  if (adminOnly && !user.is_staff) {
    return <Navigate to="/" replace />;
  }
  return children;
}

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/conference/:id" element={<ConferenceDetail />} />
          <Route path="/admin/parser" element={<ProtectedRoute adminOnly><AdminParser /></ProtectedRoute>} />
          <Route path="/admin/conferences" element={<ProtectedRoute adminOnly><AdminConferences /></ProtectedRoute>} />
          <Route path="/admin/metrics" element={<ProtectedRoute adminOnly><Metrics /></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}
