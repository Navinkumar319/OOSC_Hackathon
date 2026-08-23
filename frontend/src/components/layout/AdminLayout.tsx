import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  LayoutDashboard, 
  Users, 
  Globe, 
  Activity, 
  FileText, 
  BarChart2, 
  Cpu, 
  Settings, 
  LogOut, 
  Menu, 
  X
} from 'lucide-react';

const AdminLayout: React.FC = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  if (!isAuthenticated || user?.role !== 'ADMIN') {
    return null; // Will be handled by AdminRoute redirect
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinks = [
    { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/admin/users', label: 'Users', icon: Users },
    { to: '/admin/communities', label: 'Communities', icon: Globe },
    { to: '/admin/ai-monitoring', label: 'AI Monitoring', icon: Activity },
    { to: '/admin/schemes', label: 'Scheme Management', icon: FileText },
    { to: '/admin/impact', label: 'Impact Analytics', icon: BarChart2 },
    { to: '/admin/system', label: 'API & System Health', icon: Cpu },
    { to: '/admin/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 font-sans flex">
      {/* Desktop Left Sidebar */}
      <aside className="hidden md:flex flex-col w-64 h-screen fixed left-0 top-0 border-r border-stone-800 bg-stone-900 z-30 px-4 py-6">
        {/* Brand Header */}
        <Link to="/" className="flex items-center gap-2.5 px-3 mb-8 hover:opacity-90 transition-opacity">
          <img src="/logo.png" alt="NOVA Logo" className="w-8 h-8 object-contain" />
          <div>
            <h1 className="font-serif font-bold text-lg tracking-tight text-white leading-none">NOVA Admin</h1>
            <span className="text-[9px] text-emerald-400 font-bold tracking-wider uppercase">Operational Command</span>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="flex-1 space-y-1">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => `
                  flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all duration-200
                  ${isActive 
                    ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-500/20 shadow-md' 
                    : 'text-stone-400 hover:bg-stone-800 hover:text-stone-100'}
                `}
              >
                <Icon className="w-4 h-4" />
                {link.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="pt-4 border-t border-stone-850">
          <div className="flex items-center gap-3 px-3 py-2 mb-3 bg-stone-950 border border-stone-850 rounded-xl">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-500/20 font-bold text-sm">
              {user?.name.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-white truncate">{user?.name}</p>
              <p className="text-[9px] font-bold text-stone-500 uppercase tracking-wide truncate">System Administrator</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider text-stone-400 hover:bg-red-950/30 hover:text-red-400 transition-all duration-200"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Container Area */}
      <div className="flex-1 md:pl-64 flex flex-col min-h-screen">
        {/* Mobile Header Bar */}
        <header className="h-16 border-b border-stone-800 bg-stone-900 md:hidden fixed top-0 right-0 left-0 z-20 px-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
            <img src="/logo.png" alt="NOVA Logo" className="w-7 h-7 object-contain" />
            <span className="font-serif font-bold text-base tracking-tight text-white">NOVA Admin</span>
          </Link>

          <button 
            onClick={() => setMobileMenuOpen(true)}
            className="p-1.5 rounded-lg text-stone-400 hover:text-stone-100 hover:bg-stone-800"
          >
            <Menu className="w-6 h-6" />
          </button>
        </header>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 bg-stone-950/80 backdrop-blur-sm z-50 md:hidden flex justify-end">
            <div className="w-64 h-full bg-stone-900 border-l border-stone-800 p-6 flex flex-col justify-between animate-in slide-in-from-right duration-200">
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-stone-800 pb-4">
                  <Link to="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
                    <img src="/logo.png" alt="NOVA Logo" className="w-7 h-7 object-contain" />
                    <span className="font-serif font-bold text-sm tracking-tight text-white">NOVA Admin</span>
                  </Link>
                  <button 
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1 text-stone-400 hover:text-stone-100"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="space-y-1">
                  {navLinks.map((link) => {
                    const Icon = link.icon;
                    return (
                      <NavLink
                        key={link.to}
                        to={link.to}
                        onClick={() => setMobileMenuOpen(false)}
                        className={({ isActive }) => `
                          flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all duration-200
                          ${isActive 
                            ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-500/20 shadow-md' 
                            : 'text-stone-400 hover:bg-stone-800 hover:text-stone-100'}
                        `}
                      >
                        <Icon className="w-4 h-4" />
                        {link.label}
                      </NavLink>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-4 border-t border-stone-800">
                <div className="flex items-center gap-3 px-3 py-2 mb-3 bg-stone-950 border border-stone-850 rounded-xl">
                  <div className="flex items-center justify-center w-7 h-7 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-500/20 font-bold text-xs">
                    {user?.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-white truncate">{user?.name}</p>
                    <p className="text-[8px] font-bold text-stone-500 uppercase tracking-wide truncate">Admin</p>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-3 w-full px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider text-stone-400 hover:bg-red-950/30 hover:text-red-400 transition-all duration-200"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <main className="flex-1 pt-20 md:pt-6 pb-6 px-4 md:px-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
