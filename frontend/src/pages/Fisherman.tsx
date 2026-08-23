import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { Waves, ShieldAlert, Navigation, Wind, Compass, Sparkles } from 'lucide-react';
import AnimatedChart from '../components/ui/AnimatedChart';
import SchemeMatcher from '../components/ui/SchemeMatcher';

const Fisherman: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'workspace' | 'schemes'>('workspace');
  
  const [conditions, setConditions] = useState<any>(null);
  const [insight, setInsight] = useState<any>(null);
  const [chartData, setChartData] = useState<any[]>([]);

  useEffect(() => {
    const fetchFishermanData = async () => {
      try {
        const condRes = await api.get('/api/marine/conditions', { params: { location: user?.location || 'Rameswaram Coast' } });
        setConditions(condRes.data);

        const insRes = await api.post('/api/marine/insight', null, { params: { location: user?.location || 'Rameswaram Coast' } });
        setInsight(insRes.data);

        // Wave forecasts for graph
        setChartData([
          { name: 'Today', waveHeight: 1.8 },
          { name: 'Tomorrow', waveHeight: 2.5 },
          { name: 'Day After', waveHeight: 2.1 },
          { name: 'In 3 Days', waveHeight: 1.5 }
        ]);
      } catch (e) {
        // Mock fallback
        setConditions({
          location: 'Rameswaram Coast',
          windSpeed: 22.0,
          waveHeight: 2.5,
          safetyStatus: 'CAUTION',
          seaSurfaceTemp: 28.4
        });
      }
    };

    fetchFishermanData();
  }, [user]);

  return (
    <div className="w-full py-4 space-y-8">
      {/* Title Header */}
      <div>
        <div className="flex items-center gap-2 text-blue-600 mb-1">
          <Waves className="w-5 h-5 animate-pulse" />
          <span className="text-xs font-bold uppercase tracking-widest">Fisherman Workspace</span>
        </div>
        <h2 className="font-serif font-bold text-3xl text-stone-900 leading-tight">Ocean Intelligence & Safety</h2>
        <p className="text-stone-500 text-sm mt-1">Real-time wind, wave heights, and safety advisories mapped along coastal borders.</p>
      </div>

      {/* Tab Switcher */}
      <div className="flex border-b border-stone-200 gap-4 mb-4">
        <button
          onClick={() => setActiveTab('workspace')}
          className={`pb-2.5 text-xs font-bold uppercase tracking-wider border-b-2 transition-all duration-150 ${activeTab === 'workspace' ? 'border-blue-600 text-blue-600' : 'border-transparent text-stone-400 hover:text-stone-600'}`}
        >
          Ocean Intelligence
        </button>
        <button
          onClick={() => setActiveTab('schemes')}
          className={`pb-2.5 text-xs font-bold uppercase tracking-wider border-b-2 transition-all duration-150 ${activeTab === 'schemes' ? 'border-blue-600 text-blue-600' : 'border-transparent text-stone-400 hover:text-stone-600'}`}
        >
          Government Schemes
        </button>
      </div>

      {activeTab === 'schemes' ? (
        <SchemeMatcher initialOccupation="FISHERMAN" />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Live Ocean Conditions (6 Columns) */}
        <div className="lg:col-span-6 space-y-6">
          <div className="glass-panel p-6 rounded-2xl border border-stone-200/50 space-y-6 bg-white/40">
            <h3 className="font-serif font-bold text-lg text-stone-900">Current Marine Signals</h3>

            <div className="grid grid-cols-2 gap-4">
              {/* Wind Speed */}
              <div className="bg-stone-50/60 p-4 rounded-xl border border-stone-100 flex items-center gap-3">
                <Wind className="w-5 h-5 text-blue-600 shrink-0" />
                <div>
                  <span className="text-[9px] font-bold text-stone-400 uppercase tracking-wider block">Wind Speed</span>
                  <span className="text-base font-bold text-stone-900">{conditions?.windSpeed} Knots</span>
                </div>
              </div>

              {/* Wave Height */}
              <div className="bg-stone-50/60 p-4 rounded-xl border border-stone-100 flex items-center gap-3">
                <Waves className="w-5 h-5 text-blue-600 shrink-0" />
                <div>
                  <span className="text-[9px] font-bold text-stone-400 uppercase tracking-wider block">Wave Height</span>
                  <span className="text-base font-bold text-stone-900">{conditions?.waveHeight} Meters</span>
                </div>
              </div>

              {/* Temperature */}
              <div className="bg-stone-50/60 p-4 rounded-xl border border-stone-100 flex items-center gap-3">
                <Compass className="w-5 h-5 text-blue-600 shrink-0" />
                <div>
                  <span className="text-[9px] font-bold text-stone-400 uppercase tracking-wider block">Sea Surface Temp</span>
                  <span className="text-base font-bold text-stone-900">{conditions?.seaSurfaceTemp}°C</span>
                </div>
              </div>

              {/* Status */}
              <div className="bg-stone-50/60 p-4 rounded-xl border border-stone-100 flex items-center gap-3">
                <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0" />
                <div>
                  <span className="text-[9px] font-bold text-stone-400 uppercase tracking-wider block">Safety Status</span>
                  <span className="text-sm font-bold text-amber-700 uppercase tracking-wider">{conditions?.safetyStatus}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Line Chart */}
          {chartData.length > 0 && (
            <div className="glass-panel p-6 rounded-2xl border border-stone-200/50 space-y-4 bg-white/40">
              <h3 className="font-serif font-bold text-lg text-stone-900">Wave Height Projections</h3>
              <div className="pt-2">
                <AnimatedChart data={chartData} type="area" xKey="name" yKey="waveHeight" color="#3B82F6" height={180} />
              </div>
              <p className="text-stone-500 text-[10px] italic text-center">Wave height projections across the next 3 days (Meters).</p>
            </div>
          )}
        </div>

        {/* Right Column: AI Marine Advisory Warning (6 Columns) */}
        <div className="lg:col-span-6 space-y-6">
          {insight && (
            <div className="p-6 rounded-3xl bg-stone-900 border border-stone-800 text-stone-100 space-y-5 shadow-lg shadow-stone-950/15">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-[10px] font-bold text-amber-400 uppercase tracking-widest">
                  <ShieldAlert className="w-4 h-4 text-amber-400 animate-bounce" />
                  Ocean Safety Advisory
                </div>
                <span className="text-[10px] font-semibold text-stone-400 bg-white/5 border border-white/5 px-2.5 py-0.5 rounded-lg">
                  Advisory Active
                </span>
              </div>

              <div>
                <h4 className="font-serif font-bold text-xl text-white leading-tight mb-2">Caution: Border Swell Warnings</h4>
                <p className="text-stone-300 text-xs leading-relaxed">
                  {insight.advisoryText}
                </p>
              </div>

              {/* Warning signals */}
              <div className="space-y-2 pt-2 border-t border-stone-800/80">
                <h5 className="text-[10px] font-bold uppercase tracking-wider text-stone-400">Triggered Alert Signals</h5>
                <div className="flex flex-wrap gap-1.5">
                  {insight.activeSignals?.map((sig: string, i: number) => (
                    <span key={i} className="text-[9px] font-bold text-amber-300 bg-amber-500/10 border border-amber-500/20 px-2.5 py-0.5 rounded-lg">
                      ⚠️ {sig}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-3 border-t border-stone-800/60 text-[9px] text-stone-500 font-medium">
                <span>Verified: {insight.source}</span>
                <span>{insight.lastUpdated}</span>
              </div>
            </div>
          )}
        </div>
        </div>
      )}
    </div>
  );
};

export default Fisherman;
