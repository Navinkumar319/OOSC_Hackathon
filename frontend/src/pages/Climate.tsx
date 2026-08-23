import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { Flame, ShieldAlert, AlertTriangle, Phone, CheckSquare, Sparkles } from 'lucide-react';
import SchemeMatcher from '../components/ui/SchemeMatcher';

const Climate: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'workspace' | 'schemes'>('workspace');

  const [risk, setRisk] = useState<any>(null);
  const [prep, setPrep] = useState<any>(null);
  const [disasterType, setDisasterType] = useState('Heatwave');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchRisk = async () => {
      try {
        const res = await api.get('/api/climate/risk', { params: { location: user?.location || 'Tamil Nadu' } });
        setRisk(res.data);
        
        // Load initial prep guidelines
        const prepRes = await api.post('/api/climate/prepare', { disasterType: 'Heatwave', language: 'en' });
        setPrep(prepRes.data);
      } catch (e) {
        // Fallback mock
        setRisk({
          location: 'Tamil Nadu',
          floodRisk: 'MODERATE',
          heatwaveRisk: 'HIGH',
          warningActive: true,
          riskDescription: 'High Heatwave warnings are active. Peak temperature forecasted at 42°C for the next 48 hours.'
        });
      }
    };
    fetchRisk();
  }, [user]);

  const handleFetchPrep = async (type: string) => {
    setDisasterType(type);
    setLoading(true);
    try {
      const res = await api.post('/api/climate/prepare', { disasterType: type, language: 'en' });
      setPrep(res.data);
    } catch (e) {
      // Ignore
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full py-4 space-y-8">
      {/* Title Header */}
      <div>
        <div className="flex items-center gap-2 text-orange-600 mb-1">
          <Flame className="w-5 h-5 animate-pulse" />
          <span className="text-xs font-bold uppercase tracking-widest">Climate affected Workspace</span>
        </div>
        <h2 className="font-serif font-bold text-3xl text-stone-900 leading-tight">Climate Risk & Disaster Preparedness</h2>
        <p className="text-stone-500 text-sm mt-1">Get early warnings, check community hazards, and browse extreme weather safety checklists.</p>
      </div>

      {/* Tab Switcher */}
      <div className="flex border-b border-stone-200 gap-4 mb-4">
        <button
          onClick={() => setActiveTab('workspace')}
          className={`pb-2.5 text-xs font-bold uppercase tracking-wider border-b-2 transition-all duration-150 ${activeTab === 'workspace' ? 'border-orange-600 text-orange-600' : 'border-transparent text-stone-400 hover:text-stone-600'}`}
        >
          Resilience Portal
        </button>
        <button
          onClick={() => setActiveTab('schemes')}
          className={`pb-2.5 text-xs font-bold uppercase tracking-wider border-b-2 transition-all duration-150 ${activeTab === 'schemes' ? 'border-orange-600 text-orange-600' : 'border-transparent text-stone-400 hover:text-stone-600'}`}
        >
          Government Schemes
        </button>
      </div>

      {activeTab === 'schemes' ? (
        <SchemeMatcher initialOccupation="CLIMATE_AFFECTED" />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Live Hazards & Status (5 Columns) */}
        <div className="lg:col-span-5 space-y-6">
          {risk && (
            <div className="glass-panel p-6 rounded-2xl border border-stone-200/50 space-y-5 bg-white/40">
              <div className="flex items-center justify-between">
                <h3 className="font-serif font-bold text-lg text-stone-900">Regional Hazards ({risk.location})</h3>
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
              </div>

              {/* Status items */}
              <div className="space-y-3.5">
                <div className="flex justify-between items-center text-xs font-semibold text-stone-600">
                  <span>Extreme Heatwave Risk</span>
                  <span className="px-2 py-0.5 rounded-md bg-red-50 text-red-700 font-bold uppercase tracking-wider text-[10px] border border-red-200">{risk.heatwaveRisk}</span>
                </div>
                <div className="flex justify-between items-center text-xs font-semibold text-stone-600">
                  <span>Inundation / Flood Risk</span>
                  <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 font-bold uppercase tracking-wider text-[10px] border border-amber-200">{risk.floodRisk || 'MODERATE'}</span>
                </div>
                <div className="flex justify-between items-center text-xs font-semibold text-stone-600">
                  <span>Cyclone / Storm Surge Risk</span>
                  <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 font-bold uppercase tracking-wider text-[10px] border border-emerald-200">LOW</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-amber-50/50 border border-amber-100 text-xs text-amber-800 leading-relaxed font-semibold">
                <AlertTriangle className="w-4 h-4 text-amber-600 mb-1" />
                {risk.riskDescription}
              </div>
            </div>
          )}

          {/* Quick links to choose prep guides */}
          <div className="glass-panel p-6 rounded-2xl border border-stone-200/50 space-y-3 bg-white/40">
            <h4 className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">Select Safety Checklist</h4>
            <div className="grid grid-cols-2 gap-2">
              <button 
                onClick={() => handleFetchPrep('Heatwave')}
                className={`py-2 rounded-xl text-xs font-bold transition-all duration-150 border ${disasterType === 'Heatwave' ? 'bg-orange-600 text-white border-orange-500' : 'bg-white text-stone-700 border-stone-200'}`}
              >
                ☀️ Heatwave
              </button>
              <button 
                onClick={() => handleFetchPrep('Flood')}
                className={`py-2 rounded-xl text-xs font-bold transition-all duration-150 border ${disasterType === 'Flood' ? 'bg-orange-600 text-white border-orange-500' : 'bg-white text-stone-700 border-stone-200'}`}
              >
                🌊 Flood / Storm
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Emergency Checklist (7 Columns) */}
        <div className="lg:col-span-7 space-y-6">
          <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider">Action Preparedness Plan</h3>

          {prep ? (
            <div className="glass-panel p-6 rounded-3xl border border-stone-200/60 bg-white space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-[9px] font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded-lg border border-orange-100/50 uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  AI Safety plan ({disasterType})
                </div>
                <span className="text-[9px] text-stone-400 font-semibold">{prep.source}</span>
              </div>

              <div className="space-y-3">
                {prep.steps?.map((step: string, i: number) => (
                  <div key={i} className="flex items-start gap-3 text-xs text-stone-700 font-medium">
                    <CheckSquare className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{step}</span>
                  </div>
                ))}
              </div>

              {/* State control contacts */}
              <div className="p-4 bg-stone-900 border border-stone-800 text-stone-100 rounded-xl flex items-center gap-3.5">
                <Phone className="w-5 h-5 text-emerald-400 animate-pulse shrink-0" />
                <div>
                  <span className="text-[8px] font-bold text-stone-400 uppercase tracking-wider block">Official Emergency Line</span>
                  <span className="text-xs font-bold text-white">{prep.officialContacts}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="w-full h-44 border border-dashed border-stone-200 flex items-center justify-center">
              Loading Safety Checklist...
            </div>
          )}
        </div>
        </div>
      )}
    </div>
  );
};

export default Climate;
