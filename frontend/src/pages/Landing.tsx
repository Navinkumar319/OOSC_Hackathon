import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { ArrowRight, Sparkles, Activity, Globe, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const Landing: React.FC = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();


  const handleExplore = () => {
    navigate('/login');
  };

  // Node connection list for the animated network diagram
  const nodes = [
    { label: 'Farmer', x: '10%', y: '20%' },
    { label: 'Fisherman', x: '15%', y: '70%' },
    { label: 'Artisan', x: '45%', y: '80%' },
    { label: 'Vendor', x: '75%', y: '65%' },
    { label: 'Student', x: '80%', y: '15%' },
    { label: 'Citizen', x: '50%', y: '10%' }
  ];

  const workspaces = [
    { emoji: '🌾', title: 'Farmer Workspace', desc: 'Integrated leaf crop disease vision analyzer, live Agmarknet mandi market pricing graphs, and agricultural weather alerts.' },
    { emoji: '⚓', title: 'Fisherman Workspace', desc: 'Sea state swell warnings, wind velocity graphs, and coastal zone security guidelines for safe marine navigation.' },
    { emoji: '🎨', title: 'Artisan Workspace', desc: 'AI description writers for handcrafts catalog building, fair pricing calculator tools, and raw material drying advisories.' },
    { emoji: '🏪', title: 'Street Vendor Workspace', desc: 'Localized event triggers, micro-business demand forecasting models, and government PM SVANidhi scheme checklists.' },
    { emoji: '📚', title: 'Student Workspace', desc: 'Interactive math visualization tools, regional language translation helpers, and custom homework quizzes.' },
    { emoji: '♿', title: 'PWD Workspace', desc: 'Simplified text layouts, accessibility-focused state scheme matchers, and native client speech control utilities.' },
    { emoji: '🏛️', title: 'Citizen Portal', desc: 'Step-by-step document checklists for government offices, e-Seva eligibility wizard, and application templates.' },
    { emoji: '🌋', title: 'Climate Affected', desc: 'Localized weather risk alerts, household emergency checklist guides, and flash flood/heatwave evacuation routes.' }
  ];

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 overflow-x-hidden font-sans relative flex flex-col justify-between">
      {/* Top Header */}
      <header className="w-full h-20 px-6 md:px-12 flex items-center justify-between border-b border-stone-200/40 bg-stone-50/50 backdrop-blur-md relative z-20">
        <Link to="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
          <img src="/logo.png" alt="NOVA Logo" className="w-8 h-8 object-contain" />
          <span className="font-serif font-bold text-xl tracking-tight">NOVA</span>
        </Link>
        <div className="flex items-center gap-4">
          <Link to="/login" className="text-xs font-bold uppercase tracking-wider text-stone-600 hover:text-stone-900 px-2 py-2">
            Sign In
          </Link>
          <Link to="/register" className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs uppercase tracking-wider transition-all duration-200 shadow-sm shadow-emerald-700/10">
            Sign Up
          </Link>
        </div>
      </header>

      {/* Main Hero Section */}
      <div className="flex-1 w-full max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Side: Editorial Typography Copy */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100/50 text-[10px] font-bold text-emerald-700 uppercase tracking-wider w-max mb-6">
            <Sparkles className="w-3 h-3" />
            AI FOR PUBLIC GOOD
          </div>

          <h2 className="font-serif font-bold text-4xl sm:text-5xl lg:text-6xl text-stone-950 leading-[1.08] tracking-tight mb-6">
            {t('landing.title')}
          </h2>

          <p className="text-stone-600 text-sm sm:text-base leading-relaxed mb-8 max-w-xl">
            {t('landing.subtitle')}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <button
              onClick={handleExplore}
              className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-4 rounded-xl text-sm transition-all duration-200 shadow-md shadow-emerald-700/10"
            >
              {t('landing.explore')}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right Side: Animated Decision support Network mapping */}
        <div className="lg:col-span-6 relative h-[380px] sm:h-[450px] w-full bg-white/40 border border-stone-200/40 rounded-3xl overflow-hidden shadow-inner flex items-center justify-center">
          {/* Animated Blobs inside card */}
          <div className="absolute top-1/2 left-1/2 w-48 h-48 bg-emerald-500/10 rounded-full filter blur-3xl -translate-x-1/2 -translate-y-1/2" />
          
          <style>{`
            @keyframes dash {
              to {
                stroke-dashoffset: -24;
              }
            }
            .animate-dash-line {
              stroke-dasharray: 8, 8;
              animation: dash 3s linear infinite;
            }
          `}</style>

          {/* Central AI Node */}
          <div className="absolute w-24 h-24 rounded-full bg-stone-950 border-2 border-emerald-500/30 text-white flex flex-col items-center justify-center shadow-2xl relative z-10 p-2 overflow-hidden">
            <img src="/logo.png" alt="NOVA AI Logo" className="w-10 h-10 object-contain mb-1.5 animate-pulse" />
            <span className="text-[9px] font-bold tracking-wider uppercase text-emerald-400">NOVA AI</span>
          </div>

          {/* Connected Community Nodes */}
          {nodes.map((node, i) => (
            <motion.div
              key={i}
              style={{ left: node.x, top: node.y }}
              animate={{
                x: [0, Math.sin(i * 1.5) * 8, 0],
                y: [0, Math.cos(i * 1.5) * 8, 0],
              }}
              transition={{
                duration: 5 + i,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut"
              }}
              className="absolute flex flex-col items-center z-10"
            >
              {/* Node connecting lines mock */}
              <div className="w-6 h-6 rounded-lg bg-emerald-50 border border-emerald-100 text-emerald-700 flex items-center justify-center text-[10px] font-bold shadow-sm mb-1">
                {i + 1}
              </div>
              <span className="text-[9px] font-bold text-stone-500 tracking-wide uppercase bg-white/80 border border-stone-100/50 px-2 py-0.5 rounded-lg">{node.label}</span>
            </motion.div>
          ))}

          {/* Network Connection Lines SVG */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30 stroke-emerald-600 stroke-[1.5]">
            {/* Pulsing dashed lines connected to center (50% 50%) */}
            <line x1="50%" y1="50%" x2="10%" y2="20%" className="animate-dash-line" />
            <line x1="50%" y1="50%" x2="15%" y2="70%" className="animate-dash-line" />
            <line x1="50%" y1="50%" x2="45%" y2="80%" className="animate-dash-line" />
            <line x1="50%" y1="50%" x2="75%" y2="65%" className="animate-dash-line" />
            <line x1="50%" y1="50%" x2="80%" y2="15%" className="animate-dash-line" />
            <line x1="50%" y1="50%" x2="50%" y2="10%" className="animate-dash-line" />
          </svg>
        </div>
      </div>

      {/* Tailored Solutions Workspaces Detail Grid */}
      <section className="w-full py-16 border-t border-stone-200/30 bg-white/20 relative z-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest block mb-2">Workspace Modules</span>
            <h3 className="font-serif font-bold text-2xl sm:text-3xl text-stone-950">Tailored Intelligence for Every Profile</h3>
            <p className="text-stone-500 text-xs mt-1.5">Each user type gains access to dedicated AI tooling, specific databases, and live alert feeds.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {workspaces.map((ws, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -6, scale: 1.015 }}
                className="glass-panel p-6 rounded-2xl border border-stone-200/40 bg-white/60 space-y-3 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <div className="text-2xl">{ws.emoji}</div>
                <h5 className="font-bold text-sm text-stone-900 uppercase tracking-wider">{ws.title}</h5>
                <p className="text-[11px] text-stone-600 leading-relaxed">{ws.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pillars Section */}
      <section className="w-full border-t border-stone-200/40 bg-stone-100/40 py-16 relative z-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest block mb-2">Core Pillars</span>
            <h3 className="font-serif font-bold text-2xl sm:text-3xl text-stone-950">How NOVA Empowers Communities</h3>
            <p className="text-stone-500 text-xs mt-1.5">A structured, context-aware decision system designed for public impact.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Pillar 1 */}
            <div className="glass-panel p-6 rounded-2xl border border-stone-200/50 bg-white space-y-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700 flex items-center justify-center font-bold">🧠</div>
              <h4 className="font-serif font-bold text-base text-stone-900 leading-tight">Context-Aware AI</h4>
              <p className="text-stone-600 text-xs leading-relaxed">Dynamic prompt orchestration abstraction layers feeding OpenAI, Google Gemini, or our secure keyless local seeder fallback.</p>
            </div>

            {/* Pillar 2 */}
            <div className="glass-panel p-6 rounded-2xl border border-stone-200/50 bg-white space-y-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700 flex items-center justify-center font-bold">🌾</div>
              <h4 className="font-serif font-bold text-base text-stone-900 leading-tight">Targeted Workspaces</h4>
              <p className="text-stone-600 text-xs leading-relaxed">Integrated leaf vision analysis tools for farmers, safety metrics charts for fishermen, and e-commerce listings for artisans.</p>
            </div>

            {/* Pillar 3 */}
            <div className="glass-panel p-6 rounded-2xl border border-stone-200/50 bg-white space-y-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700 flex items-center justify-center font-bold">📊</div>
              <h4 className="font-serif font-bold text-base text-stone-900 leading-tight">Decision Structure</h4>
              <p className="text-stone-600 text-xs leading-relaxed">Converts raw inputs into a structured plan: Understood context → Dialect Signals → AI analysis → Core Recommendations → Actions.</p>
            </div>

            {/* Pillar 4 */}
            <div className="glass-panel p-6 rounded-2xl border border-stone-200/50 bg-white space-y-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700 flex items-center justify-center font-bold">📶</div>
              <h4 className="font-serif font-bold text-base text-stone-900 leading-tight">Offline Capability</h4>
              <p className="text-stone-650 text-xs leading-relaxed">Uses client-side service worker caching and connectivity tags to ensure vital advisories remain readable in low-network regions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Badges Footer */}
      <div className="w-full bg-white/50 border-t border-stone-200/40 py-8 relative z-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mx-auto sm:mx-0">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-stone-900">Decision-Support Platform</h4>
              <p className="text-[10px] text-stone-500 mt-0.5">Converting localized signals into clear community advice.</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mx-auto sm:mx-0">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-stone-900">Regional Language Context</h4>
              <p className="text-[10px] text-stone-500 mt-0.5">Fully optimized with translation keys for regional dialects.</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mx-auto sm:mx-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-stone-900">Verified Schemes Database</h4>
              <p className="text-[10px] text-stone-500 mt-0.5">Matches eligibility dynamically against official state registries.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;
