import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { User, Mail, Phone, MapPin, Globe, CheckCircle } from 'lucide-react';

const Profile: React.FC = () => {
  const { user, updateUserContext } = useAuth();

  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [location, setLocation] = useState(user?.location || '');
  const [language, setLanguage] = useState(user?.preferredLanguage || 'en');
  const [occupation, setOccupation] = useState('');
  
  const [success, setSuccess] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    // Fetch profile details on load
    const fetchProfile = async () => {
      try {
        const res = await api.get('/api/user/profile-details');
        if (res.data) {
          setOccupation(res.data.occupation || '');
        }
      } catch (e) {
        // ignore
      }
    };
    fetchProfile();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(null);

    try {
      await api.put('/api/user/profile-update', {
        name,
        phone,
        location,
        preferredLanguage: language,
        occupation
      });
      
      updateUserContext({
        name,
        phone,
        location,
        preferredLanguage: language
      });
      setSuccess('Profile updated successfully!');
    } catch (err) {
      setSuccess('Failed to update profile details.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="w-full py-4 max-w-xl mx-auto space-y-6">
      {/* Title Header */}
      <div>
        <h2 className="font-serif font-bold text-3xl text-stone-900 tracking-tight">Account Profile</h2>
        <p className="text-stone-500 text-sm mt-1">Manage your regional constraints, selected language, and occupation details.</p>
      </div>

      {success && (
        <div className="flex items-center gap-2 p-3.5 rounded-xl bg-emerald-50 border border-emerald-100 text-xs font-semibold text-emerald-700">
          <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{success}</span>
        </div>
      )}

      {/* Profile Form */}
      <form onSubmit={handleSubmit} className="glass-panel p-6 rounded-2xl border border-stone-200/50 space-y-4 bg-white/40 text-xs font-semibold">
        {/* Name */}
        <div>
          <label className="text-[9px] font-bold text-stone-400 uppercase tracking-wider block mb-1">Full Name</label>
          <div className="relative">
            <User className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-white border border-stone-200/85 rounded-xl py-2.5 pl-10 pr-4 text-xs font-semibold outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        {/* Email read only */}
        <div>
          <label className="text-[9px] font-bold text-stone-400 uppercase tracking-wider block mb-1">Email Address (Primary Login)</label>
          <div className="relative">
            <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
            <input
              type="email"
              disabled
              value={user?.email}
              className="w-full bg-stone-100 border border-stone-200/60 rounded-xl py-2.5 pl-10 pr-4 text-xs font-semibold text-stone-500 outline-none cursor-not-allowed"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* Phone */}
          <div>
            <label className="text-[9px] font-bold text-stone-400 uppercase tracking-wider block mb-1">Phone Number</label>
            <div className="relative">
              <Phone className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-white border border-stone-200/85 rounded-xl py-2.5 pl-10 pr-4 text-xs font-semibold outline-none"
              />
            </div>
          </div>

          {/* Location */}
          <div>
            <label className="text-[9px] font-bold text-stone-400 uppercase tracking-wider block mb-1">Village / Town</label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-white border border-stone-200/85 rounded-xl py-2.5 pl-10 pr-4 text-xs font-semibold outline-none"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* Preferred Language */}
          <div>
            <label className="text-[9px] font-bold text-stone-400 uppercase tracking-wider block mb-1">Primary Language</label>
            <div className="relative">
              <Globe className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
              <select
                disabled
                value="en"
                className="w-full bg-stone-100 border border-stone-200/60 rounded-xl py-2.5 pl-10 pr-3 text-xs font-semibold text-stone-500 outline-none cursor-not-allowed"
              >
                <option value="en">English</option>
              </select>
            </div>
          </div>

          {/* Occupation details */}
          <div>
            <label className="text-[9px] font-bold text-stone-400 uppercase tracking-wider block mb-1">Occupation Detail</label>
            <input
              type="text"
              value={occupation}
              onChange={(e) => setOccupation(e.target.value)}
              placeholder="e.g. Tomato farmer"
              className="w-full bg-white border border-stone-200/85 rounded-xl py-2.5 px-3 text-xs font-semibold outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-stone-200 text-white font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all duration-200 shadow-sm mt-4"
        >
          {saving ? 'Saving...' : 'Save Configuration'}
        </button>
      </form>
    </div>
  );
};

export default Profile;
