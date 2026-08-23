import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { 
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { 
  Activity, 
  CheckCircle2, 
  AlertTriangle, 
  Zap, 
  Search, 
  Filter, 
  Cpu, 
  Eye, 
  X,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AdminAiMonitoring: React.FC = () => {
  const [stats, setStats] = useState<any>(null);
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Filter logs state
  const [searchQuery, setSearchQuery] = useState('');
  const [communityFilter, setCommunityFilter] = useState('');
  const [selectedRecord, setSelectedRecord] = useState<any | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const statsRes = await api.get('/api/admin/ai/statistics');
        setStats(statsRes.data);

        const logsRes = await api.get('/api/admin/ai/logs');
        setLogs(logsRes.data);
      } catch (err) {
        // Fallback default seeds
        setStats({
          totalRequests: 24650,
          successfulRequests: 24641,
          failedRequests: 9,
          averageResponseTime: 320,
          geminiStatus: 'CONNECTED',
          openaiStatus: 'DISCONNECTED',
          groqStatus: 'CONNECTED',
          mockStatus: 'CONNECTED'
        });
        setLogs([
          { id: 1, timestamp: new Date().toISOString(), userName: 'Selvam Murugesan', userEmail: 'farmer@nova.demo', community: 'FARMER', question: 'Heavy rain tomorrow. What should I do for tomato crops?', response: 'Understood drainage requirement. Clear outlets, prune lower foliage to prevent early blight risk.', status: 'SUCCESS', language: 'ta', confidence: 0.95, responseTime: '280ms' }
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Filtered Logs
  const filteredLogs = logs.filter(log => {
    const query = searchQuery.toLowerCase();
    const userMatch = log.userName?.toLowerCase().includes(query) || log.userEmail?.toLowerCase().includes(query);
    const questionMatch = log.question?.toLowerCase().includes(query);
    const communityMatch = !communityFilter || log.community === communityFilter;
    return (userMatch || questionMatch) && communityMatch;
  });

  // Mock data for charts
  const volumeData = [
    { name: '08:00', requests: 1200 },
    { name: '10:00', requests: 2800 },
    { name: '12:00', requests: 4500 },
    { name: '14:00', requests: 3800 },
    { name: '16:00', requests: 5200 },
    { name: '18:00', requests: 4100 },
    { name: '20:00', requests: 3000 }
  ];

  const successFailureData = [
    { name: 'Success', value: stats?.successfulRequests || 24641, color: '#10b981' },
    { name: 'Failure', value: stats?.failedRequests || 9, color: '#ef4444' }
  ];

  const communityUsageData = [
    { name: 'Farmers', value: 9500 },
    { name: 'Students', value: 5900 },
    { name: 'Vendors', value: 5600 },
    { name: 'Artisans', value: 4200 },
    { name: 'Fishermen', value: 3100 }
  ];

  const languageUsageData = [
    { name: 'Tamil', value: 15400, color: '#10b981' },
    { name: 'English', value: 9250, color: '#3b82f6' }
  ];

  const getProviderStatusColor = (status: string) => {
    switch (status) {
      case 'CONNECTED': return 'text-emerald-400 bg-emerald-950/20 border-emerald-900/30';
      case 'MOCK_MODE': return 'text-blue-400 bg-blue-950/20 border-blue-900/30';
      case 'DISCONNECTED': return 'text-red-400 bg-red-950/20 border-red-900/30';
      default: return 'text-stone-400 bg-stone-900 border-stone-800';
    }
  };

  const getCommunityLabelColor = (c: string) => {
    switch (c) {
      case 'FARMER': return 'text-emerald-400';
      case 'FISHERMAN': return 'text-blue-400';
      case 'ARTISAN': return 'text-purple-400';
      case 'STREET_VENDOR': return 'text-pink-400';
      case 'RURAL_STUDENT': return 'text-amber-400';
      default: return 'text-stone-400';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-8 h-8 border-4 border-stone-800 border-t-emerald-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Heading */}
      <div>
        <h2 className="font-serif font-bold text-3xl text-white tracking-tight">NOVA Intelligence Monitor</h2>
        <p className="text-stone-400 text-sm mt-1">Audit artificial intelligence performance, prompt logs, response latency, and grounding status.</p>
      </div>

      {/* Telemetry Status Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="p-5 bg-stone-900 border border-stone-850 rounded-2xl flex items-center justify-between">
          <div>
            <span className="text-[9px] font-bold text-stone-500 uppercase tracking-widest block mb-1">Total Queries</span>
            <strong className="text-2xl font-bold text-white tracking-tight">{(stats?.totalRequests || 0).toLocaleString()}</strong>
          </div>
          <div className="p-3 bg-stone-950 border border-stone-800 rounded-xl text-stone-400">
            <Activity className="w-4.5 h-4.5" />
          </div>
        </div>

        <div className="p-5 bg-stone-900 border border-stone-850 rounded-2xl flex items-center justify-between">
          <div>
            <span className="text-[9px] font-bold text-stone-500 uppercase tracking-widest block mb-1">Accuracy / Success</span>
            <strong className="text-2xl font-bold text-emerald-400 tracking-tight">
              {(((stats?.successfulRequests || 1) / (stats?.totalRequests || 1)) * 100).toFixed(2)}%
            </strong>
          </div>
          <div className="p-3 bg-stone-950 border border-stone-800 rounded-xl text-emerald-400">
            <CheckCircle2 className="w-4.5 h-4.5" />
          </div>
        </div>

        <div className="p-5 bg-stone-900 border border-stone-850 rounded-2xl flex items-center justify-between">
          <div>
            <span className="text-[9px] font-bold text-stone-500 uppercase tracking-widest block mb-1">Failed Queries</span>
            <strong className="text-2xl font-bold text-red-500 tracking-tight">{stats?.failedRequests || 0}</strong>
          </div>
          <div className="p-3 bg-stone-950 border border-stone-800 rounded-xl text-red-400">
            <AlertTriangle className="w-4.5 h-4.5" />
          </div>
        </div>

        <div className="p-5 bg-stone-900 border border-stone-850 rounded-2xl flex items-center justify-between">
          <div>
            <span className="text-[9px] font-bold text-stone-500 uppercase tracking-widest block mb-1">Avg Response Time</span>
            <strong className="text-2xl font-bold text-blue-400 tracking-tight">{stats?.averageResponseTime} ms</strong>
          </div>
          <div className="p-3 bg-stone-950 border border-stone-800 rounded-xl text-blue-400">
            <Zap className="w-4.5 h-4.5" />
          </div>
        </div>
      </div>

      {/* Grid: AI Provider Statuses */}
      <div className="bg-stone-900 border border-stone-850 p-5 rounded-3xl space-y-4">
        <div>
          <h3 className="font-serif font-bold text-base text-white">Active AI Integrations</h3>
          <p className="text-stone-500 text-xs mt-0.5">Monitoring statuses of external cloud models and fallback grounding engines.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
          <div className={`p-4 border rounded-2xl flex items-center justify-between ${getProviderStatusColor(stats?.geminiStatus)}`}>
            <div>
              <span className="text-[9px] font-bold uppercase tracking-wider block opacity-70">Google Gemini API</span>
              <strong className="text-sm font-bold tracking-wider">{stats?.geminiStatus}</strong>
            </div>
            <Cpu className="w-5 h-5 shrink-0 opacity-80" />
          </div>

          <div className={`p-4 border rounded-2xl flex items-center justify-between ${getProviderStatusColor(stats?.openaiStatus)}`}>
            <div>
              <span className="text-[9px] font-bold uppercase tracking-wider block opacity-70">OpenAI API</span>
              <strong className="text-sm font-bold tracking-wider">{stats?.openaiStatus}</strong>
            </div>
            <Cpu className="w-5 h-5 shrink-0 opacity-80" />
          </div>

          <div className={`p-4 border rounded-2xl flex items-center justify-between ${getProviderStatusColor(stats?.groqStatus)}`}>
            <div>
              <span className="text-[9px] font-bold uppercase tracking-wider block opacity-70">Groq Llama 3 API</span>
              <strong className="text-sm font-bold tracking-wider">{stats?.groqStatus}</strong>
            </div>
            <Cpu className="w-5 h-5 shrink-0 opacity-80" />
          </div>

          <div className={`p-4 border rounded-2xl flex items-center justify-between ${getProviderStatusColor(stats?.mockStatus)}`}>
            <div>
              <span className="text-[9px] font-bold uppercase tracking-wider block opacity-70">Mock AI Service</span>
              <strong className="text-sm font-bold tracking-wider">{stats?.mockStatus}</strong>
            </div>
            <Cpu className="w-5 h-5 shrink-0 opacity-80" />
          </div>
        </div>
      </div>

      {/* Grid: Performance charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Request volume Line Chart */}
        <div className="bg-stone-900 border border-stone-850 p-6 rounded-3xl space-y-3">
          <h3 className="font-serif font-bold text-sm text-white">Request Load Telemetry</h3>
          <div className="h-56 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={volumeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                <XAxis dataKey="name" stroke="#6b7280" fontSize={8} tickLine={false} axisLine={false} />
                <YAxis stroke="#6b7280" fontSize={9} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#1c1917', border: '1px solid #2e2a24', borderRadius: '12px' }} />
                <Line type="monotone" dataKey="requests" stroke="#10b981" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Community usage bar chart */}
        <div className="bg-stone-900 border border-stone-850 p-6 rounded-3xl space-y-3">
          <h3 className="font-serif font-bold text-sm text-white">Queries Segmented by Sector</h3>
          <div className="h-56 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={communityUsageData} margin={{ left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                <XAxis dataKey="name" stroke="#6b7280" fontSize={8} tickLine={false} axisLine={false} />
                <YAxis stroke="#6b7280" fontSize={9} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#1c1917', border: '1px solid #2e2a24', borderRadius: '12px' }} />
                <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* AI Log audit list */}
      <div className="bg-stone-900 border border-stone-850 rounded-3xl overflow-hidden shadow-lg space-y-4 p-6">
        <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center border-b border-stone-850 pb-4">
          <div>
            <h3 className="font-serif font-bold text-lg text-white">AI Response Audit Log</h3>
            <p className="text-stone-500 text-xs mt-0.5">Real-time check on incoming prompt inputs and grounding diagnostics.</p>
          </div>

          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-stone-500 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search queries..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-stone-950 border border-stone-800 rounded-xl py-1.5 pl-9 pr-3 text-[11px] text-white outline-none focus:border-stone-700 w-48"
              />
            </div>

            {/* Filter */}
            <div className="flex items-center gap-1.5 bg-stone-950 border border-stone-800 px-3 py-1.5 rounded-xl text-[11px]">
              <Filter className="w-3.5 h-3.5 text-stone-500" />
              <select
                value={communityFilter}
                onChange={(e) => setCommunityFilter(e.target.value)}
                className="bg-transparent text-stone-300 outline-none border-none cursor-pointer"
              >
                <option value="" className="bg-stone-900">All Sectors</option>
                <option value="FARMER" className="bg-stone-900">Farmers</option>
                <option value="FISHERMAN" className="bg-stone-900">Fishermen</option>
                <option value="ARTISAN" className="bg-stone-900">Artisans</option>
                <option value="STREET_VENDOR" className="bg-stone-900">Street Vendors</option>
                <option value="RURAL_STUDENT" className="bg-stone-900">Rural Students</option>
              </select>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-semibold text-stone-400">
            <thead className="text-stone-500 uppercase tracking-widest text-[9px] border-b border-stone-850">
              <tr>
                <th className="pb-3">Time</th>
                <th className="pb-3">User</th>
                <th className="pb-3">Sector</th>
                <th className="pb-3">Query</th>
                <th className="pb-3">Status</th>
                <th className="pb-3">Language</th>
                <th className="pb-3">Confidence</th>
                <th className="pb-3">Latency</th>
                <th className="pb-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-850/60">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-stone-950/20 transition-colors">
                  <td className="py-3 whitespace-nowrap text-stone-500">
                    {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </td>
                  <td className="py-3 whitespace-nowrap font-bold text-stone-300">
                    {log.userName}
                    <span className="block text-[10px] font-normal text-stone-500">{log.userEmail}</span>
                  </td>
                  <td className={`py-3 whitespace-nowrap uppercase tracking-wider text-[10px] font-bold ${getCommunityLabelColor(log.community)}`}>
                    {log.community}
                  </td>
                  <td className="py-3 max-w-[200px] truncate text-stone-300 font-normal">{log.question}</td>
                  <td className="py-3 whitespace-nowrap">
                    <span className="px-2 py-0.5 rounded-full bg-emerald-950/80 text-emerald-400 border border-emerald-900/30 text-[9px] font-bold uppercase tracking-wider">
                      {log.status}
                    </span>
                  </td>
                  <td className="py-3 whitespace-nowrap uppercase text-stone-400">{log.language}</td>
                  <td className="py-3 whitespace-nowrap text-amber-500 font-bold">{(log.confidence * 100).toFixed(0)}%</td>
                  <td className="py-3 whitespace-nowrap text-stone-500">{log.responseTime}</td>
                  <td className="py-3 whitespace-nowrap text-center">
                    <button
                      onClick={() => setSelectedRecord(log)}
                      className="p-1.5 rounded-lg bg-stone-950 border border-stone-800 text-stone-400 hover:text-white transition-colors"
                      title="Inspect AI output"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Record Inspect Modal */}
      <AnimatePresence>
        {selectedRecord && (
          <div className="fixed inset-0 bg-stone-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-stone-900 border border-stone-800 rounded-3xl w-full max-w-2xl max-h-[85vh] overflow-y-auto shadow-2xl relative"
            >
              <button
                onClick={() => setSelectedRecord(null)}
                className="absolute right-4 top-4 p-1.5 rounded-lg bg-stone-950 border border-stone-850 text-stone-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="p-6 md:p-8 space-y-6">
                <div>
                  <h3 className="font-serif font-bold text-xl text-white">AI Diagnostic Inspector</h3>
                  <p className="text-[10px] text-stone-500 font-bold uppercase tracking-wider">Audit logs and prompt output data</p>
                </div>

                <div className="space-y-4">
                  {/* Grid details */}
                  <div className="grid grid-cols-2 gap-4 bg-stone-950 p-4 border border-stone-850 rounded-2xl text-xs">
                    <div>
                      <span className="text-[9px] font-bold text-stone-500 uppercase block mb-0.5">User Profile</span>
                      <strong className="text-white">{selectedRecord.userName}</strong>
                      <span className="block text-[10px] text-stone-500 font-normal">{selectedRecord.userEmail}</span>
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-stone-500 uppercase block mb-0.5">Target Context / Language</span>
                      <strong className="text-emerald-400 uppercase tracking-wider text-[10px]">{selectedRecord.community}</strong>
                      <span className="block text-[10px] text-stone-500 font-normal uppercase">Language: {selectedRecord.language}</span>
                    </div>
                  </div>

                  {/* Question */}
                  <div className="space-y-1">
                    <span className="text-[9px] font-bold text-stone-500 uppercase tracking-widest">User Question Prompt</span>
                    <div className="p-3 bg-stone-950/60 border border-stone-850 rounded-xl text-xs text-stone-200 font-normal italic">
                      &ldquo;{selectedRecord.question}&rdquo;
                    </div>
                  </div>

                  {/* AI Response */}
                  <div className="space-y-1">
                    <span className="text-[9px] font-bold text-stone-500 uppercase tracking-widest">Structured AI Response</span>
                    <div className="p-4 bg-stone-950 border border-stone-850 rounded-xl space-y-3">
                      <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                        <Sparkles className="w-3.5 h-3.5" />
                        NOVA Decision Support Recommendations
                      </div>
                      <p className="text-stone-300 text-xs font-normal leading-relaxed">{selectedRecord.response}</p>
                    </div>
                  </div>

                  {/* Telemetry info */}
                  <div className="grid grid-cols-3 gap-4 text-center border-t border-stone-800 pt-4 text-xs font-bold uppercase tracking-wider text-stone-400">
                    <div>
                      <span className="text-[8px] text-stone-600 block mb-0.5">Confidence Score</span>
                      <span className="text-amber-500 font-bold">{(selectedRecord.confidence * 100).toFixed(0)}% Match</span>
                    </div>
                    <div>
                      <span className="text-[8px] text-stone-600 block mb-0.5">Response Latency</span>
                      <span className="text-stone-300">{selectedRecord.responseTime}</span>
                    </div>
                    <div>
                      <span className="text-[8px] text-stone-600 block mb-0.5">Status Check</span>
                      <span className="text-emerald-400">SUCCESS</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminAiMonitoring;
