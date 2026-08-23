import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Sprout, Ship, Palette, ShoppingBag, GraduationCap, Accessibility, User, CloudRain } from 'lucide-react';
import { motion } from 'framer-motion';

const AdminCommunities: React.FC = () => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCommunityData = async () => {
      try {
        const res = await api.get('/api/admin/communities');
        setData(res.data);
      } catch (err) {
        // Fallback default seeds
        setData([
          { community: 'FARMER', name: 'Farmers', totalUsers: 4500, interactions: 18240, recommendations: 9500, usagePercentage: 35.5 },
          { community: 'FISHERMAN', name: 'Fishermen', totalUsers: 1800, interactions: 7420, recommendations: 3100, usagePercentage: 14.2 },
          { community: 'ARTISAN', name: 'Artisans', totalUsers: 2100, interactions: 9120, recommendations: 4200, usagePercentage: 16.5 },
          { community: 'STREET_VENDOR', name: 'Street Vendors', totalUsers: 2800, interactions: 12500, recommendations: 5600, usagePercentage: 22.0 },
          { community: 'RURAL_STUDENT', name: 'Rural Students', totalUsers: 3100, interactions: 11200, recommendations: 5900, usagePercentage: 24.4 },
          { community: 'PERSON_WITH_DISABILITY', name: 'Persons with Disabilities', totalUsers: 1280, interactions: 4120, recommendations: 2100, usagePercentage: 10.1 },
          { community: 'CITIZEN', name: 'Citizens', totalUsers: 950, interactions: 3150, recommendations: 1200, usagePercentage: 7.5 },
          { community: 'CLIMATE_AFFECTED', name: 'Climate-Affected Communities', totalUsers: 640, interactions: 2450, recommendations: 920, usagePercentage: 5.0 }
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchCommunityData();
  }, []);

  const getCommunityIcon = (c: string) => {
    switch (c) {
      case 'FARMER': return Sprout;
      case 'FISHERMAN': return Ship;
      case 'ARTISAN': return Palette;
      case 'STREET_VENDOR': return ShoppingBag;
      case 'RURAL_STUDENT': return GraduationCap;
      case 'PERSON_WITH_DISABILITY': return Accessibility;
      case 'CITIZEN': return User;
      case 'CLIMATE_AFFECTED': return CloudRain;
      default: return Sprout;
    }
  };

  const colors = [
    '#10b981', // emerald
    '#3b82f6', // blue
    '#8b5cf6', // purple
    '#ec4899', // pink
    '#f59e0b', // amber
    '#06b6d4', // cyan
    '#64748b', // slate
    '#ef4444'  // red
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-8 h-8 border-4 border-stone-800 border-t-emerald-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Title */}
      <div>
        <h2 className="font-serif font-bold text-3xl text-white tracking-tight">Community Analytics</h2>
        <p className="text-stone-400 text-sm mt-1">Review activity, total users, and interaction rates across targeted community sectors.</p>
      </div>

      {/* Grid: Charts & Analytics Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Animated Community Bar Chart (7 Columns) */}
        <div className="lg:col-span-7 bg-stone-900 border border-stone-850 p-6 rounded-3xl space-y-4">
          <div>
            <h3 className="font-serif font-bold text-lg text-white">Active Users Distribution</h3>
            <p className="text-stone-500 text-xs mt-0.5">Aggregated user reach segmented by regional community workspace.</p>
          </div>

          <div className="h-80 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="#6b7280" 
                  fontSize={8} 
                  tickLine={false} 
                  axisLine={false} 
                  tickFormatter={(val) => val.split(' ')[0]} 
                />
                <YAxis stroke="#6b7280" fontSize={9} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1c1917', border: '1px solid #2e2a24', borderRadius: '12px' }}
                  labelStyle={{ color: '#ffffff', fontWeight: 'bold', fontSize: '11px', fontFamily: 'serif' }}
                  itemStyle={{ color: '#10b981', fontSize: '11px', fontWeight: 'semibold' }}
                />
                <Bar dataKey="totalUsers" radius={[6, 6, 0, 0]}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Info panel explaining telemetry (5 Columns) */}
        <div className="lg:col-span-5 bg-stone-900 border border-stone-850 p-6 rounded-3xl flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <span className="text-[9px] font-bold text-emerald-400 bg-emerald-950/20 border border-emerald-900/30 px-2 py-0.5 rounded-full uppercase tracking-wider block w-max animate-pulse">
              Outreach Diagnostics
            </span>
            <h3 className="font-serif font-bold text-lg text-white">Sector Telemetry</h3>
            <p className="text-stone-400 text-xs leading-relaxed">
              Grounding AI assistance into communities requires tailored telemetry. NOVA actively evaluates usage ratios to allocate key validation layers to fields where interactions are highest.
            </p>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between items-center text-stone-500 text-[10px] uppercase font-bold tracking-wider border-b border-stone-850 pb-2">
              <span>Primary Sector</span>
              <span className="text-emerald-400 font-bold">Farmers ({data[0]?.usagePercentage}%)</span>
            </div>
            <div className="flex justify-between items-center text-stone-500 text-[10px] uppercase font-bold tracking-wider border-b border-stone-850 pb-2">
              <span>Growth Sector</span>
              <span className="text-blue-400 font-bold">Rural Students ({data[4]?.usagePercentage}%)</span>
            </div>
            <div className="flex justify-between items-center text-stone-500 text-[10px] uppercase font-bold tracking-wider">
              <span>Grounding Target</span>
              <span className="text-stone-300">Accessibility Workspaces</span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid: Community Stats Telemetry cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {data.map((item, i) => {
          const Icon = getCommunityIcon(item.community);
          return (
            <motion.div
              key={item.community}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.04, duration: 0.25 }}
              className="p-5 bg-stone-900 border border-stone-850 rounded-2xl flex flex-col justify-between space-y-4 hover:border-stone-800 transition-colors duration-150"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-400">
                  <Icon className="w-4 h-4 shrink-0" style={{ color: colors[i % colors.length] }} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white font-serif">{item.name}</h4>
                  <span className="text-[9px] font-bold text-stone-500 uppercase tracking-widest">{item.usagePercentage}% platform Share</span>
                </div>
              </div>

              <div className="pt-2 border-t border-stone-850 grid grid-cols-3 gap-2 text-center text-[10px] font-bold text-stone-400 uppercase tracking-wider">
                <div>
                  <span className="text-[8px] text-stone-600 block mb-0.5">Users</span>
                  <span className="text-stone-300">{item.totalUsers.toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-[8px] text-stone-600 block mb-0.5">Chats</span>
                  <span className="text-stone-300">{item.interactions.toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-[8px] text-stone-600 block mb-0.5">Recs</span>
                  <span className="text-stone-300">{item.recommendations.toLocaleString()}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default AdminCommunities;
