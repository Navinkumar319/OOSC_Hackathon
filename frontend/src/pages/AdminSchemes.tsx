import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { 
  PlusCircle, 
  Edit2, 
  Trash2, 
  CheckCircle, 
  XCircle, 
  ShieldCheck, 
  Globe, 
  Search,
  BookOpen,
  ExternalLink
} from 'lucide-react';

const AdminSchemes: React.FC = () => {
  const [schemes, setSchemes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const fetchSchemes = async () => {
    try {
      const res = await api.get('/api/admin/schemes');
      setSchemes(res.data);
    } catch (err) {
      // Fallback default seeds
      setSchemes([
        { id: 1, name: 'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)', description: 'Income support scheme providing ₹6,000 per year in three equal installments to all landholding farmer families across India.', category: 'FARMER', state: 'All', eligibility: 'All small and marginal landholder farmer families owning cultivable land.', documents: 'Aadhaar, Land ownership papers, Bank Account', benefits: '₹6,000 cash transfer', officialUrl: 'https://pmkisan.gov.in/', status: 'ACTIVE', verificationRequired: false },
        { id: 2, name: 'PMMSY (Pradhan Mantri Matsya Sampada Yojana)', description: 'Financial assistance for fishermen, including insurance cover, vessel upgrades, and support during the fishing ban period.', category: 'FISHERMAN', state: 'All', eligibility: 'Active marine/inland fishermen, fish workers, and members of cooperative societies.', documents: 'Fisherman ID, Aadhaar, Bank Passbook', benefits: 'Boat modernization and ban period support', officialUrl: 'https://pmmsy.dof.gov.in/', status: 'ACTIVE', verificationRequired: false }
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSchemes();
  }, []);

  const handleToggleStatus = async (scheme: any) => {
    const nextStatus = scheme.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
    try {
      await api.put(`/api/admin/schemes/${scheme.id}`, {
        ...scheme,
        status: nextStatus
      });
      setSchemes(prev => prev.map(s => s.id === scheme.id ? { ...s, status: nextStatus } : s));
    } catch (err) {
      alert('Failed to update scheme status.');
    }
  };

  const handleDeleteScheme = async (id: number) => {
    if (!confirm('Are you sure you want to permanently delete this scheme?')) return;
    try {
      await api.delete(`/api/admin/schemes/${id}`);
      setSchemes(prev => prev.filter(s => s.id !== id));
    } catch (err) {
      alert('Failed to delete scheme.');
    }
  };

  const filteredSchemes = schemes.filter(s => {
    const query = searchQuery.toLowerCase();
    return s.name?.toLowerCase().includes(query) || s.category?.toLowerCase().includes(query) || s.state?.toLowerCase().includes(query);
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="font-serif font-bold text-3xl text-white tracking-tight">Government Schemes</h2>
          <p className="text-stone-400 text-sm mt-1">Add, edit, delete, or verify official support schemes matched by NOVA AI.</p>
        </div>
        <button
          onClick={() => navigate('/admin/schemes/new')}
          className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs uppercase tracking-wider transition-colors duration-150"
        >
          <PlusCircle className="w-4.5 h-4.5" />
          Add New Scheme
        </button>
      </div>

      {/* Filter and search bar */}
      <div className="flex items-center bg-stone-900 border border-stone-850 p-4 rounded-2xl">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-stone-500 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search schemes by name, category, state..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-stone-950 border border-stone-800 rounded-xl py-2 pl-10 pr-4 text-xs text-white outline-none focus:border-stone-700"
          />
        </div>
      </div>

      {/* Schemes Grid */}
      <div className="grid grid-cols-1 gap-6">
        {loading ? (
          <div className="p-12 flex justify-center bg-stone-900 border border-stone-850 rounded-3xl">
            <div className="w-8 h-8 border-4 border-stone-800 border-t-emerald-500 rounded-full animate-spin"></div>
          </div>
        ) : filteredSchemes.length === 0 ? (
          <div className="p-12 text-center text-stone-500 text-xs bg-stone-900 border border-stone-850 rounded-3xl">
            No government schemes registered in database yet.
          </div>
        ) : (
          filteredSchemes.map((scheme) => (
            <div 
              key={scheme.id} 
              className="bg-stone-900 border border-stone-850 p-6 rounded-3xl flex flex-col md:flex-row justify-between gap-6 hover:border-stone-800 transition-colors duration-150"
            >
              {/* Left Column: Details */}
              <div className="space-y-4 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-900/30 text-[9px] font-bold uppercase tracking-wider">
                    {scheme.category}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-stone-950 text-stone-400 border border-stone-800 text-[9px] font-bold uppercase tracking-wider">
                    State: {scheme.state}
                  </span>
                  {scheme.verificationRequired === false ? (
                    <span className="flex items-center gap-1 text-[9px] font-bold text-emerald-400 bg-emerald-950/20 border border-emerald-900/30 px-2 py-0.5 rounded-full uppercase tracking-wider">
                      <ShieldCheck className="w-3 h-3" />
                      Verified Source
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-[9px] font-bold text-amber-400 bg-amber-950/20 border border-amber-900/30 px-2 py-0.5 rounded-full uppercase tracking-wider animate-pulse">
                      Verification Required
                    </span>
                  )}
                  {scheme.status === 'INACTIVE' && (
                    <span className="px-2.5 py-0.5 rounded-full bg-red-950/40 text-red-400 border border-red-900/30 text-[9px] font-bold uppercase tracking-wider">
                      Inactive
                    </span>
                  )}
                </div>

                <div className="space-y-1">
                  <h3 className="font-serif font-bold text-lg text-white leading-tight">{scheme.name}</h3>
                  <p className="text-stone-400 text-xs leading-relaxed max-w-3xl">{scheme.description}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-[9px] font-bold text-stone-500 uppercase tracking-widest block mb-0.5">Eligibility</span>
                    <p className="text-stone-300 font-semibold">{scheme.eligibility}</p>
                  </div>
                  {scheme.benefits && (
                    <div>
                      <span className="text-[9px] font-bold text-stone-500 uppercase tracking-widest block mb-0.5">Benefits</span>
                      <p className="text-stone-300 font-semibold">{scheme.benefits}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column: Actions */}
              <div className="flex md:flex-col justify-end items-end gap-3 shrink-0 pt-4 md:pt-0 border-t border-stone-850 md:border-none">
                {scheme.officialUrl && (
                  <a
                    href={scheme.officialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-stone-400 hover:text-white"
                  >
                    Official Portal
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                
                <div className="flex gap-2">
                  <button
                    onClick={() => navigate(`/admin/schemes/edit/${scheme.id}`)}
                    className="p-2 rounded-xl bg-stone-950 border border-stone-800 text-stone-400 hover:text-white transition-colors"
                    title="Edit Scheme Details"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleToggleStatus(scheme)}
                    className={`p-2 rounded-xl bg-stone-950 border border-stone-800 transition-colors ${scheme.status === 'ACTIVE' ? 'text-amber-500 hover:text-amber-400' : 'text-emerald-500 hover:text-emerald-400'}`}
                    title={scheme.status === 'ACTIVE' ? 'Deactivate scheme' : 'Activate scheme'}
                  >
                    {scheme.status === 'ACTIVE' ? <XCircle className="w-3.5 h-3.5" /> : <CheckCircle className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    onClick={() => handleDeleteScheme(scheme.id)}
                    className="p-2 rounded-xl bg-stone-950 border border-stone-800 text-red-500 hover:text-red-400 transition-colors"
                    title="Delete Scheme permanently"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AdminSchemes;
