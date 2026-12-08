import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import ThemeToggle from '../components/ThemeToggle';
import BrandLogo from '../components/BrandLogo';
import api from '../services/api';
import { Eye, EyeOff, CheckCircle2, ArrowRight, FolderKanban, ListChecks, Users } from 'lucide-react';

export default function LoginPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [resetSuccess, setResetSuccess] = useState('');
  const [resetError, setResetError] = useState('');
  const [isResetting, setIsResetting] = useState(false);

  useEffect(() => {
    if (location.state?.email) {
      setEmail(location.state.email);
      setResetEmail(location.state.email);
    }
  }, [location.state]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setError('');
    setIsSubmitting(true);

    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (isResetting) return;

    setResetError('');
    setResetSuccess('');
    setIsResetting(true);

    try {
      const res = await api.post('/auth/reset-password', {
        email: resetEmail,
        newPassword,
      });
      setResetSuccess(res.data.message || 'Password updated successfully!');
      setEmail(resetEmail);
      setPassword(newPassword);
      setTimeout(() => {
        setIsForgotPassword(false);
        setResetSuccess('');
      }, 2000);
    } catch (err) {
      setResetError(err.response?.data?.message || 'Failed to reset password. Please verify your email.');
    } finally {
      setIsResetting(false);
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
              to="/register"
              state={{ email }}
              className="btn-secondary inline-flex items-center gap-2 pl-4 pr-2 py-1.5 text-xs"
            >
              <span>Create Account</span>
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
              <span>Team Collaboration Suite</span>
            </div>

            <h1 className="text-5xl font-bold tracking-tight text-main leading-[1.08]">
              The workspace built for <span className="text-muted">fast-moving teams.</span>
            </h1>
            <p className="text-base text-muted leading-relaxed max-w-lg">
              Plan projects, organize Kanban tasks, track team activity, and ship milestones together in one unified platform.
            </p>

            <div className="pt-4 space-y-4">
              <div className="flex items-center gap-3.5">
                <div className="surface-subtle flex h-10 w-10 items-center justify-center rounded-full text-amber-500 shrink-0">
                  <FolderKanban size={17} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-main">Structured Workspaces & Projects</p>
                  <p className="text-xs text-muted">Group initiatives cleanly across departments.</p>
                </div>
              </div>
              <div className="flex items-center gap-3.5">
                <div className="surface-subtle flex h-10 w-10 items-center justify-center rounded-full text-amber-500 shrink-0">
                  <ListChecks size={17} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-main">Kanban & Deadline Tracking</p>
                  <p className="text-xs text-muted">Update statuses and priorities in real time.</p>
                </div>
              </div>
              <div className="flex items-center gap-3.5">
                <div className="surface-subtle flex h-10 w-10 items-center justify-center rounded-full text-amber-500 shrink-0">
                  <Users size={17} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-main">Seamless Team Invitations</p>
                  <p className="text-xs text-muted">Collaborate with shared activity timelines.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="w-full max-w-md mx-auto lg:max-w-none">
            <div className="card-simple p-7 sm:p-10 shadow-xl">
              <div className="mb-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-500">
                  {isForgotPassword ? 'Account Recovery' : 'Welcome Back'}
                </p>
                <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-main">
                  {isForgotPassword ? 'Reset Password' : 'Sign in to Team Board'}
                </h2>
                <p className="text-sm text-muted mt-1">
                  {isForgotPassword
                    ? 'Enter your email and choose a new password.'
                    : 'Enter your credentials to access your workspace.'}
                </p>
              </div>

              {!isForgotPassword && (
                <div className="grid grid-cols-2 gap-1 p-1 mb-6 rounded-full surface-subtle">
                  <button
                    type="button"
                    className="py-2 text-xs font-semibold rounded-full bg-orange-600 text-white"
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/register', { state: { email } })}
                    className="py-2 text-xs font-semibold rounded-full text-muted hover:text-main cursor-pointer"
                  >
                    Create Account
                  </button>
                </div>
              )}

              {isForgotPassword ? (
                <form onSubmit={handleResetPassword} className="space-y-4">
                  {resetError && (
                    <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-400">
                      {resetError}
                    </div>
                  )}
                  {resetSuccess && (
                    <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-400 flex items-center gap-2">
                      <CheckCircle2 size={15} />
                      <span>{resetSuccess}</span>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-medium text-muted mb-1.5">Account Email</label>
                    <input
                      type="email"
                      required
                      value={resetEmail}
                      onChange={(e) => setResetEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="input-simple w-full px-4 py-3 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-muted mb-1.5">
                      New Password (min 6 characters)
                    </label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Enter new password"
                      className="input-simple w-full px-4 py-3 text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isResetting}
                    className="btn-primary w-full py-3 text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>{isResetting ? 'Updating Password...' : 'Update & Sign In'}</span>
                    <ArrowRight size={15} />
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsForgotPassword(false)}
                    className="w-full text-center text-xs font-medium text-muted hover:text-main pt-1 cursor-pointer"
                  >
                    Back to Sign In
                  </button>
                </form>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-400">
                      <p>{error}</p>
                      <div className="mt-2 pt-2 border-t border-rose-500/20 flex flex-wrap gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            setResetEmail(email);
                            setIsForgotPassword(true);
                          }}
                          className="text-amber-500 hover:underline font-medium"
                        >
                          Forgot password?
                        </button>
                        <button
                          type="button"
                          onClick={() => navigate('/register', { state: { email } })}
                          className="text-amber-500 hover:underline font-medium"
                        >
                          Create account instead
                        </button>
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-medium text-muted mb-1.5">Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="input-simple w-full px-4 py-3 text-sm"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-xs font-medium text-muted">Password</label>
                      <button
                        type="button"
                        onClick={() => {
                          setResetEmail(email);
                          setIsForgotPassword(true);
                        }}
                        className="text-xs text-amber-500 hover:underline cursor-pointer"
                      >
                        Forgot?
                      </button>
                    </div>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="input-simple w-full px-4 pr-11 py-3 text-sm"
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

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary w-full py-3 text-sm inline-flex items-center justify-center gap-2 cursor-pointer mt-1"
                  >
                    <span>{isSubmitting ? 'Signing in...' : 'Sign In'}</span>
                    <ArrowRight size={15} />
                  </button>
                </form>
              )}

              <div className="mt-6 pt-5 border-t border-[var(--border-main)] text-center text-xs text-muted">
                Don't have an account yet?{' '}
                <Link to="/register" state={{ email }} className="font-semibold text-orange-500 hover:underline">
                  Create account
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
