import { useState } from 'react';
import {
  LogOut,
  Menu,
  X,
  ArrowUpRight,
  User,
} from 'lucide-react';
import NotificationBell from './NotificationBell';
import SearchBar from './SearchBar';
import ThemeToggle from './ThemeToggle';
import BrandLogo from './BrandLogo';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const navItems = [
  { label: 'Dashboard', path: '/dashboard' },
  { label: 'Workspaces', path: '/workspaces' },
  { label: 'Projects', path: '/projects' },
  { label: 'Tasks', path: '/tasks' },
  { label: 'Team', path: '/team' },
  { label: 'Activity', path: '/activity' },
  { label: 'Calendar', path: '/calendar' },
];

export default function DashboardLayout({ title, children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-page)] text-[var(--text-main)]">
      {/* Spotmies-Style Floating Pill Navbar */}
      <div className="sticky top-0 z-40 w-full px-4 md:px-6 pt-4 md:pt-5">
        <header className="max-w-[1320px] mx-auto w-full rounded-full border border-[var(--border-main)] bg-[var(--bg-surface)]/85 backdrop-blur-md px-5 py-2.5 shadow-lg flex items-center justify-between gap-4">
          {/* Left: Brand Logo */}
          <Link to="/dashboard" className="shrink-0">
            <BrandLogo size="sm" showWordmark />
          </Link>

          {/* Center: Horizontal Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6">
            {navItems.map(({ label, path }) => (
              <NavLink
                key={label}
                to={path}
                className={({ isActive }) =>
                  `relative py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-amber-500'
                      : 'text-muted hover:text-[var(--text-main)]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{label}</span>
                    {isActive && (
                      <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right: Utilities, Profile & CTA Pill */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden xl:block">
              <SearchBar />
            </div>

            <ThemeToggle />
            <NotificationBell />

            <Link
              to="/profile"
              title={user?.name || 'Profile'}
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[var(--border-main)] bg-[var(--bg-subtle)] pl-1.5 pr-3 py-1 text-xs font-medium text-main hover:border-amber-500/60 transition-colors"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 text-stone-950 font-bold text-[11px]">
                {user?.name?.charAt(0)?.toUpperCase() || <User size={12} />}
              </span>
              <span className="max-w-[90px] truncate">{user?.name || 'Profile'}</span>
            </Link>

            <button
              onClick={handleLogout}
              title="Logout"
              className="hidden md:inline-flex items-center gap-2 rounded-full border border-[var(--border-main)] bg-[var(--bg-subtle)] px-3.5 py-1.5 text-xs font-medium text-main hover:border-amber-500/60 transition-colors cursor-pointer"
            >
              <span>Logout</span>
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--bg-surface)]">
                <LogOut size={11} />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="lg:hidden btn-secondary flex h-9 w-9 items-center justify-center rounded-full"
            >
              {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </header>

        {/* Mobile Floating Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden max-w-[1320px] mx-auto mt-2 rounded-3xl border border-[var(--border-main)] bg-[var(--bg-surface)] p-4 shadow-xl">
            <div className="mb-3 xl:hidden">
              <SearchBar />
            </div>
            <nav className="grid grid-cols-2 gap-1.5">
              {navItems.map(({ label, path }) => (
                <NavLink
                  key={label}
                  to={path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-orange-500/15 text-amber-500'
                        : 'text-muted hover:bg-[var(--bg-subtle)] hover:text-[var(--text-main)]'
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}
              <NavLink
                to="/profile"
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-orange-500/15 text-amber-500'
                      : 'text-muted hover:bg-[var(--bg-subtle)] hover:text-[var(--text-main)]'
                  }`
                }
              >
                Profile
              </NavLink>
            </nav>
            <div className="mt-3 pt-3 border-t border-[var(--border-main)] flex items-center justify-between">
              <div className="text-xs text-muted truncate pr-3">{user?.email || ''}</div>
              <button
                onClick={handleLogout}
                className="btn-secondary inline-flex items-center gap-1.5 px-3 py-1.5 text-xs"
              >
                <LogOut size={13} />
                <span>Logout</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-[1320px] mx-auto px-4 md:px-6 pt-8 pb-16">
        {title && (
          <div className="mb-6 flex items-center justify-between border-b border-[var(--border-main)] pb-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-500">
                Workspace
              </p>
              <h1 className="mt-1 text-2xl md:text-3xl font-bold tracking-tight text-main">
                {title}
              </h1>
            </div>
          </div>
        )}

        {children}
      </main>

      {/* Spotmies-Style Clean Footer */}
      <footer className="w-full border-t border-[var(--border-main)] bg-[var(--bg-surface)]/40 pt-12 pb-8">
        <div className="max-w-[1320px] mx-auto px-4 md:px-6">
          <div className="flex flex-wrap justify-between gap-y-8 mb-10">
            <div className="w-full md:w-5/12 lg:w-4/12">
              <BrandLogo size="sm" showWordmark />
              <p className="mt-4 text-sm text-muted leading-relaxed max-w-sm">
                Organize workspaces, ship projects faster, and keep your team aligned on tasks, deadlines, and activity.
              </p>
            </div>

            <div className="w-1/2 sm:w-auto">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-main mb-3">
                Useful Links
              </p>
              <ul className="space-y-2.5 text-sm text-muted">
                <li><Link to="/dashboard" className="hover:text-amber-500 transition-colors">Dashboard</Link></li>
                <li><Link to="/workspaces" className="hover:text-amber-500 transition-colors">Workspaces</Link></li>
                <li><Link to="/projects" className="hover:text-amber-500 transition-colors">Projects</Link></li>
                <li><Link to="/tasks" className="hover:text-amber-500 transition-colors">Tasks</Link></li>
              </ul>
            </div>

            <div className="w-1/2 sm:w-auto">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-main mb-3">
                More
              </p>
              <ul className="space-y-2.5 text-sm text-muted">
                <li><Link to="/team" className="hover:text-amber-500 transition-colors">Team</Link></li>
                <li><Link to="/activity" className="hover:text-amber-500 transition-colors">Activity</Link></li>
                <li><Link to="/calendar" className="hover:text-amber-500 transition-colors">Calendar</Link></li>
                <li>
                  <Link to="/projects/new" className="inline-flex items-center gap-1 hover:text-amber-500 transition-colors">
                    New Project <ArrowUpRight size={13} />
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-[var(--border-main)] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted">
            <p>© {new Date().getFullYear()} Team Board. Built for collaborative engineering teams.</p>
            <p className="tracking-[0.15em] uppercase text-[11px]">All Systems Operational</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
