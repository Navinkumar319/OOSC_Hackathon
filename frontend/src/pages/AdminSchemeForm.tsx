import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { Save, ArrowLeft, CheckCircle2, ShieldCheck, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AdminSchemeForm: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const navigate = useNavigate();
  const isEditMode = !!id;

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('FARMER');
  const [state, setState] = useState('All');
  const [eligibility, setEligibility] = useState('');
  const [documents, setDocuments] = useState('');
  const [benefits, setBenefits] = useState('');
  const [officialUrl, setOfficialUrl] = useState('');
  const [verificationRequired, setVerificationRequired] = useState(false);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isEditMode) {
      const fetchSchemeDetails = async () => {
        try {
          const res = await api.get('/api/admin/schemes');
          const scheme = res.data.find((s: any) => s.id === parseInt(id));
          if (scheme) {
            setName(scheme.name || '');
            setDescription(scheme.description || '');
            setCategory(scheme.category || 'FARMER');
            setState(scheme.state || 'All');
            setEligibility(scheme.eligibility || '');
            setDocuments(scheme.documents || '');
            setBenefits(scheme.benefits || '');
            setOfficialUrl(scheme.officialUrl || '');
            setVerificationRequired(scheme.verificationRequired || false);
          }
        } catch (err) {
          setError('Failed to load scheme details.');
        }
      };
      fetchSchemeDetails();
    }
  }, [id, isEditMode]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const payload = {
      name,
      description,
      category,
      state,
      eligibility,
      documents,
      benefits,
      officialUrl,
      verificationRequired,
      status: 'ACTIVE'
    };

    try {
      if (isEditMode) {
        await api.put(`/api/admin/schemes/${id}`, payload);
      } else {
        await api.post('/api/admin/schemes', payload);
      }
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        navigate('/admin/schemes');
      }, 1500);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to save government scheme. Try changing the scheme name.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in duration-300 relative">
      {/* Back button */}
      <div>
        <Link 
          to="/admin/schemes" 
          className="flex items-center gap-1.5 text-stone-500 hover:text-stone-300 text-xs font-bold uppercase tracking-wider transition-colors duration-150"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Schemes List
        </Link>
      </div>

      {/* Header */}
      <div>
        <h2 className="font-serif font-bold text-3xl text-white tracking-tight">
          {isEditMode ? 'Edit Scheme Profile' : 'Register Government Scheme'}
        </h2>
        <p className="text-stone-400 text-sm mt-1">
          {isEditMode ? 'Modify validation parameters and eligibility benchmarks.' : 'Enter official verification details for matching criteria.'}
        </p>
      </div>

      {error && (
        <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-red-950/30 border border-red-500/20 text-xs text-red-400">
          <AlertTriangle className="w-4.5 h-4.5 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* Form Card */}
      <form onSubmit={handleSubmit} className="bg-stone-900 border border-stone-850 p-6 md:p-8 rounded-3xl space-y-6 text-xs text-stone-300">
        
        {/* Name */}
        <div>
          <label className="text-[9px] font-bold text-stone-400 uppercase tracking-widest block mb-1.5">Scheme Name</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)"
            className="w-full bg-stone-950 border border-stone-800 rounded-xl py-3 px-4 text-xs text-white outline-none focus:border-stone-700"
          />
        </div>

        {/* Description */}
        <div>
          <label className="text-[9px] font-bold text-stone-400 uppercase tracking-widest block mb-1.5">Description</label>
          <textarea
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Provide a comprehensive summary of the scheme's goals, schedules, and targets..."
            className="w-full h-24 bg-stone-950 border border-stone-800 rounded-xl p-3 text-xs text-white outline-none focus:border-stone-700 leading-relaxed"
          />
        </div>

        {/* Category & State */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-[9px] font-bold text-stone-400 uppercase tracking-widest block mb-1.5">Beneficiary Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-stone-950 border border-stone-800 rounded-xl py-3 px-4 text-xs text-stone-300 outline-none cursor-pointer focus:border-stone-700"
            >
              <option value="FARMER">Farmers</option>
              <option value="FISHERMAN">Fishermen</option>
              <option value="ARTISAN">Artisans</option>
              <option value="STREET_VENDOR">Street Vendors</option>
              <option value="RURAL_STUDENT">Rural Students</option>
              <option value="PERSON_WITH_DISABILITY">Persons with Disabilities</option>
              <option value="CITIZEN">Citizens</option>
              <option value="CLIMATE_AFFECTED">Climate-Affected</option>
              <option value="ALL">All Communities</option>
            </select>
          </div>
          <div>
            <label className="text-[9px] font-bold text-stone-400 uppercase tracking-widest block mb-1.5">Applicable State</label>
            <input
              type="text"
              required
              value={state}
              onChange={(e) => setState(e.target.value)}
              placeholder="e.g. All, Tamil Nadu, Kerala"
              className="w-full bg-stone-950 border border-stone-800 rounded-xl py-3 px-4 text-xs text-white outline-none focus:border-stone-700"
            />
          </div>
        </div>

        {/* Eligibility Criteria */}
        <div>
          <label className="text-[9px] font-bold text-stone-400 uppercase tracking-widest block mb-1.5">Eligibility Benchmarks</label>
          <input
            type="text"
            required
            value={eligibility}
            onChange={(e) => setEligibility(e.target.value)}
            placeholder="e.g. Small & marginal landholders owning cultivable land under 2 hectares."
            className="w-full bg-stone-950 border border-stone-800 rounded-xl py-3 px-4 text-xs text-white outline-none focus:border-stone-700"
          />
        </div>

        {/* Benefits */}
        <div>
          <label className="text-[9px] font-bold text-stone-400 uppercase tracking-widest block mb-1.5">Benefits Description</label>
          <input
            type="text"
            required
            value={benefits}
            onChange={(e) => setBenefits(e.target.value)}
            placeholder="e.g. Direct cash transfer of ₹6,000 per year in three equal installments."
            className="w-full bg-stone-950 border border-stone-800 rounded-xl py-3 px-4 text-xs text-white outline-none focus:border-stone-700"
          />
        </div>

        {/* Documents */}
        <div>
          <label className="text-[9px] font-bold text-stone-400 uppercase tracking-widest block mb-1.5">Documents Checklist (comma-separated)</label>
          <input
            type="text"
            required
            value={documents}
            onChange={(e) => setDocuments(e.target.value)}
            placeholder="Aadhaar Card, Land Deed, Bank Account details"
            className="w-full bg-stone-950 border border-stone-800 rounded-xl py-3 px-4 text-xs text-white outline-none focus:border-stone-700"
          />
        </div>

        {/* Official URL */}
        <div>
          <label className="text-[9px] font-bold text-stone-400 uppercase tracking-widest block mb-1.5">Official Source URL</label>
          <input
            type="url"
            required
            value={officialUrl}
            onChange={(e) => setOfficialUrl(e.target.value)}
            placeholder="https://pmkisan.gov.in"
            className="w-full bg-stone-950 border border-stone-800 rounded-xl py-3 px-4 text-xs text-white outline-none focus:border-stone-700"
          />
        </div>

        {/* Verification Checkbox */}
        <div className="flex items-start gap-3 p-4 bg-stone-950 border border-stone-850 rounded-2xl">
          <input
            type="checkbox"
            id="verification"
            checked={verificationRequired}
            onChange={(e) => setVerificationRequired(e.target.checked)}
            className="mt-1 w-4 h-4 text-emerald-600 bg-stone-900 border-stone-800 rounded outline-none focus:ring-transparent accent-emerald-500 shrink-0"
          />
          <div className="space-y-1">
            <label htmlFor="verification" className="text-xs font-bold text-white cursor-pointer select-none">
              Mark as "Verification Required"
            </label>
            <p className="text-[10px] text-stone-500 leading-relaxed select-none">
              Check this option if user eligibility parameters require official verification by state administrative offices before generating full decision recommendations.
            </p>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 disabled:bg-stone-800 text-white font-bold py-4 rounded-xl text-xs uppercase tracking-wider transition-colors duration-150"
        >
          {loading ? (
            <div className="w-4.5 h-4.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <>
              <Save className="w-4 h-4" />
              Save Government Scheme
            </>
          )}
        </button>
      </form>

      {/* Success Modal Overlay */}
      <AnimatePresence>
        {success && (
          <div className="fixed inset-0 bg-stone-950/85 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-stone-900 border border-stone-800 p-8 rounded-3xl max-w-sm text-center shadow-2xl space-y-4"
            >
              <div className="w-16 h-16 bg-emerald-500/10 text-emerald-400 rounded-2xl flex items-center justify-center mx-auto text-3xl font-bold border border-emerald-500/20">
                <CheckCircle2 className="w-8 h-8 shrink-0 animate-bounce" />
              </div>
              <h2 className="font-serif font-bold text-xl text-white">Scheme Saved Successfully</h2>
              <p className="text-stone-400 text-xs">
                {isEditMode ? 'The government scheme profile has been updated.' : 'A new official scheme matching baseline has been added.'}
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminSchemeForm;
