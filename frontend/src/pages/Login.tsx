import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { Mail, Lock, AlertCircle, ArrowLeft, LogIn } from 'lucide-react';

const Login: React.FC = () => {
  const { login } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const loggedUser = await login(email, password);
      if (loggedUser && loggedUser.role === 'ADMIN') {
        navigate('/admin/dashboard');
      } else {
        navigate('/dashboard');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Invalid email or password. Try farmer@nova.demo / password123');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* Decorative Blob */}
      <div className="absolute -top-12 -left-12 w-64 h-64 organic-blob opacity-60" />
      <div className="absolute -bottom-12 -right-12 w-80 h-80 organic-blob opacity-60" />

      <div className="w-full max-w-md glass-panel p-8 rounded-3xl border border-stone-200/60 shadow-xl relative z-10">
        {/* Back Link */}
        <div className="mb-4">
          <Link to="/" className="inline-flex items-center gap-1.5 text-[10px] font-bold text-stone-400 hover:text-stone-600 uppercase tracking-widest transition-colors duration-150">
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Homepage
          </Link>
        </div>

        {/* Brand Logo Header */}
        <div className="flex flex-col items-center mb-8">
          <Link to="/" className="hover:opacity-90 transition-opacity mb-3 block">
            <img src="/logo.png" alt="NOVA Logo" className="w-12 h-12 object-contain" />
          </Link>
          <h2 className="font-serif font-bold text-2xl text-stone-900 tracking-tight">Welcome to NOVA</h2>
          <p className="text-xs text-stone-500 font-medium mt-1">Intelligence that reaches everyone.</p>
        </div>

        {error && (
          <div className="flex items-start gap-2.5 p-3.5 mb-6 rounded-2xl bg-red-50 border border-red-100 text-xs text-red-700">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email field */}
          <div>
            <label className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block mb-1.5">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-3.5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. farmer@nova.demo"
                className="w-full bg-white/70 border border-stone-200/80 rounded-xl py-3 pl-10 pr-4 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 transition-all duration-200"
              />
            </div>
          </div>

          {/* Password field */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">Password</label>
              <Link to="/forgot-password" className="text-[10px] font-bold text-emerald-600 hover:text-emerald-700 tracking-wide uppercase">Forgot?</Link>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-3.5" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-white/70 border border-stone-200/80 rounded-xl py-3 pl-10 pr-4 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 transition-all duration-200"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 disabled:bg-stone-200 text-white font-bold py-3 rounded-xl text-sm transition-all duration-200 shadow-md shadow-emerald-700/10 mt-6"
          >
            {loading ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                <LogIn className="w-4 h-4" />
                Sign In
              </>
            )}
          </button>
        </form>

        {/* Demo Quick login links */}
        <div className="mt-6 pt-5 border-t border-stone-200/50">
          <p className="text-[10px] font-bold text-stone-400 uppercase tracking-wider text-center mb-2.5">Quick Demo Accounts (Pass: password123)</p>
          <div className="grid grid-cols-2 gap-2 text-center">
            <button
              onClick={() => { setEmail('farmer@nova.demo'); setPassword('password123'); }}
              className="px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-emerald-50 border border-stone-200/30 text-[10px] font-semibold text-stone-700 hover:text-emerald-700 transition-all duration-150"
            >
              🌾 Farmer Demo
            </button>
            <button
              onClick={() => { setEmail('artisan@nova.demo'); setPassword('password123'); }}
              className="px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-emerald-50 border border-stone-200/30 text-[10px] font-semibold text-stone-700 hover:text-emerald-700 transition-all duration-150"
            >
              🎨 Artisan Demo
            </button>
            <button
              onClick={() => { setEmail('student@nova.demo'); setPassword('password123'); }}
              className="px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-emerald-50 border border-stone-200/30 text-[10px] font-semibold text-stone-700 hover:text-emerald-700 transition-all duration-150"
            >
              📚 Student Demo
            </button>
            <button
              onClick={() => { setEmail('admin@nova.demo'); setPassword('password123'); }}
              className="px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-emerald-50 border border-stone-200/30 text-[10px] font-semibold text-stone-700 hover:text-emerald-700 transition-all duration-150"
            >
              🛡️ Admin Dashboard
            </button>
          </div>
        </div>

        <p className="text-center text-xs text-stone-500 mt-6">
          Don't have an account?{' '}
          <Link to="/register" className="font-bold text-emerald-600 hover:text-emerald-700">
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
