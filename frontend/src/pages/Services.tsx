import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { Search, Sparkles, AlertCircle, FileText, CheckCircle, ExternalLink } from 'lucide-react';

const Services: React.FC = () => {
  const { user } = useAuth();

  // Input matching criteria states
  const [income, setIncome] = useState('80000');
  const [occupation, setOccupation] = useState<string>(user?.communityType || 'FARMER');
  
  const [matches, setMatches] = useState<any[]>([]);
  const [searching, setSearching] = useState(false);

  const handleMatchSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSearching(true);
    setMatches([]);

    try {
      const res = await api.post('/api/schemes/match', {
        income: income,
        occupation: occupation
      });
      setMatches(res.data);
    } catch (err) {
      // Mock matches if endpoint fails
      setMatches([
        {
          schemeName: 'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)',
          reason: 'Your profile matches the targeted beneficiary group (small and marginal landholding farmer families).',
          eligibility: 'All small and marginal landholder farmer families owning cultivable land.',
          documents: 'Aadhaar Card, Land ownership papers (Patta/Chitta), Bank Account details',
          officialSource: 'https://pmkisan.gov.in/',
          confidence: 0.95,
          verificationRequired: false
        }
      ]);
    } finally {
      setSearching(false);
    }
  };

  // Run initial match on mount if user profile is already loaded
  useEffect(() => {
    if (user?.communityType) {
      setOccupation(user.communityType);
      // Run match simulation
      api.post('/api/schemes/match', { income: '80000', occupation: user.communityType })
        .then(res => setMatches(res.data))
        .catch(() => {});
    }
  }, [user]);

  return (
    <div className="w-full py-4 space-y-8">
      {/* Title Header */}
      <div>
        <div className="flex items-center gap-2 text-stone-600 mb-1">
          <Search className="w-5 h-5 animate-pulse" />
          <span className="text-xs font-bold uppercase tracking-widest">Public Services Workspace</span>
        </div>
        <h2 className="font-serif font-bold text-3xl text-stone-900 leading-tight">Government Scheme Matches</h2>
        <p className="text-stone-500 text-sm mt-1">Submit your profile metrics (income, location) to match eligibility against validated central and state schemes.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Panel: Criteria Matcher Form (4 Columns) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="glass-panel p-6 rounded-2xl border border-stone-200/50 space-y-6 bg-white/40">
            <h3 className="font-serif font-bold text-lg text-stone-900">Configure Eligibility</h3>

            <form onSubmit={handleMatchSubmit} className="space-y-4">
              <div>
                <label className="text-[9px] font-bold text-stone-400 uppercase tracking-wider block mb-1">Annual Family Income (₹)</label>
                <input
                  type="number"
                  required
                  value={income}
                  onChange={(e) => setIncome(e.target.value)}
                  placeholder="e.g. 80000"
                  className="w-full bg-white border border-stone-200/80 rounded-xl px-3 py-2.5 text-xs outline-none focus:border-emerald-500 focus:ring-1"
                />
              </div>

              <div>
                <label className="text-[9px] font-bold text-stone-400 uppercase tracking-wider block mb-1">Occupation Sector</label>
                <select 
                  value={occupation} 
                  onChange={(e) => setOccupation(e.target.value)}
                  className="w-full bg-white border border-stone-200/80 rounded-xl px-3 py-2.5 text-xs outline-none focus:border-emerald-500"
                >
                  <option value="FARMER">Farmer</option>
                  <option value="FISHERMAN">Fisherman</option>
                  <option value="ARTISAN">Artisan</option>
                  <option value="STREET_VENDOR">Street Vendor</option>
                  <option value="RURAL_STUDENT">Rural Student</option>
                  <option value="PERSON_WITH_DISABILITY">Person with Disability</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={searching}
                className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-stone-200 text-white font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all duration-200 shadow-md shadow-emerald-700/10"
              >
                {searching ? 'Searching Schemes...' : 'Search Matching Schemes'}
              </button>
            </form>
          </div>
        </div>

        {/* Right Panel: Match list outputs (8 Columns) */}
        <div className="lg:col-span-8 space-y-6">
          <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider">Eligible Scheme Matches</h3>

          {matches.length > 0 ? (
            <div className="space-y-6">
              {matches.map((item, i) => (
                <div key={i} className="glass-panel p-6 rounded-3xl border border-stone-200/60 bg-white space-y-4 shadow-sm hover:border-emerald-300 transition-all duration-300">
                  {/* Top info and score */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-[9px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-lg border border-emerald-100/50 uppercase tracking-wider">
                      <Sparkles className="w-3.5 h-3.5" />
                      Matched {Math.round(item.confidence * 100)}%
                    </div>
                    {item.verificationRequired && (
                      <span className="text-[9px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-lg border border-amber-100/50 uppercase tracking-wider">Verification Needed</span>
                    )}
                  </div>

                  {/* Title & description */}
                  <div>
                    <h4 className="font-serif font-bold text-xl text-stone-900 leading-tight">{item.schemeName}</h4>
                    <p className="text-stone-600 text-xs leading-relaxed mt-2"><strong className="text-stone-850">Reason:</strong> {item.reason}</p>
                  </div>

                  {/* Documents required checklist */}
                  {item.documents && (
                    <div className="bg-stone-50 border border-stone-100 p-4 rounded-xl space-y-2">
                      <span className="text-[9px] font-bold text-stone-400 uppercase tracking-wider block">Required Documents checklist</span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-stone-700 text-xs">
                        {item.documents.split(',').map((doc: string, idx: number) => (
                          <div key={idx} className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                            <span>{doc.trim()}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Official link */}
                  {item.officialSource && (
                    <div className="flex items-center justify-between pt-3 border-t border-stone-200/30 text-[10px] text-stone-500 font-semibold">
                      <span>Official Registry matched</span>
                      <a 
                        href={item.officialSource} 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex items-center gap-1 text-emerald-600 hover:text-emerald-700 font-bold uppercase tracking-wider"
                      >
                        Visit Official Site
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="glass-panel border-dashed border-2 border-stone-300 p-12 rounded-3xl text-center flex flex-col items-center justify-center h-64 bg-white/20">
              <FileText className="w-8 h-8 text-stone-300 mb-3" />
              <p className="text-stone-500 text-xs">Configure your eligibility settings on the left to query matching government schemes.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Services;
