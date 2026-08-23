import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserPlus, User, Mail, Lock, Phone, MapPin, AlertCircle, ArrowLeft } from 'lucide-react';

const Register: React.FC = () => {
  const { signup } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [communityType, setCommunityType] = useState('FARMER');
  
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await signup({
        name,
        email,
        password,
        phone,
        location,
        communityType,
        preferredLanguage: 'en'
      });
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed. Please review input.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 flex items-center justify-center p-4 relative overflow-hidden font-sans">
      <div className="absolute -top-12 -left-12 w-64 h-64 organic-blob opacity-60" />
      <div className="absolute -bottom-12 -right-12 w-80 h-80 organic-blob opacity-60" />

      <div className="w-full max-w-lg glass-panel p-8 rounded-3xl border border-stone-200/60 shadow-xl relative z-10">
        {/* Back Link */}
        <div className="mb-4">
          <Link to="/" className="inline-flex items-center gap-1.5 text-[10px] font-bold text-stone-400 hover:text-stone-600 uppercase tracking-widest transition-colors duration-150">
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Homepage
          </Link>
        </div>

        <div className="flex flex-col items-center mb-6 text-center">
          <h2 className="font-serif font-bold text-2xl text-stone-900 tracking-tight">Create NOVA Profile</h2>
          <p className="text-xs text-stone-500 font-medium mt-1">Get custom, context-aware AI decision support.</p>
        </div>

        {error && (
          <div className="flex items-start gap-2.5 p-3.5 mb-5 rounded-2xl bg-red-50 border border-red-100 text-xs text-red-700">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Name */}
            <div>
              <label className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block mb-1">Full Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Selvam Murugesan"
                  className="w-full bg-white/70 border border-stone-200/80 rounded-xl py-2.5 pl-10 pr-4 text-xs outline-none focus:border-emerald-500 transition-all duration-200"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block mb-1">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="farmer@example.com"
                  className="w-full bg-white/70 border border-stone-200/80 rounded-xl py-2.5 pl-10 pr-4 text-xs outline-none focus:border-emerald-500 transition-all duration-200"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Password */}
            <div>
              <label className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block mb-1">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-white/70 border border-stone-200/80 rounded-xl py-2.5 pl-10 pr-4 text-xs outline-none focus:border-emerald-500 transition-all duration-200"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block mb-1">Phone Number</label>
              <div className="relative">
                <Phone className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="9876543210"
                  className="w-full bg-white/70 border border-stone-200/80 rounded-xl py-2.5 pl-10 pr-4 text-xs outline-none focus:border-emerald-500 transition-all duration-200"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Location */}
            <div>
              <label className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block mb-1">Location / Village</label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Madurai, Tamil Nadu"
                  className="w-full bg-white/70 border border-stone-200/80 rounded-xl py-2.5 pl-10 pr-4 text-xs outline-none focus:border-emerald-500 transition-all duration-200"
                />
              </div>
            </div>

            {/* Community Type */}
            <div>
              <label className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block mb-1">Community Sector</label>
              <select
                value={communityType}
                onChange={(e) => setCommunityType(e.target.value)}
                className="w-full bg-white/70 border border-stone-200/80 rounded-xl py-2.5 px-3 text-xs outline-none focus:border-emerald-500 transition-all duration-200"
              >
                <option value="FARMER">Farmer</option>
                <option value="FISHERMAN">Fisherman</option>
                <option value="ARTISAN">Artisan</option>
                <option value="STREET_VENDOR">Street Vendor</option>
                <option value="RURAL_STUDENT">Rural Student</option>
                <option value="PERSON_WITH_DISABILITY">Person with Disability</option>
                <option value="CLIMATE_AFFECTED">Climate-Vulnerable Area</option>
                <option value="CITIZEN">General Citizen</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 disabled:bg-stone-200 text-white font-bold py-3 rounded-xl text-xs transition-all duration-200 shadow-md shadow-emerald-700/10 mt-6"
          >
            {loading ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                <UserPlus className="w-4 h-4" />
                Create Account
              </>
            )}
          </button>
        </form>

        <p className="text-center text-xs text-stone-500 mt-6">
          Already registered?{' '}
          <Link to="/login" className="font-bold text-emerald-600 hover:text-emerald-700">
            Sign in instead
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
