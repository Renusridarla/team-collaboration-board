import { useEffect, useState, useRef } from 'react';
import api from '../services/api';
import { Bell } from 'lucide-react';

export default function NotificationBell() {
  const [notifications, setNotifications] = useState([]);
  const [open, setOpen] = useState(false);
  const ref = useRef();

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    try {
      const res = await api.get('/notifications');
      setNotifications(res.data || []);
    } catch (e) {}
  };

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, []);

  const markRead = async (id) => {
    try { await api.patch(`/notifications/${id}/read`); load(); } catch (e) {}
  };

  const del = async (id) => {
    try { await api.delete(`/notifications/${id}`); load(); } catch (e) {}
  };

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Notifications"
        className="btn-secondary relative flex h-9 w-9 items-center justify-center rounded-full cursor-pointer"
      >
        <Bell size={15} />
        {unreadCount > 0 && (
          <span className="absolute -right-0.5 -top-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-orange-600 px-1 text-[10px] font-semibold text-white">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="card-simple absolute right-0 z-50 mt-2 w-80 p-4 shadow-xl">
          <div className="flex items-center justify-between pb-2.5 border-b border-[var(--border-main)]">
            <div className="text-sm font-semibold text-main">Notifications</div>
            <button onClick={() => setOpen(false)} className="text-xs text-muted hover:text-main">
              Close
            </button>
          </div>
          <div className="mt-3 space-y-2 max-h-64 overflow-auto">
            {notifications.length === 0 && (
              <div className="py-4 text-center text-sm text-muted">No notifications</div>
            )}
            {notifications.map((n) => (
              <div key={n._id} className="surface-subtle rounded-2xl p-3">
                <div className="flex justify-between gap-2">
                  <div className="text-sm font-medium text-main">{n.title}</div>
                  <div className="text-xs text-muted shrink-0">
                    {new Date(n.createdAt).toLocaleDateString()}
                  </div>
                </div>
                <div className="mt-0.5 text-xs text-muted">{n.message}</div>
                <div className="mt-2 flex gap-3">
                  {!n.isRead && (
                    <button onClick={() => markRead(n._id)} className="text-xs font-medium text-amber-500">
                      Mark read
                    </button>
                  )}
                  <button onClick={() => del(n._id)} className="text-xs text-muted hover:text-rose-500">
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
