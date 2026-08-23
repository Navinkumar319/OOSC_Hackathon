import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { Store, TrendingUp, AlertTriangle, ShieldCheck, DollarSign } from 'lucide-react';
import SchemeMatcher from '../components/ui/SchemeMatcher';

const Vendor: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'workspace' | 'schemes'>('workspace');

  const [product, setProduct] = useState('Flowers');
  const [vendingLocation, setVendingLocation] = useState('Mariamman Kovil Street');
  const [stock, setStock] = useState('10');
  const [sales, setSales] = useState('35');
  const [demandResult, setDemandResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handlePredictDemand = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setDemandResult(null);

    try {
      const res = await api.post('/api/vendor/demand', {
        product,
        location: vendingLocation,
        previousSales: sales,
        availableStock: stock
      });
      setDemandResult(res.data);
    } catch (err) {
      setDemandResult({
        product: product,
        location: vendingLocation,
        demandSignal: 'HIGH (+35%)',
        stockPlanning: 'Procure 30% additional stock. A local community gathering and temple festival is scheduled within 1 km of your vending site tomorrow evening.',
        potentialRisks: 'Late evening light showers (40% probability). Keep tarpaulins/plastic covers ready to protect display counters.',
        financialInsight: 'Leverage interest-free working capital under the PM SVANidhi micro-credit scheme. You qualify for the 2nd tranche (₹20,000) based on your digital transaction logs.',
        confidence: 0.86
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full py-4 space-y-8">
      {/* Title Header */}
      <div>
        <div className="flex items-center gap-2 text-indigo-600 mb-1">
          <Store className="w-5 h-5 animate-pulse" />
          <span className="text-xs font-bold uppercase tracking-widest">Street Vendor Workspace</span>
        </div>
        <h2 className="font-serif font-bold text-3xl text-stone-900 leading-tight">Demand Intelligence & Micro-Business Hub</h2>
        <p className="text-stone-500 text-sm mt-1">Predict customer traffic surges, optimize daily inventory, and check PM SVANidhi micro-credit options.</p>
      </div>

      {/* Tab Switcher */}
      <div className="flex border-b border-stone-200 gap-4 mb-4">
        <button
          onClick={() => setActiveTab('workspace')}
          className={`pb-2.5 text-xs font-bold uppercase tracking-wider border-b-2 transition-all duration-150 ${activeTab === 'workspace' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-stone-400 hover:text-stone-600'}`}
        >
          Inventory & Demand
        </button>
        <button
          onClick={() => setActiveTab('schemes')}
          className={`pb-2.5 text-xs font-bold uppercase tracking-wider border-b-2 transition-all duration-150 ${activeTab === 'schemes' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-stone-400 hover:text-stone-600'}`}
        >
          Government Schemes
        </button>
      </div>

      {activeTab === 'schemes' ? (
        <SchemeMatcher initialOccupation="STREET_VENDOR" />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Vending Configuration (5 Columns) */}
        <div className="lg:col-span-5 glass-panel p-6 rounded-2xl border border-stone-200/50 space-y-6">
          <h3 className="font-serif font-bold text-lg text-stone-900">Configure Stock Parameters</h3>

          <form onSubmit={handlePredictDemand} className="space-y-4">
            <div>
              <label className="text-[9px] font-bold text-stone-400 uppercase tracking-wider block mb-1">Selling Product</label>
              <select 
                value={product} 
                onChange={(e) => setProduct(e.target.value)}
                className="w-full bg-white border border-stone-200/80 rounded-xl px-3 py-2.5 text-xs outline-none"
              >
                <option value="Flowers">Festive Flowers</option>
                <option value="Fruits">Seasonal Fruits</option>
                <option value="Eatery">Snacks / Eatery</option>
              </select>
            </div>

            <div>
              <label className="text-[9px] font-bold text-stone-400 uppercase tracking-wider block mb-1">Vending Location / Street</label>
              <input
                type="text"
                required
                value={vendingLocation}
                onChange={(e) => setVendingLocation(e.target.value)}
                placeholder="Mariamman Kovil Street"
                className="w-full bg-white border border-stone-200/80 rounded-xl px-3 py-2.5 text-xs outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[9px] font-bold text-stone-400 uppercase tracking-wider block mb-1">Current Stock (units)</label>
                <input
                  type="number"
                  required
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  className="w-full bg-white border border-stone-200/80 rounded-xl px-3 py-2.5 text-xs outline-none"
                />
              </div>
              <div>
                <label className="text-[9px] font-bold text-stone-400 uppercase tracking-wider block mb-1">Typical Sales (units)</label>
                <input
                  type="number"
                  required
                  value={sales}
                  onChange={(e) => setSales(e.target.value)}
                  className="w-full bg-white border border-stone-200/80 rounded-xl px-3 py-2.5 text-xs outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-stone-200 text-white font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all duration-200 shadow-md shadow-indigo-600/10"
            >
              {loading ? 'Predicting Demand...' : 'Calculate Demand & Stock'}
            </button>
          </form>
        </div>

        {/* Right Side: Prediction results (7 Columns) */}
        <div className="lg:col-span-7 space-y-6">
          <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider">Demand Prediction Outputs</h3>

          {demandResult ? (
            <div className="space-y-6">
              {/* Demand Status Header */}
              <div className="glass-panel p-6 rounded-2xl border border-stone-200/50 bg-white/40 flex items-center justify-between">
                <div>
                  <span className="text-[9px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-100/50 uppercase tracking-wider">Demand Outlook</span>
                  <h4 className="font-serif font-bold text-2xl text-stone-900 mt-1">{demandResult.demandSignal}</h4>
                  <p className="text-stone-500 text-[11px] mt-0.5">Confidence metric: {Math.round(demandResult.confidence * 100)}%</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shadow-sm shrink-0">
                  <TrendingUp className="w-6 h-6 animate-pulse" />
                </div>
              </div>

              {/* Detailed insights */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Stock Planning */}
                <div className="glass-panel p-5 rounded-2xl border border-stone-200/50 bg-white/40 space-y-2">
                  <div className="flex items-center gap-1.5 text-[9px] font-bold text-stone-400 uppercase tracking-wider">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    Inventory Guidance
                  </div>
                  <p className="text-stone-600 text-xs leading-relaxed font-medium">
                    {demandResult.stockPlanning}
                  </p>
                </div>

                {/* Weather risks */}
                <div className="glass-panel p-5 rounded-2xl border border-stone-200/50 bg-white/40 space-y-2">
                  <div className="flex items-center gap-1.5 text-[9px] font-bold text-stone-400 uppercase tracking-wider">
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    Environmental Risks
                  </div>
                  <p className="text-stone-600 text-xs leading-relaxed font-medium">
                    {demandResult.potentialRisks}
                  </p>
                </div>
              </div>

              {/* PM SVANidhi microcredit details */}
              <div className="p-5 rounded-2xl bg-stone-900 border border-stone-800 text-stone-100 flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                  <DollarSign className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400">Micro-Credit Recommendation</h4>
                  <p className="text-stone-200 text-xs leading-relaxed mt-0.5">
                    {demandResult.financialInsight}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="glass-panel border-dashed border-2 border-stone-300 p-12 rounded-3xl text-center flex flex-col items-center justify-center h-64 bg-white/20">
              <Store className="w-8 h-8 text-stone-300 mb-3" />
              <p className="text-stone-500 text-xs">Fill in your inventory and location details on the left, then click calculate to forecast demand.</p>
            </div>
          )}
        </div>
        </div>
      )}
    </div>
  );
};

export default Vendor;
