import DashboardLayout from '../components/DashboardLayout';
import { useAuth } from '../contexts/AuthContext';

export default function ProfilePage() {
  const { user } = useAuth();

  return (
    <DashboardLayout title="Profile">
      <div className="max-w-2xl space-y-4">
        <div className="card-simple p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-indigo-600/15 text-indigo-500 text-lg font-semibold">
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </div>
            <div>
              <h2 className="text-lg font-semibold text-main">{user?.name || 'User'}</h2>
              <p className="text-sm text-muted">{user?.email}</p>
              <p className="text-xs text-muted mt-0.5">{user?.role}</p>
            </div>
          </div>
        </div>

        <div className="card-simple p-5">
          <h3 className="text-sm font-semibold text-main">Account</h3>
          <div className="mt-2 text-sm text-muted">
            Member since: {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : '—'}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
