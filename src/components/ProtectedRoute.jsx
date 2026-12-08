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
      <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-main)] flex flex-col items-center justify-center px-4">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="h-8 w-8 rounded-full border-2 border-[var(--border-main)] border-t-indigo-500 animate-spin" />
          <div>
            <p className="text-sm font-medium text-main">Loading workspace...</p>
            {slowServerMessage && (
              <p className="mt-1 text-xs text-muted">
                Waking up server (this may take a few seconds)...
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  return user ? <Outlet /> : <Navigate to="/login" replace />;
}
