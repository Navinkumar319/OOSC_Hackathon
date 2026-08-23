import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { 
  BarChart, Bar, PieChart, Pie, Cell, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts';
import { 
  Award, 
  Users, 
  MessageSquare, 
  Globe, 
  Accessibility, 
  Sparkles,
  AlertCircle
} from 'lucide-react';
import { motion } from 'framer-motion';

const AdminImpact: React.FC = () => {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchImpactData = async () => {
      try {
        const res = await api.get('/api/admin/impact');
        setStats(res.data);
      } catch (err) {
        // Fallback default seeds
        setStats({
          usersSupported: 12480,
          activeUsers: 8920,
          aiAssistance: 24650,
          localLanguageUsage: 18240,
          accessibilityUsage: 5620,
          recommendationsGenerated: 23650,
          communityReach: [
            { name: 'Farmers', value: 3500 },
            { name: 'Fishermen', value: 1200 },
            { name: 'Artisans', value: 1800 },
            { name: 'Street Vendors', value: 2200 },
            { name: 'Students', value: 2500 },
            { name: 'PwD', value: 1280 }
          ],
          languageDistribution: [
            { name: 'Tamil', value: 15400 },
            { name: 'English', value: 9250 }
          ]
        });
      } finally {
        setLoading(false);
      }
    };
    fetchImpactData();
  }, []);

  // Daily interactions line chart mock
  const dailyInteractionsData = [
    { day: 'Mon', count: 1800 },
    { day: 'Tue', count: 2400 },
    { day: 'Wed', count: 3200 },
    { day: 'Thu', count: 2800 },
    { day: 'Fri', count: 4100 },
    { day: 'Sat', count: 3500 },
    { day: 'Sun', count: 4800 }
  ];

  const colors = [
    '#10b981', // emerald
    '#3b82f6', // blue
    '#8b5cf6', // purple
    '#ec4899', // pink
    '#f59e0b', // amber
    '#06b6d4'  // cyan
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-8 h-8 border-4 border-stone-800 border-t-emerald-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  const impactCards = [
    { label: 'Users Supported', value: stats?.usersSupported || 0, icon: Users, color: 'text-stone-300' },
    { label: 'AI Assistance Hits', value: stats?.aiAssistance || 0, icon: MessageSquare, color: 'text-emerald-400' },
    { label: 'Local Language Usage', value: stats?.localLanguageUsage || 0, icon: Globe, color: 'text-blue-400' },
    { label: 'Accessibility Usage', value: stats?.accessibilityUsage || 0, icon: Accessibility, color: 'text-purple-400' },
    { label: 'Recommendations Generated', value: stats?.recommendationsGenerated || 0, icon: Sparkles, color: 'text-amber-400' }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div>
        <h2 className="font-serif font-bold text-3xl text-white tracking-tight font-serif">Social Impact Dashboard</h2>
        <p className="text-stone-400 text-sm mt-1">Telemetry overview evaluating the public benefit outreach of NOVA AI intelligence matching.</p>
      </div>

      {/* Warning Seed Tag */}
      <div className="flex items-start gap-3 p-4 bg-amber-950/20 border border-amber-900/30 rounded-2xl text-xs text-amber-500 max-w-xl">
        <AlertCircle className="w-4.5 h-4.5 shrink-0 mt-0.5" />
        <div>
          <strong className="font-bold block">Prototype Demonstration Metrics</strong>
          <span className="text-[11px] text-stone-400 leading-relaxed block mt-0.5">
            Outreach counts, dialect logs, and access parameters displayed below combine live database entries with seeded mock profiles configured for evaluation.
          </span>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {impactCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
              className="p-5 bg-stone-900 border border-stone-850 rounded-2xl flex flex-col justify-between space-y-4 shadow-md hover:border-stone-800 transition-colors duration-150"
            >
              <span className="text-[9px] font-bold text-stone-500 uppercase tracking-widest block">{card.label}</span>
              <div className="flex items-center justify-between">
                <strong className={`text-xl font-bold tracking-tight ${card.color}`}>
                  {(card.value).toLocaleString()}
                </strong>
                <Icon className={`w-4.5 h-4.5 opacity-80 ${card.color}`} />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Charts section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Line Chart: Daily Interactions (7 Columns) */}
        <div className="lg:col-span-7 bg-stone-900 border border-stone-850 p-6 rounded-3xl space-y-4">
          <div>
            <h3 className="font-serif font-bold text-base text-white">Daily AI Support Sessions</h3>
            <p className="text-stone-500 text-xs mt-0.5">Telemetry tracking query volume logs over the past week.</p>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dailyInteractionsData} margin={{ left: -20, top: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                <XAxis dataKey="day" stroke="#6b7280" fontSize={8} tickLine={false} axisLine={false} />
                <YAxis stroke="#6b7280" fontSize={9} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#1c1917', border: '1px solid #2e2a24', borderRadius: '12px' }} />
                <Line type="monotone" dataKey="count" stroke="#10b981" strokeWidth={2.5} dot={{ stroke: '#10b981', strokeWidth: 1.5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart: Language usage (5 Columns) */}
        <div className="lg:col-span-5 bg-stone-900 border border-stone-850 p-6 rounded-3xl space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="font-serif font-bold text-base text-white">Dialect Outreach Distribution</h3>
            <p className="text-stone-500 text-xs mt-0.5">Breakdown of support interactions in English vs. regional dialects.</p>
          </div>

          <div className="h-48 w-full relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats?.languageDistribution || []}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {(stats?.languageDistribution || []).map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={index === 0 ? '#10b981' : '#3b82f6'} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#1c1917', border: '1px solid #2e2a24', borderRadius: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Custom Legends */}
          <div className="flex justify-center gap-6 text-[10px] font-bold uppercase tracking-wider text-stone-400">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
              <span>Tamil ({(stats?.languageDistribution?.[0]?.value || 0).toLocaleString()})</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
              <span>English ({(stats?.languageDistribution?.[1]?.value || 0).toLocaleString()})</span>
            </div>
          </div>
        </div>

        {/* Community distribution Bar Chart (12 Columns) */}
        <div className="lg:col-span-12 bg-stone-900 border border-stone-850 p-6 rounded-3xl space-y-4">
          <div>
            <h3 className="font-serif font-bold text-base text-white">Community Outreach Segmentations</h3>
            <p className="text-stone-500 text-xs mt-0.5">Total individuals assisted across targeted regional workspaces.</p>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats?.communityReach || []} margin={{ left: -20, top: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                <XAxis dataKey="name" stroke="#6b7280" fontSize={8} tickLine={false} axisLine={false} />
                <YAxis stroke="#6b7280" fontSize={9} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#1c1917', border: '1px solid #2e2a24', borderRadius: '12px' }} />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {(stats?.communityReach || []).map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminImpact;
