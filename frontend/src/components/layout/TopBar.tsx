import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { Link } from 'react-router-dom';

const TopBar: React.FC = () => {
  const { user, networkStatus } = useAuth();
  const { language, setLanguage, t } = useLanguage();

  return (
    <header className="h-16 border-b border-stone-200/60 bg-white/70 backdrop-blur-md fixed top-0 right-0 left-0 md:left-64 z-20 px-4 md:px-6 flex items-center justify-between">
      {/* Brand shown ONLY on mobile */}
      <div className="flex items-center gap-2 md:hidden">
        <Link to="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
          <img src="/logo.png" alt="NOVA Logo" className="w-7 h-7 object-contain" />
          <span className="font-serif font-bold text-lg tracking-tight text-stone-900">NOVA</span>
        </Link>
      </div>

      {/* Network Connectivity Indicator */}
      <div className="flex items-center gap-2">
        {networkStatus === 'ONLINE' ? (
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-100/50 text-[11px] font-semibold text-emerald-700">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="hidden sm:inline">{t('common.online')}</span>
          </div>
        ) : (
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-100/50 text-[11px] font-semibold text-amber-700">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping"></span>
            <span>{t('common.offline')}</span>
          </div>
        )}
      </div>

      {/* Right Controls: Language & Action */}
      <div className="flex items-center gap-3">
      </div>
    </header>
  );
};

export default TopBar;
