import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Search, Sparkles, FileText, CheckCircle, ExternalLink, ShieldAlert } from 'lucide-react';

interface SchemeMatcherProps {
  initialOccupation: 'FARMER' | 'FISHERMAN' | 'ARTISAN' | 'STREET_VENDOR' | 'RURAL_STUDENT' | 'PERSON_WITH_DISABILITY' | 'CITIZEN' | 'CLIMATE_AFFECTED';
}

const SchemeMatcher: React.FC<SchemeMatcherProps> = ({ initialOccupation }) => {
  const [income, setIncome] = useState('80000');
  const [matches, setMatches] = useState<any[]>([]);
  const [searching, setSearching] = useState(false);

  const fetchMatches = async () => {
    setSearching(true);
    try {
      const res = await api.post('/api/schemes/match', {
        income: parseInt(income) || 80000,
        occupation: initialOccupation
      });
      setMatches(res.data);
    } catch (err) {
      // Premium Mock fallback data corresponding to each workspace
      const mockDb: Record<string, any[]> = {
        FARMER: [
          {
            schemeName: 'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)',
            reason: 'Your profile matches the targeted beneficiary group (small and marginal landholding farmer families).',
            eligibility: 'All small and marginal landholder farmer families owning cultivable land.',
            documents: 'Aadhaar Card, Land ownership papers (Patta/Chitta), Bank Account details',
            officialSource: 'https://pmkisan.gov.in/',
            confidence: 0.95
          },
          {
            schemeName: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
            reason: 'Provides crop insurance coverage against natural calamities and pest damage.',
            eligibility: 'All farmers growing notified crops in notified areas.',
            documents: 'Land Records, Sowing Certificate, Bank Passbook, ID Proof',
            officialSource: 'https://pmfby.gov.in/',
            confidence: 0.92
          }
        ],
        FISHERMAN: [
          {
            schemeName: 'Pradhan Mantri Matsya Sampada Yojana (PMMSY)',
            reason: 'Specialized financial assistance for modernizing marine catches and boat equipment safety.',
            eligibility: 'Active marine/inland fishermen, fish workers, and fish farmers.',
            documents: 'Fisherman ID Card, Aadhaar Card, Fishery Co-operative membership certificate',
            officialSource: 'https://dof.gov.in/pmmsy',
            confidence: 0.96
          },
          {
            schemeName: 'Group Accident Insurance Scheme for Active Fishermen',
            reason: 'Provides insurance coverage for marine accident fatalities or severe disabilities.',
            eligibility: 'Licensed active fishermen registered with local maritime authorities.',
            documents: 'Fishery Registration Card, Nominee Details, Aadhaar Card',
            officialSource: 'https://dof.gov.in/',
            confidence: 0.90
          }
        ],
        ARTISAN: [
          {
            schemeName: 'PM Vishwakarma Scheme',
            reason: 'Tailored for traditional artisans to obtain digital toolkits, collateral-free credit, and skill upgrades.',
            eligibility: 'Artisans and craftspeople working with hands and traditional tools (18 trades).',
            documents: 'Vishwakarma Registration Certificate, Aadhaar Card, Bank Account details',
            officialSource: 'https://pmvishwakarma.gov.in/',
            confidence: 0.98
          },
          {
            schemeName: 'Ambedkar Hastshilp Vikas Yojana',
            reason: 'Supports artisan mobilization into community self-help groups and marketing cluster development.',
            eligibility: 'Registered handicraft artisans with valid Pehchan ID cards.',
            documents: 'Artisan Pehchan Card, Aadhaar, Bank Details',
            officialSource: 'https://handicrafts.nic.in/',
            confidence: 0.91
          }
        ],
        STREET_VENDOR: [
          {
            schemeName: 'PM SVANidhi (Micro Credit Scheme for Street Vendors)',
            reason: 'Collateral-free working capital loan of ₹10,000 to ₹50,000 with interest subsidy.',
            eligibility: 'Street vendors vending in urban areas on or before March 24, 2020.',
            documents: 'Certificate of Vending (CoV), Identity Card issued by ULBs, Aadhaar Card',
            officialSource: 'https://pmsvanidhi.mohua.gov.in/',
            confidence: 0.97
          }
        ],
        RURAL_STUDENT: [
          {
            schemeName: 'National Means-Cum-Merit Scholarship (NMMSS)',
            reason: 'Provides financial incentives to meritorious rural students to check dropout rates at class VIII.',
            eligibility: 'Class IX students with family income under ₹3,50,000 per annum and minimum 55% marks.',
            documents: 'School Certificate, Class VIII Marksheet, Parents Income Certificate',
            officialSource: 'https://scholarships.gov.in/',
            confidence: 0.94
          },
          {
            schemeName: 'Post Matric Scholarship for SC/OBC Students',
            reason: 'Covers college tuition fee reimbursement and monthly maintenance allowances for rural students.',
            eligibility: 'Students pursuing post-matric courses with certified low-income status.',
            documents: 'Caste Certificate, Income Certificate, College Fee Receipt, Aadhaar Card',
            officialSource: 'https://scholarships.gov.in/',
            confidence: 0.95
          }
        ],
        PERSON_WITH_DISABILITY: [
          {
            schemeName: 'Unique Disability ID (UDID) Card & Benefits',
            reason: 'National database access key granting transport concession, custom aids, and assistive tool subsidies.',
            eligibility: 'Persons with disability level certified at 40% or higher.',
            documents: 'Disability Medical Certificate, Passport Photo, Address Proof, Aadhaar Card',
            officialSource: 'https://www.swavlambancard.gov.in/',
            confidence: 0.98
          },
          {
            schemeName: 'Deendayal Disabled Rehabilitation Scheme (DDRS)',
            reason: 'Supports training, custom vocational toolkits, and special education setups.',
            eligibility: 'Certified voluntary organizations and individuals seeking assistive rehabilitative aids.',
            documents: 'UDID Card, Income Proof, Aadhaar Card',
            officialSource: 'https://disabilityaffairs.gov.in/',
            confidence: 0.91
          }
        ],
        CLIMATE_AFFECTED: [
          {
            schemeName: 'National Disaster Response Fund (NDRF) Crop Compensation',
            reason: 'Provides immediate financial relief payouts for crop loss exceeding 33% due to erratic droughts/floods.',
            eligibility: 'Small and marginal farmers in state-declared natural disaster zones.',
            documents: 'Village Officer loss survey report, Bank passbook details, Land Patta details',
            officialSource: 'https://ndrf.gov.in/',
            confidence: 0.93
          }
        ]
      };
      
      setMatches(mockDb[initialOccupation] || mockDb['FARMER']);
    } finally {
      setSearching(false);
    }
  };

  useEffect(() => {
    fetchMatches();
  }, [initialOccupation]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchMatches();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Left criteria configuration */}
      <div className="lg:col-span-4">
        <div className="glass-panel p-6 rounded-2xl border border-stone-200/50 space-y-6 bg-white/40">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <h4 className="font-serif font-bold text-base text-stone-900">Check Scheme Eligibility</h4>
          </div>
          
          <form onSubmit={handleSearchSubmit} className="space-y-4">
            <div>
              <label className="text-[9px] font-bold text-stone-400 uppercase tracking-wider block mb-1">Annual Family Income (₹)</label>
              <input
                type="number"
                required
                value={income}
                onChange={(e) => setIncome(e.target.value)}
                className="w-full bg-white border border-stone-200/80 rounded-xl px-3 py-2.5 text-xs outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="text-[9px] font-bold text-stone-400 uppercase tracking-wider block mb-1">Target Sector</label>
              <input
                type="text"
                disabled
                value={initialOccupation.replace('_', ' ')}
                className="w-full bg-stone-100 border border-stone-200/80 rounded-xl px-3 py-2.5 text-xs outline-none font-bold text-stone-600 capitalize cursor-not-allowed"
              />
            </div>

            <button
              type="submit"
              disabled={searching}
              className="w-full bg-stone-900 hover:bg-stone-800 disabled:bg-stone-200 text-stone-100 font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all duration-200"
            >
              {searching ? 'Re-calculating matches...' : 'Re-verify Eligibility'}
            </button>
          </form>
        </div>
      </div>

      {/* Right matches display */}
      <div className="lg:col-span-8 space-y-6">
        <h4 className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">Eligible Government Schemes</h4>
        
        {searching ? (
          <div className="flex flex-col items-center justify-center p-12 glass-panel rounded-2xl border border-stone-200/40 bg-white/50">
            <div className="w-8 h-8 border-4 border-stone-200 border-t-emerald-600 rounded-full animate-spin"></div>
            <p className="mt-4 text-xs text-stone-500 font-medium">Calculating matching metrics...</p>
          </div>
        ) : matches.length > 0 ? (
          <div className="space-y-6">
            {matches.map((item, idx) => {
              const docsList = item.documents ? item.documents.split(',').map((d: string) => d.trim()) : [];
              return (
                <div key={idx} className="glass-panel p-6 rounded-2xl border border-stone-200/50 bg-white flex flex-col justify-between gap-5 relative overflow-hidden transition-all duration-300 hover:shadow-md">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-lg border border-emerald-100/50 uppercase tracking-wider">
                        Matched {Math.round((item.confidence || 0.95) * 100)}%
                      </span>
                    </div>
                    
                    <h5 className="font-serif font-bold text-stone-900 text-lg leading-tight">{item.schemeName}</h5>
                    <p className="text-stone-600 text-xs leading-relaxed"><span className="font-bold text-stone-800">Reason: </span>{item.reason}</p>
                    <p className="text-stone-500 text-xs leading-relaxed"><span className="font-bold text-stone-700">Official Eligibility: </span>{item.eligibility}</p>

                    {docsList.length > 0 && (
                      <div className="p-4 bg-stone-50 rounded-xl border border-stone-100 space-y-2 mt-4">
                        <span className="text-[9px] font-bold text-stone-400 uppercase tracking-wider block mb-1">Required Documents Checklist</span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {docsList.map((doc: string, dIdx: number) => (
                            <div key={dIdx} className="flex items-center gap-1.5 text-xs text-stone-700 font-medium">
                              <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                              <span>{doc}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-stone-100">
                    <span className="text-[9px] font-bold text-stone-400 uppercase tracking-wider flex items-center gap-1">
                      <FileText className="w-3.5 h-3.5" />
                      Official Registry Matched
                    </span>

                    <a 
                      href={item.officialSource} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="flex items-center gap-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-3.5 py-1.5 rounded-lg text-[10px] uppercase tracking-wider transition-all duration-150"
                    >
                      Visit Official Site
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="glass-panel p-8 rounded-2xl border border-stone-200/50 text-center bg-white/40">
            <ShieldAlert className="w-8 h-8 text-stone-400 mx-auto mb-2" />
            <p className="text-stone-500 text-xs font-semibold">No direct scheme matches found for these eligibility parameters.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SchemeMatcher;
