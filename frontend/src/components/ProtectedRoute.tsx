import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from './Navbar';

export default function ProtectedRoute() {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      <Navbar />
      {/* Main content area — accounts for mobile top bar (h-14 + py-4 = ~73px) and bottom nav (h-14) */}
      <main className="flex-1 flex flex-col w-full overflow-y-auto mt-[57px] md:mt-0 mb-14 md:mb-0">
        <Outlet />
      </main>
    </div>
  );
}
