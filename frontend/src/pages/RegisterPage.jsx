import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import ThemeToggle from '../components/ThemeToggle';
import { Eye, EyeOff, AlertCircle } from 'lucide-react';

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
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-main)] flex items-center justify-center p-4">
      <div className="fixed top-4 right-4">
        <ThemeToggle />
      </div>

      <div className="w-full max-w-md my-6">
        <div className="text-center mb-6">
          <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-yellow-400 to-orange-600 text-stone-950 font-bold text-sm">
            TB
          </div>
          <h1 className="text-2xl font-bold text-main">Create an Account</h1>
          <p className="text-sm text-muted mt-1">Join Team Board to manage your projects</p>
        </div>

        <div className="card-simple p-6 sm:p-7">
          <div className="grid grid-cols-2 gap-1 p-1 mb-6 rounded-lg surface-subtle">
            <button
              type="button"
              onClick={() => navigate('/login', { state: { email } })}
              className="py-2 text-xs font-semibold rounded-md text-muted hover:text-main"
            >
              Sign In
            </button>
            <button
              type="button"
              className="py-2 text-xs font-semibold rounded-md bg-orange-600 text-white"
            >
              Create Account
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error &&
              (isEmailExistsError ? (
                <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-3.5 text-xs">
                  <div className="flex items-center gap-2 text-amber-500 font-semibold mb-1">
                    <AlertCircle size={15} />
                    <span>Account Already Exists</span>
                  </div>
                  <p className="text-muted mb-2.5">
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
                <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-400">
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
                className="input-simple w-full px-3.5 py-2.5 text-sm"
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
                className="input-simple w-full px-3.5 py-2.5 text-sm"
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

            <div>
              <label className="block text-xs font-medium text-muted mb-1.5">Role</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="input-simple w-full px-3.5 py-2.5 text-sm"
              >
                <option value="Team Member">Team Member</option>
                <option value="Project Manager">Project Manager</option>
                <option value="Admin">Admin</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary w-full py-2.5 text-sm cursor-pointer"
            >
              {isSubmitting ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <div className="mt-5 pt-4 border-t border-[var(--border-main)] text-center text-xs text-muted">
            Already have an account?{' '}
            <Link to="/login" state={{ email }} className="font-semibold text-orange-500 hover:underline">
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
