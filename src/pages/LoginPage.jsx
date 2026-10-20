import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import CustomCursor from '../components/CustomCursor';
import Magnetic from '../components/Magnetic';
import api from '../services/api';
import { ArrowRight, Lock, Mail, Eye, EyeOff, KeyRound, CheckCircle2 } from 'lucide-react';

export default function LoginPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Forgot password state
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
    <div className="relative min-h-screen bg-[#050508] font-sans text-zinc-100 flex items-center justify-center p-4 overflow-hidden selection:bg-purple-900 selection:text-white">
      <CustomCursor />

      {/* Ambient glowing purple background spheres */}
      <div className="pointer-events-none fixed -top-32 -left-32 h-[550px] w-[550px] rounded-full bg-purple-600/15 blur-[150px]" />
      <div className="pointer-events-none fixed -bottom-32 -right-32 h-[550px] w-[550px] rounded-full bg-indigo-600/15 blur-[150px]" />
      <div className="pointer-events-none fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full bg-fuchsia-600/10 blur-[160px]" />

      <div className="w-full max-w-md relative z-10 animate-fade-in my-8">
        {/* Brand Logo */}
        <div className="flex flex-col items-center text-center mb-6">
          <Magnetic strength={5}>
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 via-fuchsia-600 to-indigo-600 text-white font-black text-xl shadow-xl shadow-purple-600/40 mb-3">
              TC
            </div>
          </Magnetic>
          <h1 className="text-3xl font-black tracking-tight text-white">
            {isForgotPassword ? 'Reset Password' : 'Sign in to Team Board'}
          </h1>
          <p className="text-sm text-purple-200/70 mt-1">
            {isForgotPassword
              ? 'Enter your email and choose a new password'
              : 'Enter your credentials to access your workspace'}
          </p>
        </div>

        {/* Auth Glass Card */}
        <div className="glass-card-purple p-8 rounded-3xl shadow-2xl relative overflow-hidden">
          {/* Mode Tabs */}
          {!isForgotPassword && (
            <div className="grid grid-cols-2 p-1 mb-6 rounded-2xl bg-purple-950/60 border border-purple-800/40">
              <button
                type="button"
                className="py-2.5 text-xs font-bold rounded-xl transition-all bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md shadow-purple-900/50"
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => navigate('/register', { state: { email } })}
                className="py-2.5 text-xs font-bold rounded-xl transition-all text-purple-300/70 hover:text-white"
              >
                Create Account
              </button>
            </div>
          )}

          {isForgotPassword ? (
            /* Reset Password Form */
            <form onSubmit={handleResetPassword} className="space-y-4 animate-fade-in">
              {resetError && (
                <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs font-semibold text-rose-300">
                  {resetError}
                </div>
              )}
              {resetSuccess && (
                <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-xs font-semibold text-emerald-300 flex items-center gap-2">
                  <CheckCircle2 size={16} />
                  <span>{resetSuccess}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-purple-300 mb-2">
                  Account Email
                </label>
                <div className="relative">
                  <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-purple-400/60" />
                  <input
                    type="email"
                    required
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full rounded-xl border border-purple-900/50 bg-purple-950/40 pl-11 pr-4 py-3 text-sm text-white placeholder-purple-300/40 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-purple-300 mb-2">
                  New Password (min 6 characters)
                </label>
                <div className="relative">
                  <KeyRound size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-purple-400/60" />
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter new password"
                    className="w-full rounded-xl border border-purple-900/50 bg-purple-950/40 pl-11 pr-4 py-3 text-sm text-white placeholder-purple-300/40 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isResetting}
                className="w-full btn-purple-glow py-3.5 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer mt-3"
              >
                {isResetting ? <span>Updating Password...</span> : <span>Update & Sign In</span>}
              </button>

              <button
                type="button"
                onClick={() => setIsForgotPassword(false)}
                className="w-full text-center text-xs font-bold text-purple-300 hover:text-white pt-2 transition-colors"
              >
                ← Back to Sign In
              </button>
            </form>
          ) : (
            /* Login Form */
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs font-semibold text-rose-300 animate-scale-in">
                  <p>{error}</p>
                  <div className="mt-2 pt-2 border-t border-rose-500/20 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setResetEmail(email);
                        setIsForgotPassword(true);
                      }}
                      className="text-purple-300 hover:text-white underline font-bold"
                    >
                      Forgot password?
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('/register', { state: { email } })}
                      className="text-purple-300 hover:text-white underline font-bold"
                    >
                      Create account instead
                    </button>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-purple-300 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-purple-400/60" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full rounded-xl border border-purple-900/50 bg-purple-950/40 pl-11 pr-4 py-3 text-sm text-white placeholder-purple-300/40 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-purple-300">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setResetEmail(email);
                      setIsForgotPassword(true);
                    }}
                    className="text-xs text-purple-400 hover:text-purple-200 transition-colors"
                  >
                    Forgot?
                  </button>
                </div>
                <div className="relative">
                  <Lock size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-purple-400/60" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-purple-900/50 bg-purple-950/40 pl-11 pr-11 py-3 text-sm text-white placeholder-purple-300/40 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-purple-400/60 hover:text-purple-200"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-purple-glow py-3.5 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer mt-2"
              >
                {isSubmitting ? (
                  <span>Signing in...</span>
                ) : (
                  <>
                    <span>Sign In</span>
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </form>
          )}

          <div className="mt-6 pt-5 border-t border-purple-900/40 text-center text-xs text-purple-300/70">
            Don't have an account yet?{' '}
            <Link
              to="/register"
              state={{ email }}
              className="font-bold text-purple-300 hover:text-white transition-colors underline"
            >
              Create account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
