import { useState, useEffect } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function ProtectedRoute() {
  const { user, loading } = useAuth();
  const [slowServerMessage, setSlowServerMessage] = useState(false);

  useEffect(() => {
    let timer;
    if (loading) {
      timer = setTimeout(() => {
        setSlowServerMessage(true);
      }, 2500);
    }
    return () => clearTimeout(timer);
  }, [loading]);

  if (loading) {
    return (
      <div className="relative min-h-screen bg-zinc-950 flex flex-col items-center justify-center px-4 font-sans text-zinc-100 selection:bg-indigo-900">
        {/* Ambient background glow */}
        <div className="pointer-events-none absolute h-[450px] w-[450px] rounded-full bg-indigo-600/10 blur-[130px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

        <div className="relative z-10 flex flex-col items-center gap-4 text-center animate-fade-in">
          {/* Glowing Animated Spinner */}
          <div className="relative flex h-12 w-12 items-center justify-center">
            <div className="absolute inset-0 rounded-full border-2 border-indigo-500/20" />
            <div className="absolute inset-0 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin" />
            <div className="h-4 w-4 rounded-full bg-indigo-500/30 blur-sm" />
          </div>

          <div>
            <h3 className="text-base font-bold tracking-tight text-white">Connecting to Workspace</h3>
            <p className="mt-1 text-xs text-zinc-400">
              {slowServerMessage
                ? 'Waking up cloud server (takes a few seconds on cold start)...'
                : 'Loading your collaboration environment...'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return user ? <Outlet /> : <Navigate to="/login" replace />;
}
