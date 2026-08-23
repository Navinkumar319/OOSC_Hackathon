import React from 'react';
import { Settings, Shield, Bell, Key, Database, RefreshCw } from 'lucide-react';

const AdminSettings: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Title */}
      <div>
        <h2 className="font-serif font-bold text-3xl text-white tracking-tight">System Settings</h2>
        <p className="text-stone-400 text-sm mt-1">Configure security levels, alert thresholds, databases, and AI model parameters.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Navigation list */}
        <div className="lg:col-span-4 bg-stone-900 border border-stone-850 p-6 rounded-3xl space-y-2 h-max">
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/20 border border-emerald-900/20 text-left transition-colors">
            <Shield className="w-4 h-4" />
            Security & Authentication
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-stone-400 hover:bg-stone-800 hover:text-white text-left transition-colors">
            <Bell className="w-4 h-4" />
            Alerts & Thresholds
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-stone-400 hover:bg-stone-800 hover:text-white text-left transition-colors">
            <Key className="w-4 h-4" />
            API Credentials
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-stone-400 hover:bg-stone-800 hover:text-white text-left transition-colors">
            <Database className="w-4 h-4" />
            Database backups
          </button>
        </div>

        {/* Configuration settings detail */}
        <div className="lg:col-span-8 bg-stone-900 border border-stone-850 p-6 md:p-8 rounded-3xl space-y-6 text-xs text-stone-300">
          <div>
            <h3 className="font-serif font-bold text-lg text-white">Security Controls</h3>
            <p className="text-stone-500 text-xs mt-0.5">Control operational credentials and API endpoint tokens.</p>
          </div>

          <div className="space-y-4 pt-2">
            <div>
              <label className="text-[9px] font-bold text-stone-500 uppercase tracking-widest block mb-1.5">JWT Expiration Timer</label>
              <select className="w-full bg-stone-950 border border-stone-800 rounded-xl py-3 px-4 text-xs text-stone-300 outline-none cursor-pointer focus:border-stone-700">
                <option value="24" className="bg-stone-900">24 Hours (Default)</option>
                <option value="12" className="bg-stone-900">12 Hours</option>
                <option value="2" className="bg-stone-900">2 Hours</option>
                <option value="1" className="bg-stone-900">1 Hour</option>
              </select>
            </div>

            <div>
              <label className="text-[9px] font-bold text-stone-500 uppercase tracking-widest block mb-1.5">Encryption Standard</label>
              <input
                type="text"
                disabled
                value="AES-256 GCM (SHA-512 Hash Verification)"
                className="w-full bg-stone-950/60 border border-stone-850 rounded-xl py-3 px-4 text-xs text-stone-500 outline-none cursor-not-allowed"
              />
            </div>

            <div className="flex items-start gap-3 p-4 bg-stone-950 border border-stone-850 rounded-2xl">
              <input
                type="checkbox"
                id="audit"
                defaultChecked
                className="mt-1 w-4 h-4 text-emerald-600 bg-stone-900 border-stone-800 rounded outline-none focus:ring-transparent accent-emerald-500 shrink-0"
              />
              <div className="space-y-1">
                <label htmlFor="audit" className="text-xs font-bold text-white cursor-pointer select-none">
                  Enable Audit Log Persistence
                </label>
                <p className="text-[10px] text-stone-500 leading-relaxed select-none">
                  Check this to write detailed AI diagnostic outcomes and queries to the primary MySQL relational schema for system logging.
                </p>
              </div>
            </div>

            <button
              onClick={() => alert('Settings changes saved.')}
              className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-6 rounded-xl text-xs uppercase tracking-wider transition-colors duration-150"
            >
              Save Configuration
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminSettings;
