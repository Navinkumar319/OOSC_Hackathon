import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { 
  LayoutDashboard, 
  Bot, 
  Users, 
  Award, 
  User, 
  ShieldAlert, 
  LogOut,
  Sparkles,
  CloudSun
} from 'lucide-react';

const Sidebar: React.FC = () => {
  const { user, logout } = useAuth();
  const { t } = useLanguage();

  const getWorkspaceLink = (type: string | undefined) => {
    switch (type) {
      case 'FARMER': return { to: '/farmer', label: 'Farmer Workspace', icon: Sparkles };
      case 'FISHERMAN': return { to: '/fisherman', label: 'Fisherman Workspace', icon: Sparkles };
      case 'ARTISAN': return { to: '/artisan', label: 'Artisan Workspace', icon: Sparkles };
      case 'STREET_VENDOR': return { to: '/vendor', label: 'Vendor Workspace', icon: Sparkles };
      case 'RURAL_STUDENT': return { to: '/education', label: 'Student Workspace', icon: Sparkles };
      case 'PERSON_WITH_DISABILITY': return { to: '/accessibility', label: 'Accessibility Workspace', icon: Sparkles };
      case 'CITIZEN': return { to: '/services', label: 'Citizen Services', icon: Sparkles };
      case 'CLIMATE_AFFECTED': return { to: '/climate', label: 'Climate Workspace', icon: Sparkles };
      default: return { to: '/communities', label: 'Communities', icon: Users };
    }
  };

  const links = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/ai', label: 'AI Assistant', icon: Bot },
    getWorkspaceLink(user?.communityType),
    { to: '/weather', label: 'Weather Forecast', icon: CloudSun },
    { to: '/impact', label: 'Impact Tracker', icon: Award },
    { to: '/profile', label: 'My Profile', icon: User },
  ];

  if (user?.role === 'ADMIN') {
    links.push({ to: '/admin/dashboard', label: 'Admin Panel', icon: ShieldAlert });
  }

  return (
    <aside className="hidden md:flex flex-col w-64 h-screen fixed left-0 top-0 border-r border-stone-200/60 bg-white/70 backdrop-blur-md z-30 px-4 py-6">
      {/* Brand Header */}
      <Link to="/" className="flex items-center gap-2 px-3 mb-8 hover:opacity-90 transition-opacity">
        <img src="/logo.png" alt="NOVA Logo" className="w-8 h-8 object-contain" />
        <div>
          <h1 className="font-serif font-bold text-xl tracking-tight text-stone-900 leading-none">NOVA</h1>
          <span className="text-[10px] text-emerald-600 font-semibold tracking-wider uppercase">Public Good AI</span>
        </div>
      </Link>

      {/* Navigation Links */}
      <nav className="flex-1 space-y-1">
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => `
                flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
                ${isActive 
                  ? 'bg-emerald-50 text-emerald-700 shadow-sm border border-emerald-100/50' 
                  : 'text-stone-600 hover:bg-stone-50 hover:text-stone-900'}
              `}
            >
              <Icon className="w-4 h-4" />
              {link.label}
            </NavLink>
          );
        })}
      </nav>

      {/* Footer / User Profile section */}
      <div className="pt-4 border-t border-stone-200/50">
        <div className="flex items-center gap-3 px-3 py-2 mb-3 bg-stone-50/70 border border-stone-100 rounded-xl">
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 font-bold text-sm">
            {user?.name.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-stone-900 truncate">{user?.name}</p>
            <p className="text-[10px] text-stone-500 truncate">{user?.communityType || 'Guest'}</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="flex items-center gap-3 w-full px-3 py-2 rounded-xl text-sm font-medium text-stone-500 hover:bg-red-50 hover:text-red-600 transition-all duration-200"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
