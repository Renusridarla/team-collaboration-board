import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import ThemeToggle from '../components/ThemeToggle';
import BrandLogo from '../components/BrandLogo';
import { Eye, EyeOff, AlertCircle, ArrowRight, FolderKanban, ListChecks, Users } from 'lucide-react';

export default function RegisterPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { register } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState('Team Member');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (location.state?.email) {
      setEmail(location.state.email);
    }
  }, [location.state]);

  const isEmailExistsError =
    error && (error.toLowerCase().includes('already exists') || error.toLowerCase().includes('email exists'));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setError('');
    setIsSubmitting(true);

    try {
      await register(name, email, password, role);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-page)] text-[var(--text-main)]">
      {/* Floating Pill Header */}
      <div className="w-full px-4 md:px-6 pt-4 md:pt-6">
        <header className="max-w-[1200px] mx-auto rounded-full border border-[var(--border-main)] bg-[var(--bg-surface)]/85 backdrop-blur-md px-5 py-2.5 shadow-sm flex items-center justify-between gap-4">
          <BrandLogo size="sm" showWordmark />
          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <Link
              to="/login"
              state={{ email }}
              className="btn-secondary inline-flex items-center gap-2 pl-4 pr-2 py-1.5 text-xs"
            >
              <span>Sign In</span>
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--bg-surface)]">
                <ArrowRight size={11} />
              </span>
            </Link>
          </div>
        </header>
      </div>

      {/* Spotmies-Style 2-Column Asymmetric Auth Layout */}
      <div className="flex-1 flex items-center justify-center px-4 md:px-6 py-10">
        <div className="w-full max-w-[1140px] grid gap-10 lg:grid-cols-[1.05fr_0.95fr] items-center">
          {/* Left Editorial Column */}
          <div className="hidden lg:block space-y-6 pr-6">
            <div className="eyebrow-pill">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500" />
              </span>
              <span>Get Started Free</span>
            </div>

            <h1 className="text-5xl font-bold tracking-tight text-main leading-[1.08]">
              Build projects together <span className="text-muted">without friction.</span>
            </h1>
            <p className="text-base text-muted leading-relaxed max-w-lg">
              Create your Team Board account in seconds to launch workspaces, invite collaborators, and track deliverables cleanly.
            </p>

            <div className="pt-4 space-y-4">
              <div className="flex items-center gap-3.5">
                <div className="surface-subtle flex h-10 w-10 items-center justify-center rounded-full text-amber-500 shrink-0">
                  <FolderKanban size={17} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-main">Instant Workspace Setup</p>
                  <p className="text-xs text-muted">Start organizing projects right after sign up.</p>
                </div>
              </div>
              <div className="flex items-center gap-3.5">
                <div className="surface-subtle flex h-10 w-10 items-center justify-center rounded-full text-amber-500 shrink-0">
                  <ListChecks size={17} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-main">Real-Time Task Tracking</p>
                  <p className="text-xs text-muted">Priorities, deadlines, comments, and Kanban boards.</p>
                </div>
              </div>
              <div className="flex items-center gap-3.5">
                <div className="surface-subtle flex h-10 w-10 items-center justify-center rounded-full text-amber-500 shrink-0">
                  <Users size={17} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-main">Role-Based Collaboration</p>
                  <p className="text-xs text-muted">Support for Team Members, Project Managers, and Admins.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="w-full max-w-md mx-auto lg:max-w-none">
            <div className="card-simple p-7 sm:p-10 shadow-xl">
              <div className="mb-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-500">
                  New Account
                </p>
                <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-main">
                  Create an Account
                </h2>
                <p className="text-sm text-muted mt-1">
                  Join Team Board to manage your projects.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-1 p-1 mb-6 rounded-full surface-subtle">
                <button
                  type="button"
                  onClick={() => navigate('/login', { state: { email } })}
                  className="py-2 text-xs font-semibold rounded-full text-muted hover:text-main cursor-pointer"
                >
                  Sign In
                </button>
                <button
                  type="button"
                  className="py-2 text-xs font-semibold rounded-full bg-orange-600 text-white"
                >
                  Create Account
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {error &&
                  (isEmailExistsError ? (
                    <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 text-xs">
                      <div className="flex items-center gap-2 text-amber-500 font-semibold mb-1">
                        <AlertCircle size={15} />
                        <span>Account Already Exists</span>
                      </div>
                      <p className="text-muted mb-3">
                        <strong className="text-main">{email}</strong> is already registered.
                      </p>
                      <button
                        type="button"
                        onClick={() => navigate('/login', { state: { email } })}
                        className="btn-primary w-full py-2 text-xs"
                      >
                        Switch to Sign In
                      </button>
                    </div>
                  ) : (
                    <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-400">
                      {error}
                    </div>
                  ))}

                <div>
                  <label className="block text-xs font-medium text-muted mb-1.5">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Renu Sri"
                    className="input-simple w-full px-4 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-muted mb-1.5">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="name@company.com"
                    className="input-simple w-full px-4 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-muted mb-1.5">Password *</label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="input-simple w-full px-4 pr-11 py-2.5 text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted hover:text-main"
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-muted mb-1.5">Role</label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="input-simple w-full px-4 py-2.5 text-sm"
                  >
                    <option value="Team Member">Team Member</option>
                    <option value="Project Manager">Project Manager</option>
                    <option value="Admin">Admin</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full py-3 text-sm inline-flex items-center justify-center gap-2 cursor-pointer mt-1"
                >
                  <span>{isSubmitting ? 'Creating Account...' : 'Create Account'}</span>
                  <ArrowRight size={15} />
                </button>
              </form>

              <div className="mt-6 pt-5 border-t border-[var(--border-main)] text-center text-xs text-muted">
                Already have an account?{' '}
                <Link to="/login" state={{ email }} className="font-semibold text-orange-500 hover:underline">
                  Sign in
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
