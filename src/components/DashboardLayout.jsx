import { ChevronRight, LayoutGrid, ListChecks, CalendarDays, UserCircle2, LogOut, FolderKanban, Activity, Users, Building2 } from 'lucide-react';
import NotificationBell from './NotificationBell';
import SearchBar from './SearchBar';
import CustomCursor from './CustomCursor';
import ScrollProgress from './ScrollProgress';
import Magnetic from './Magnetic';
import ThemeToggle from './ThemeToggle';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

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
  const { theme } = useTheme();
  const navigate = useNavigate();
  const isLight = theme === 'light';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className={`relative min-h-screen font-sans overflow-hidden transition-colors duration-300 ${
      isLight ? 'bg-slate-50 text-slate-900 selection:bg-purple-100 selection:text-purple-900' : 'bg-[#050508] text-zinc-100 selection:bg-purple-900 selection:text-white'
    }`}>
      {/* Scroll Progress Line */}
      <ScrollProgress />

      {/* Desktop Custom Cursor */}
      <CustomCursor />

      {/* Ambient glowing purple spheres in background */}
      <div className={`pointer-events-none fixed -top-40 -left-40 h-[600px] w-[600px] rounded-full blur-[140px] z-0 transition-opacity duration-300 ${
        isLight ? 'bg-purple-400/10' : 'bg-purple-600/15'
      }`} />
      <div className={`pointer-events-none fixed bottom-0 right-0 h-[650px] w-[650px] rounded-full blur-[160px] z-0 transition-opacity duration-300 ${
        isLight ? 'bg-indigo-400/10' : 'bg-indigo-600/12'
      }`} />
      <div className={`pointer-events-none fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full blur-[180px] z-0 transition-opacity duration-300 ${
        isLight ? 'bg-fuchsia-400/05' : 'bg-purple-900/08'
      }`} />

      <div className="relative z-10 flex min-h-screen flex-col lg:flex-row">
        {/* Sidebar */}
        <aside className={`sidebar w-full border-b backdrop-blur-xl px-4 py-5 lg:w-64 lg:border-b-0 lg:border-r flex flex-col justify-between shrink-0 transition-colors duration-300 ${
          isLight ? 'border-slate-200 bg-white/90' : 'border-purple-900/30 bg-[#090710]/85'
        }`}>
          <div>
            {/* Logo / Brand */}
            <div className="flex items-center gap-3 px-2 mb-6">
              <Magnetic strength={4}>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 via-fuchsia-600 to-indigo-600 text-white font-black text-base shadow-lg shadow-purple-600/30 transition-transform hover:scale-105">
                  TC
                </div>
              </Magnetic>
              <div>
                <h2 className={`text-base font-extrabold tracking-tight ${isLight ? 'text-slate-900' : 'text-white'}`}>
                  Collaboration
                </h2>
                <p className="text-xs text-purple-400 font-semibold tracking-wide">Purple SaaS Suite</p>
              </div>
            </div>

            {/* Navigation */}
            <nav className="space-y-1.5">
              {navItems.map(({ label, icon: Icon, path }) => (
                <NavLink
                  key={label}
                  to={path}
                  className={({ isActive }) =>
                    `group relative flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? isLight
                          ? "bg-purple-50 text-purple-900 border border-purple-200 shadow-sm"
                          : "bg-gradient-to-r from-purple-950/80 to-indigo-950/50 text-white border border-purple-500/40 shadow-lg shadow-purple-600/10"
                        : isLight
                        ? "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                        : "text-zinc-400 hover:bg-purple-950/30 hover:text-purple-200"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {/* Active Pill Indicator */}
                      {isActive && (
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-1 rounded-r-full bg-gradient-to-b from-purple-400 to-indigo-500 shadow-sm shadow-purple-500" />
                      )}
                      <Icon size={18} className={isActive ? "text-purple-400" : isLight ? "text-slate-500 transition-transform duration-200 group-hover:scale-110" : "text-zinc-400 transition-transform duration-200 group-hover:scale-110 group-hover:text-purple-300"} />
                      <span>{label}</span>
                      <ChevronRight className={`ml-auto transition-opacity ${isActive ? "opacity-90 text-purple-400" : "opacity-30 group-hover:opacity-80"}`} size={15} />
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>

          {/* User Profile & Logout at bottom */}
          <div className={`mt-8 pt-4 border-t space-y-3 ${isLight ? 'border-slate-200' : 'border-purple-900/30'}`}>
            <div className="flex items-center gap-3 px-2 py-1">
              <Magnetic strength={4}>
                <div className={`flex h-9 w-9 items-center justify-center rounded-full border font-bold text-sm shadow ${
                  isLight ? 'bg-purple-100 border-purple-300 text-purple-700' : 'bg-gradient-to-br from-purple-950 to-indigo-950 border-purple-700/60 text-purple-300'
                }`}>
                  {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                </div>
              </Magnetic>
              <div className="overflow-hidden">
                <p className={`text-sm font-medium truncate ${isLight ? 'text-slate-900' : 'text-white'}`}>{user?.name || 'User'}</p>
                <p className={`text-xs truncate ${isLight ? 'text-slate-500' : 'text-purple-300/70'}`}>{user?.email || ''}</p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-2 text-sm btn-interaction transition-colors ${
                isLight
                  ? 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  : 'border-purple-900/40 bg-purple-950/30 text-purple-300/80 hover:bg-purple-900/50 hover:text-white hover:border-purple-700/60'
              }`}
            >
              <LogOut size={16} />
              <span>Logout</span>
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col min-w-0 bg-transparent">
          {/* Header */}
          <header className={`sticky top-0 z-20 border-b backdrop-blur-xl px-4 py-4 sm:px-6 transition-colors duration-300 ${
            isLight ? 'border-slate-200 bg-white/80' : 'border-purple-900/30 bg-[#090710]/80'
          }`}>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-purple-400">Workspace Hub</p>
                <h1 className={`text-xl font-bold tracking-tight ${isLight ? 'text-slate-900' : 'text-white'}`}>{title}</h1>
              </div>

              <div className="flex items-center gap-3">
                <div className="hidden md:block w-64">
                  <SearchBar />
                </div>
                <ThemeToggle />
                <NotificationBell />
              </div>
            </div>
          </header>

          {/* Content Body with Page Transition */}
          <div className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto animate-fade-in">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
