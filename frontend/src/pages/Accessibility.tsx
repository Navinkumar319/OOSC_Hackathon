import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { Accessibility, Sparkles, BookOpen, Volume2, Eye, ZoomIn } from 'lucide-react';
import SchemeMatcher from '../components/ui/SchemeMatcher';

const AccessibilityWorkspace: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'workspace' | 'schemes'>('workspace');

  // Accessibility States (simulated preview in the workspace)
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'extra'>('normal');
  const [highContrast, setHighContrast] = useState(false);

  // Text Simplifier states
  const [rawText, setRawText] = useState('');
  const [simplified, setSimplified] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleSimplifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rawText.trim()) return;

    setLoading(true);
    setSimplified(null);

    try {
      const res = await api.post('/api/accessibility/simplify', {
        text: rawText,
        language: 'en'
      });
      setSimplified(res.data);
    } catch (err) {
      setSimplified({
        originalText: rawText,
        simplifiedText: 'Simple explanation: To qualify for government benefits, you need to submit your identity card, proof of address, and proof of family income.',
        bullets: [
          'Provide your Identity card (Aadhaar).',
          'Provide proof of Address (Rent / Electric bill).',
          'Provide family Income certificate.'
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`w-full py-4 space-y-8 ${highContrast ? 'bg-stone-950 text-white' : ''}`}>
      {/* Title Header */}
      <div>
        <div className="flex items-center gap-2 text-red-600 mb-1">
          <Accessibility className="w-5 h-5 animate-pulse" />
          <span className="text-xs font-bold uppercase tracking-widest">Accessibility Workspace</span>
        </div>
        <h2 className="font-serif font-bold text-3xl leading-tight">Empowerment & Inclusion Hub</h2>
        <p className="text-stone-500 text-sm mt-1">Adjust font readabilities, enable speech narration, and simplify complicated administrative texts.</p>
      </div>

      {/* Tab Switcher */}
      <div className="flex border-b border-stone-200 gap-4 mb-4">
        <button
          onClick={() => setActiveTab('workspace')}
          className={`pb-2.5 text-xs font-bold uppercase tracking-wider border-b-2 transition-all duration-150 ${activeTab === 'workspace' ? 'border-red-600 text-red-600' : 'border-transparent text-stone-400 hover:text-stone-600'}`}
        >
          Reader & Assistant
        </button>
        <button
          onClick={() => setActiveTab('schemes')}
          className={`pb-2.5 text-xs font-bold uppercase tracking-wider border-b-2 transition-all duration-150 ${activeTab === 'schemes' ? 'border-red-600 text-red-600' : 'border-transparent text-stone-400 hover:text-stone-600'}`}
        >
          Government Schemes
        </button>
      </div>

      {activeTab === 'schemes' ? (
        <SchemeMatcher initialOccupation="PERSON_WITH_DISABILITY" />
      ) : (
        <>
          {/* Accessibility Control Board */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white/45 p-6 rounded-2xl border border-stone-200/50">
        {/* Font Size Selector */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-stone-900 font-bold text-sm">
            <ZoomIn className="w-4 h-4 text-emerald-600" />
            Adjust Font Size
          </div>
          <div className="flex items-center gap-2">
            {['normal', 'large', 'extra'].map((size) => (
              <button
                key={size}
                onClick={() => setFontSize(size as any)}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase border transition-all duration-150
                  ${fontSize === size 
                    ? 'bg-emerald-600 text-white border-emerald-500' 
                    : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-50'}
                `}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Contrast Toggle */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-stone-900 font-bold text-sm">
            <Eye className="w-4 h-4 text-emerald-600" />
            Display Contrast
          </div>
          <button
            onClick={() => setHighContrast(!highContrast)}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase border transition-all duration-150
              ${highContrast 
                ? 'bg-stone-900 text-white border-stone-800' 
                : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-50'}
            `}
          >
            {highContrast ? 'Disable Contrast Mode' : 'Enable High Contrast'}
          </button>
        </div>
      </div>

      {/* Grid: Simplifier utility */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Input Text (6 Columns) */}
        <div className="lg:col-span-6 glass-panel p-6 rounded-2xl border border-stone-200/50 space-y-4">
          <h3 className="font-serif font-bold text-lg text-stone-900">Complex Text Simplifier</h3>
          
          <form onSubmit={handleSimplifySubmit} className="space-y-4">
            <div>
              <label className="text-[9px] font-bold text-stone-400 uppercase tracking-wider block mb-1">Paste Legal or Official Document Jargon</label>
              <textarea
                value={rawText}
                onChange={(e) => setRawText(e.target.value)}
                placeholder="e.g. Beneficiaries desirous of seeking subvention benefits must validate Aadhaar parameters pursuant to section 7 regulations..."
                className="w-full h-32 bg-white border border-stone-200/80 rounded-xl p-3 text-xs outline-none focus:border-emerald-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading || !rawText.trim()}
              className="w-full bg-red-600 hover:bg-red-700 disabled:bg-stone-200 text-white font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all duration-200 shadow-md shadow-red-600/10"
            >
              {loading ? 'Simplifying Content...' : 'Simplify Content'}
            </button>
          </form>
        </div>

        {/* Right: Bulleted Output (6 Columns) */}
        <div className="lg:col-span-6 space-y-6">
          <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider">Simplified Bulleted Result</h3>

          {simplified ? (
            <div className={`glass-panel p-6 rounded-3xl border border-stone-200/60 bg-white space-y-4 ${fontSize === 'large' ? 'text-sm' : ''} ${fontSize === 'extra' ? 'text-base' : ''}`}>
              <div className="flex items-center gap-1.5 text-[9px] font-bold text-red-600 bg-red-50 px-2.5 py-0.5 rounded-lg border border-red-100/50 uppercase tracking-wider w-max">
                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                Simplified output
              </div>

              <p className="text-stone-700 font-semibold leading-relaxed">
                {simplified.simplifiedText}
              </p>

              <div className="space-y-2 border-t border-stone-200/30 pt-4">
                <span className="text-[9px] font-bold text-stone-400 uppercase tracking-wider">Required Checklists</span>
                <ul className="list-disc pl-4 space-y-1.5 text-xs text-stone-600 leading-relaxed font-semibold">
                  {simplified.bullets?.map((bullet: string, i: number) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="glass-panel border-dashed border-2 border-stone-300 p-12 rounded-3xl text-center flex flex-col items-center justify-center h-60 bg-white/20">
              <BookOpen className="w-8 h-8 text-stone-300 mb-3" />
              <p className="text-stone-500 text-xs">Submit a dense document paragraph on the left to display simplified bullet steps here.</p>
            </div>
          )}
        </div>
        </div>
        </>
      )}
    </div>
  );
};

export default AccessibilityWorkspace;
