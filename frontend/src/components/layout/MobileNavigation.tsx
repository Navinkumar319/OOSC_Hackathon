import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { 
  LayoutDashboard, 
  Bot, 
  Users, 
  User,
  Mic
} from 'lucide-react';

const MobileNavigation: React.FC = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const getWorkspacePath = (type: string | undefined) => {
    switch (type) {
      case 'FARMER': return '/farmer';
      case 'FISHERMAN': return '/fisherman';
      case 'ARTISAN': return '/artisan';
      case 'STREET_VENDOR': return '/vendor';
      case 'RURAL_STUDENT': return '/education';
      case 'PERSON_WITH_DISABILITY': return '/accessibility';
      case 'CITIZEN': return '/services';
      case 'CLIMATE_AFFECTED': return '/climate';
      default: return '/communities';
    }
  };

  const handleVoiceClick = () => {
    // Navigate directly to AI workspace with voice query trigger mode active
    navigate('/ai?voice=true');
  };

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-lg border-t border-stone-200/60 z-30 flex items-center justify-around px-2 pb-safe">
      {/* Dashboard */}
      <NavLink
        to="/dashboard"
        className={({ isActive }) => `
          flex flex-col items-center justify-center w-12 h-12 rounded-xl transition-all duration-200
          ${isActive ? 'text-emerald-600' : 'text-stone-500'}
        `}
      >
        <LayoutDashboard className="w-5 h-5" />
        <span className="text-[9px] font-semibold mt-0.5">
          Home
        </span>
      </NavLink>

      {/* AI Assistant */}
      <NavLink
        to="/ai"
        className={({ isActive }) => `
          flex flex-col items-center justify-center w-12 h-12 rounded-xl transition-all duration-200
          ${isActive ? 'text-emerald-600' : 'text-stone-500'}
        `}
      >
        <Bot className="w-5 h-5" />
        <span className="text-[9px] font-semibold mt-0.5">NOVA</span>
      </NavLink>

      {/* Central Floating Voice Button */}
      <div className="relative -top-4">
        <button
          onClick={handleVoiceClick}
          className="flex items-center justify-center w-12 h-12 rounded-full bg-emerald-600 text-white shadow-lg shadow-emerald-600/30 border border-emerald-500 hover:scale-105 active:scale-95 transition-all duration-150"
          aria-label="Activate voice search"
        >
          <Mic className="w-5 h-5 animate-pulse" />
        </button>
      </div>

      {/* Communities */}
      <NavLink
        to={getWorkspacePath(user?.communityType)}
        className={({ isActive }) => `
          flex flex-col items-center justify-center w-12 h-12 rounded-xl transition-all duration-200
          ${isActive ? 'text-emerald-600' : 'text-stone-500'}
        `}
      >
        <Users className="w-5 h-5" />
        <span className="text-[9px] font-semibold mt-0.5">
          Workspace
        </span>
      </NavLink>

      {/* Profile */}
      <NavLink
        to="/profile"
        className={({ isActive }) => `
          flex flex-col items-center justify-center w-12 h-12 rounded-xl transition-all duration-200
          ${isActive ? 'text-emerald-600' : 'text-stone-500'}
        `}
      >
        <User className="w-5 h-5" />
        <span className="text-[9px] font-semibold mt-0.5">
          Profile
        </span>
      </NavLink>
    </nav>
  );
};

export default MobileNavigation;
