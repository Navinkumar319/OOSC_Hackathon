import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, CheckCircle, AlertCircle, ArrowLeft } from 'lucide-react';
import api from '../services/api';

const ForgotPassword: React.FC = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    setError(null);

    try {
      await api.post('/api/auth/reset-password', { email, newPassword });
      setMessage('Password reset successful! Redirecting to login in 3 seconds...');
      setTimeout(() => {
        navigate('/login');
      }, 3000);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to reset password. Please check if the email exists.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 flex items-center justify-center p-4 relative overflow-hidden font-sans">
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

        <div className="flex flex-col items-center mb-8">
          <Link to="/" className="hover:opacity-90 transition-opacity mb-3 block">
            <img src="/logo.png" alt="NOVA Logo" className="w-12 h-12 object-contain" />
          </Link>
          <h2 className="font-serif font-bold text-2xl text-stone-900 tracking-tight">Reset Password</h2>
          <p className="text-xs text-stone-500 font-medium mt-1">Enter your account email and choose a new password.</p>
        </div>

        {message && (
          <div className="flex items-start gap-2.5 p-3.5 mb-6 rounded-2xl bg-emerald-50 border border-emerald-100 text-xs text-emerald-700 font-semibold">
            <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{message}</span>
          </div>
        )}

        {error && (
          <div className="flex items-start gap-2.5 p-3.5 mb-6 rounded-2xl bg-red-50 border border-red-100 text-xs text-red-700">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block mb-1">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-3.5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="farmer@nova.demo"
                className="w-full bg-white/70 border border-stone-200/80 rounded-xl py-3.5 pl-10 pr-4 text-xs outline-none focus:border-emerald-500 transition-all duration-200"
              />
            </div>
          </div>

          <div>
            <label className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block mb-1">New Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-3.5" />
              <input
                type="password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-white/70 border border-stone-200/80 rounded-xl py-3.5 pl-10 pr-4 text-xs outline-none focus:border-emerald-500 transition-all duration-200"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-stone-200 text-white font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all duration-200 shadow-md shadow-emerald-700/10 mt-6"
          >
            {loading ? 'Resetting Password...' : 'Reset Password'}
          </button>
        </form>

        <p className="text-center text-xs text-stone-500 mt-6">
          Remember password?{' '}
          <Link to="/login" className="font-bold text-emerald-600 hover:text-emerald-700">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword;
