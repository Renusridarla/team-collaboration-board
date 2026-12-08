import {
  LayoutGrid,
  ListChecks,
  CalendarDays,
  UserCircle2,
  LogOut,
  FolderKanban,
  Activity,
  Users,
  Building2,
} from 'lucide-react';
import NotificationBell from './NotificationBell';
import SearchBar from './SearchBar';
import ThemeToggle from './ThemeToggle';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const navItems = [
  { label: 'Dashboard', icon: LayoutGrid, path: '/dashboard' },
  { label: 'Workspaces', icon: Building2, path: '/workspaces' },
  { label: 'Projects', icon: FolderKanban, path: '/projects' },
  { label: 'Tasks', icon: ListChecks, path: '/tasks' },
  { label: 'Team', icon: Users, path: '/team' },
  { label: 'Activity', icon: Activity, path: '/activity' },
  { label: 'Calendar', icon: CalendarDays, path: '/calendar' },
  { label: 'Profile', icon: UserCircle2, path: '/profile' },
];

export default function DashboardLayout({ title, children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[var(--bg-page)] text-[var(--text-main)]">
      {/* Sidebar */}
      <aside className="w-full lg:w-60 border-b lg:border-b-0 lg:border-r border-[var(--border-main)] bg-[var(--bg-surface)] px-4 py-5 flex flex-col justify-between shrink-0">
        <div>
          <div className="flex items-center gap-2.5 px-2 mb-6">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-yellow-400 to-orange-600 text-stone-950 font-bold text-xs">
              TB
            </div>
            <div>
              <h2 className="text-sm font-semibold text-main leading-tight">Team Board</h2>
              <p className="text-xs text-muted">Workspace</p>
            </div>
          </div>

          <nav className="space-y-1">
            {navItems.map(({ label, icon: Icon, path }) => (
              <NavLink
                key={label}
                to={path}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-orange-500/15 text-amber-500'
                      : 'text-muted hover:bg-[var(--bg-subtle)] hover:text-[var(--text-main)]'
                  }`
                }
              >
                <Icon size={17} />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="mt-6 pt-4 border-t border-[var(--border-main)] space-y-3">
          <div className="flex items-center gap-2.5 px-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full surface-subtle text-xs font-semibold text-main shrink-0">
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-main truncate">{user?.name || 'User'}</p>
              <p className="text-xs text-muted truncate">{user?.email || ''}</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="btn-secondary flex w-full items-center gap-2.5 px-3 py-2 text-sm"
          >
            <LogOut size={15} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 border-b border-[var(--border-main)] bg-[var(--bg-surface)] px-4 py-3.5 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h1 className="text-lg font-semibold text-main">{title}</h1>

            <div className="flex items-center gap-2.5">
              <div className="hidden md:block">
                <SearchBar />
              </div>
              <ThemeToggle />
              <NotificationBell />
            </div>
          </div>
        </header>

        <div className="flex-1 p-4 sm:p-6 overflow-y-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
