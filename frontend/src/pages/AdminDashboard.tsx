import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { 
  Users, 
  UserCheck, 
  MessageSquare, 
  MapPin, 
  Sparkles, 
  FileSpreadsheet,
  ArrowRight,
  ShieldCheck,
  PlusCircle
} from 'lucide-react';
import { motion } from 'framer-motion';

const AnimatedCounter: React.FC<{ value: number }> = ({ value }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    if (end === 0) return;

    const duration = 1200; // ms
    const increment = Math.ceil(end / 60);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value]);

  return <span>{count.toLocaleString()}</span>;
};

const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/api/admin/dashboard');
        setStats(res.data);
      } catch (err) {
        // Fallback default seeds
        setStats({
          totalUsers: 12480,
          activeUsers: 8920,
          aiConversations: 24650,
          communitiesSupported: 7,
          aiRecommendations: 21850,
          potentialSchemeMatches: 45
        });
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-8 h-8 border-4 border-stone-800 border-t-emerald-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  const statCards = [
    { label: 'Total Users', value: stats?.totalUsers || 0, icon: Users, color: 'text-stone-300 bg-stone-900 border-stone-800' },
    { label: 'Active Users', value: stats?.activeUsers || 0, icon: UserCheck, color: 'text-emerald-400 bg-emerald-950/20 border-emerald-900/30' },
    { label: 'AI Conversations', value: stats?.aiConversations || 0, icon: MessageSquare, color: 'text-blue-400 bg-blue-950/20 border-blue-900/30' },
    { label: 'Communities Supported', value: stats?.communitiesSupported || 0, icon: MapPin, color: 'text-purple-400 bg-purple-950/20 border-purple-900/30' },
    { label: 'AI Recommendations', value: stats?.aiRecommendations || 0, icon: Sparkles, color: 'text-amber-400 bg-amber-950/20 border-amber-900/30' },
    { label: 'Potential Scheme Matches', value: stats?.potentialSchemeMatches || 0, icon: FileSpreadsheet, color: 'text-red-400 bg-red-950/20 border-red-900/30' }
  ];

  const quickActions = [
    { label: 'Add Government Scheme', desc: 'Verify and register a new support scheme', action: () => navigate('/admin/schemes/new'), icon: PlusCircle, btnColor: 'bg-emerald-600 hover:bg-emerald-700' },
    { label: 'View Users', desc: 'Activate, deactivate or delete profiles', action: () => navigate('/admin/users'), icon: Users, btnColor: 'bg-stone-800 hover:bg-stone-700' },
    { label: 'Review AI Activity', desc: 'Audit conversational telemetry & prompt logs', action: () => navigate('/admin/ai-monitoring'), icon: MessageSquare, btnColor: 'bg-stone-800 hover:bg-stone-700' },
    { label: 'View Impact', desc: 'Check social outreach charts & statistics', action: () => navigate('/admin/impact'), icon: Sparkles, btnColor: 'bg-stone-800 hover:bg-stone-700' },
    { label: 'Check System Health', desc: 'Verify health status of platform services', action: () => navigate('/admin/system'), icon: ShieldCheck, btnColor: 'bg-stone-800 hover:bg-stone-700' }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Title */}
      <div>
        <h2 className="font-serif font-bold text-3xl text-white tracking-tight">Platform Overview</h2>
        <p className="text-stone-400 text-sm mt-1">Monitor NOVA's reach, intelligence and social impact.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {statCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
              className={`p-6 border rounded-2xl flex items-center justify-between shadow-lg ${card.color}`}
            >
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-stone-500 uppercase tracking-widest block">{card.label}</span>
                <strong className="text-3xl font-bold text-white tracking-tight leading-none">
                  <AnimatedCounter value={card.value} />
                </strong>
              </div>
              <div className="p-3 bg-stone-950/40 border border-stone-800/40 rounded-xl">
                <Icon className="w-5 h-5 shrink-0" />
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Quick Actions (8 Columns) */}
        <div className="lg:col-span-8 bg-stone-900 border border-stone-850 p-6 rounded-3xl space-y-4">
          <div>
            <h3 className="font-serif font-bold text-lg text-white">System Quick Actions</h3>
            <p className="text-stone-400 text-xs mt-0.5">Control panels and configuration options for rapid administration.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {quickActions.map((action, i) => {
              const Icon = action.icon;
              return (
                <div 
                  key={i} 
                  className="p-4 border border-stone-800/60 bg-stone-950/40 rounded-2xl flex flex-col justify-between space-y-4 hover:border-stone-700 transition-colors duration-150"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Icon className="w-4 h-4 text-emerald-400 shrink-0" />
                      <h4 className="text-xs font-bold uppercase tracking-wider text-white">{action.label}</h4>
                    </div>
                    <p className="text-[11px] text-stone-500 leading-relaxed">{action.desc}</p>
                  </div>
                  <button 
                    onClick={action.action}
                    className={`flex items-center justify-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-white px-3 py-2 rounded-xl transition-colors duration-150 ${action.btnColor}`}
                  >
                    Launch Action
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Demo/Prototype Banner Info (4 Columns) */}
        <div className="lg:col-span-4 bg-stone-900 border border-stone-850 p-6 rounded-3xl flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <span className="text-[9px] font-bold text-amber-500 bg-amber-950/20 border border-amber-900/30 px-2 py-0.5 rounded-full uppercase tracking-wider block w-max">
              Seeded Demo Environment
            </span>
            <h3 className="font-serif font-bold text-lg text-white">Prototype Grounding</h3>
            <p className="text-stone-400 text-xs leading-relaxed">
              Telemetry indicators, counters, and charts on this dashboard are dynamically compiled using a mix of actual database records combined with realistic mock data seeded for hackathon evaluation.
            </p>
          </div>

          <div className="p-4 bg-stone-950 border border-stone-850 rounded-2xl space-y-2 text-xs">
            <div className="flex justify-between items-center text-stone-500 text-[10px] uppercase font-bold tracking-wider">
              <span>Environment</span>
              <span className="text-emerald-400">Development</span>
            </div>
            <div className="flex justify-between items-center text-stone-500 text-[10px] uppercase font-bold tracking-wider">
              <span>Grounding Mode</span>
              <span className="text-emerald-400">Database + Mock</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
