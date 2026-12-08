import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import ThemeToggle from '../components/ThemeToggle';
import api from '../services/api';
import { Eye, EyeOff, CheckCircle2 } from 'lucide-react';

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
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-main)] flex items-center justify-center p-4">
      <div className="fixed top-4 right-4">
        <ThemeToggle />
      </div>

      <div className="w-full max-w-md">
        <div className="text-center mb-6">
          <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-yellow-400 to-orange-600 text-stone-950 font-bold text-sm">
            TB
          </div>
          <h1 className="text-2xl font-bold text-main">
            {isForgotPassword ? 'Reset Password' : 'Sign in to Team Board'}
          </h1>
          <p className="text-sm text-muted mt-1">
            {isForgotPassword
              ? 'Enter your email and choose a new password'
              : 'Enter your credentials to access your workspace'}
          </p>
        </div>

        <div className="card-simple p-6 sm:p-7">
          {!isForgotPassword && (
            <div className="grid grid-cols-2 gap-1 p-1 mb-6 rounded-lg surface-subtle">
              <button
                type="button"
                className="py-2 text-xs font-semibold rounded-md bg-orange-600 text-white"
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => navigate('/register', { state: { email } })}
                className="py-2 text-xs font-semibold rounded-md text-muted hover:text-main"
              >
                Create Account
              </button>
            </div>
          )}

          {isForgotPassword ? (
            <form onSubmit={handleResetPassword} className="space-y-4">
              {resetError && (
                <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-400">
                  {resetError}
                </div>
              )}
              {resetSuccess && (
                <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-400 flex items-center gap-2">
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
                  className="input-simple w-full px-3.5 py-2.5 text-sm"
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
                  className="input-simple w-full px-3.5 py-2.5 text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={isResetting}
                className="btn-primary w-full py-2.5 text-sm cursor-pointer"
              >
                {isResetting ? 'Updating Password...' : 'Update & Sign In'}
              </button>

              <button
                type="button"
                onClick={() => setIsForgotPassword(false)}
                className="w-full text-center text-xs font-medium text-muted hover:text-main pt-1"
              >
                Back to Sign In
              </button>
            </form>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-400">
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
                  className="input-simple w-full px-3.5 py-2.5 text-sm"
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
                    className="text-xs text-amber-500 hover:underline"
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
                    className="input-simple w-full px-3.5 pr-10 py-2.5 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-main"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full py-2.5 text-sm cursor-pointer"
              >
                {isSubmitting ? 'Signing in...' : 'Sign In'}
              </button>
            </form>
          )}

          <div className="mt-5 pt-4 border-t border-[var(--border-main)] text-center text-xs text-muted">
            Don't have an account yet?{' '}
            <Link to="/register" state={{ email }} className="font-semibold text-orange-500 hover:underline">
              Create account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
