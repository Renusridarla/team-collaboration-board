import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import CustomCursor from '../components/CustomCursor';
import Magnetic from '../components/Magnetic';
import { User, Mail, Lock, ShieldCheck, ArrowRight, Eye, EyeOff, AlertCircle } from 'lucide-react';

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

  const isEmailExistsError = error && (
    error.toLowerCase().includes('already exists') ||
    error.toLowerCase().includes('email exists')
  );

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
          <h1 className="text-3xl font-black tracking-tight text-white">Create an Account</h1>
          <p className="text-sm text-purple-200/70 mt-1">Join Team Collaboration Board to start managing projects</p>
        </div>

        {/* Register Glass Card */}
        <div className="glass-card-purple p-8 rounded-3xl shadow-2xl relative overflow-hidden">
          {/* Mode Tabs */}
          <div className="grid grid-cols-2 p-1 mb-6 rounded-2xl bg-purple-950/60 border border-purple-800/40">
            <button
              type="button"
              onClick={() => navigate('/login', { state: { email } })}
              className="py-2.5 text-xs font-bold rounded-xl transition-all text-purple-300/70 hover:text-white"
            >
              Sign In
            </button>
            <button
              type="button"
              className="py-2.5 text-xs font-bold rounded-xl transition-all bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md shadow-purple-900/50"
            >
              Create Account
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              isEmailExistsError ? (
                <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 text-xs animate-scale-in">
                  <div className="flex items-center gap-2 text-amber-300 font-bold text-sm mb-1.5">
                    <AlertCircle size={18} />
                    <span>Account Already Exists!</span>
                  </div>
                  <p className="text-amber-200/90 mb-3 leading-relaxed">
                    The email <strong className="text-white underline">{email}</strong> already has an account. You are on the <span className="font-semibold text-white">Create Account</span> page!
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate('/login', { state: { email } })}
                    className="w-full btn-purple-glow py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-lg"
                  >
                    <span>Switch to Sign In as {email}</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              ) : (
                <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs font-semibold text-rose-300 animate-scale-in">
                  {error}
                </div>
              )
            )}

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-purple-300 mb-1.5">
                Full Name *
              </label>
              <div className="relative">
                <User size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-purple-400/60" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Renu Sri"
                  className="w-full rounded-xl border border-purple-900/50 bg-purple-950/40 pl-11 pr-4 py-2.5 text-sm text-white placeholder-purple-300/40 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-purple-300 mb-1.5">
                Email Address *
              </label>
              <div className="relative">
                <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-purple-400/60" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="name@company.com"
                  className="w-full rounded-xl border border-purple-900/50 bg-purple-950/40 pl-11 pr-4 py-2.5 text-sm text-white placeholder-purple-300/40 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-purple-300 mb-1.5">
                Password *
              </label>
              <div className="relative">
                <Lock size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-purple-400/60" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-purple-900/50 bg-purple-950/40 pl-11 pr-11 py-2.5 text-sm text-white placeholder-purple-300/40 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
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

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-purple-300 mb-1.5">
                Role
              </label>
              <div className="relative">
                <ShieldCheck size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-purple-400/60" />
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full rounded-xl border border-purple-900/50 bg-purple-950/40 pl-11 pr-4 py-2.5 text-sm text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
                >
                  <option value="Team Member" className="bg-[#050508] text-white">Team Member</option>
                  <option value="Project Manager" className="bg-[#050508] text-white">Project Manager</option>
                  <option value="Admin" className="bg-[#050508] text-white">Admin</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full btn-purple-glow py-3.5 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer mt-2"
            >
              {isSubmitting ? (
                <span>Creating Account...</span>
              ) : (
                <>
                  <span>Create Account</span>
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-purple-900/40 text-center text-xs text-purple-300/70">
            Already have an account?{' '}
            <Link
              to="/login"
              state={{ email }}
              className="font-bold text-purple-300 hover:text-white transition-colors underline"
            >
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
