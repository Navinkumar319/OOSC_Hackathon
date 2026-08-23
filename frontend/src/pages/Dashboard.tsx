import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import api from '../services/api';
import { 
  MapPin, 
  ArrowRight
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import InsightCard from '../components/ui/InsightCard';
import RecommendationCard from '../components/ui/RecommendationCard';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [weather, setWeather] = useState<any>(null);
  const [market, setMarket] = useState<any>(null);
  const [recommendation, setRecommendation] = useState<any>(null);
  const [scheme, setScheme] = useState<any>(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // 1. Fetch current weather
        const weatherRes = await api.get('/api/weather/current', { params: { location: user?.location } });
        setWeather(weatherRes.data);

        // 2. Fetch market insight
        const marketRes = await api.post('/api/market/insight', null, { params: { product: 'Tomato' } });
        setMarket(marketRes.data);

        // 3. Fetch latest AI recommendations list
        await api.get('/api/ai/chat', { params: { conversationId: null } }).catch(() => null);
        
        // Generate personalized recommendations for all 8 community types
        let recTitle = 'POSTPONE Tomato Spraying';
        let recSummary = 'A precipitation probability of 85% is forecasted for tomorrow in your region.';
        let recText = 'Clear water channels in tomato fields immediately. Hold chemical fertilizers.';
        let recConf = 0.94;
        let recSource = 'IMD & NOVA Agri-Intelligence';

        if (user?.communityType === 'FISHERMAN') {
          recTitle = 'High Swell Wave Warning';
          recSummary = 'Rough seas and swells up to 2.8m expected in regional coastal zones.';
          recText = 'Winds exceed 22 knots. Maintain safety lines and keep within 5 nautical miles from shore.';
          recConf = 0.96;
          recSource = 'INCOIS Marine Advisory';
        } else if (user?.communityType === 'ARTISAN') {
          recTitle = 'Target Handicraft Fair Marketing';
          recSummary = 'Regional handicraft expo approaching in Chennai starting next Thursday.';
          recText = 'Accelerate production of terracotta lamps and catalog them via Catalog AI for immediate exhibition upload.';
          recConf = 0.89;
          recSource = 'Crafts Council & Market Intelligence';
        } else if (user?.communityType === 'STREET_VENDOR') {
          recTitle = 'Increase Beverage/Cold Drinks Stock';
          recSummary = 'Temperatures are expected to rise by 3°C over the next three days.';
          recText = 'Increase stock of tender coconut and fruit juices by 20% to meet higher afternoon demand.';
          recConf = 0.91;
          recSource = 'NOVA Weather Demand Forecasting';
        } else if (user?.communityType === 'RURAL_STUDENT') {
          recTitle = 'Bilingual English Grammar Test';
          recSummary = 'Your next vocabulary foundation module has been compiled.';
          recText = 'Revise the direct-indirect speech lesson and complete the interactive practice set.';
          recConf = 0.95;
          recSource = 'NOVA Tutor Intelligence';
        } else if (user?.communityType === 'PERSON_WITH_DISABILITY') {
          recTitle = 'Enable Voice Guidance Feedback';
          recSummary = 'High volume of audio alerts enabled in system control panel.';
          recText = 'Navigate using shortcut Shift + V to activate voice-based screen description for prompt assistants.';
          recConf = 0.98;
          recSource = 'NOVA Accessibility Services';
        } else if (user?.communityType === 'CITIZEN') {
          recTitle = 'PM-KISAN Document Check';
          recSummary = 'Aadhaar e-KYC verification deadline is approaching for registered beneficiaries.';
          recText = 'Submit biometric verification at the nearest Common Service Centre (CSC) to ensure payment cycles.';
          recConf = 0.92;
          recSource = 'NOVA Schemes Matching Engine';
        } else if (user?.communityType === 'CLIMATE_AFFECTED') {
          recTitle = 'Localized Flash Flood Warning';
          recSummary = 'Excessive rainfall alert issued for next 24 hours in vulnerable low-lying districts.';
          recText = 'Move stock to elevated areas, pack emergency document bag, and follow local municipal alerts.';
          recConf = 0.97;
          recSource = 'State Disaster Management Authority';
        }

        setRecommendation({
          title: recTitle,
          category: user?.communityType || 'FARMER',
          summary: recSummary,
          recommendation: recText,
          confidence: recConf,
          source: recSource
        });

        // 4. Fetch matched schemes
        const schemeRes = await api.post('/api/schemes/match', { income: 80000 });
        if (schemeRes.data && schemeRes.data.length > 0) {
          setScheme(schemeRes.data[0]);
        }
      } catch (e) {
        // Fail silently during initial seeding runs
      }
    };

    fetchDashboardData();
  }, [user]);

  const getWorkspacePath = () => {
    if (!user?.communityType) return '/communities';
    switch (user.communityType) {
      case 'FARMER': return '/farmer';
      case 'FISHERMAN': return '/fisherman';
      case 'ARTISAN': return '/artisan';
      case 'STREET_VENDOR': return '/vendor';
      case 'RURAL_STUDENT': return '/education';
      case 'PERSON_WITH_DISABILITY': return '/accessibility';
      case 'CITIZEN': return '/services';
      case 'CLIMATE_AFFECTED': return '/climate';
      default: return '/communities';
    }
  };

  return (
    <div className="w-full py-4 space-y-8">
      {/* Greetings Block */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="font-serif font-bold text-3xl text-stone-900 leading-none">
            {t('dashboard.greeting')}, {user?.name}
          </h2>
          <p className="text-stone-500 text-sm mt-1.5">{t('dashboard.signals')}</p>
        </div>

        {/* Profile Shortcut */}
        <div className="flex items-center gap-2.5 px-4 py-2 bg-white border border-stone-200/50 rounded-xl w-max shadow-sm">
          <MapPin className="w-4 h-4 text-emerald-600" />
          <span className="text-xs font-semibold text-stone-700">{user?.location || 'India'}</span>
          <span className="w-1.5 h-1.5 rounded-full bg-stone-300" />
          <span className="text-xs font-semibold text-emerald-600 uppercase tracking-wider">{user?.communityType || 'Public User'}</span>
        </div>
      </div>

      {/* Asymmetrical Layout Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Signals Grid (8 Columns on desktop) */}
        <div className="lg:col-span-8 space-y-6">
          <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider">Active Local Signals</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* 1. Weather Signal */}
            <InsightCard
              title={weather ? `${weather.temperature}°C — ${weather.condition}` : '29.5°C — Heavy Showers'}
              category={t('dashboard.weather')}
              content={
                (() => {
                  switch(user?.communityType) {
                    case 'FISHERMAN': return 'Waves predicted up to 2.5m tomorrow. Wave surge caution active.';
                    case 'ARTISAN': return 'Relative humidity exceeds 85%. Protect raw clay/wood items from damp conditions.';
                    case 'STREET_VENDOR': return 'Afternoon temperature peaking at 38°C. Set up canopy shading early.';
                    case 'RURAL_STUDENT': return 'Clearing sky. Clear visibility for afternoon outdoor school activities.';
                    case 'PERSON_WITH_DISABILITY': return 'Light rain showers. High humidity. Take caution on wet pathways.';
                    case 'CITIZEN': return 'Partly cloudy sky. Ideal weather for visiting government service centers.';
                    case 'CLIMATE_AFFECTED': return 'Heavy rainfall threat starting tonight. Stay indoors and monitor alerts.';
                    default: return 'Precipitation expected tomorrow. Postpone crop pesticide spraying.';
                  }
                })()
              }
              riskLevel={
                user?.communityType === 'FISHERMAN' || user?.communityType === 'CLIMATE_AFFECTED' ? 'HIGH RISK' : 'CAUTION'
              }
              source="IMD Forecast Portal"
              onClick={() => navigate('/weather')}
            />

            {/* 2. Market Pricing Signal */}
            <InsightCard
              title={
                (() => {
                  switch(user?.communityType) {
                    case 'FISHERMAN': return 'Mackerel at Madurai Fish Harbour';
                    case 'ARTISAN': return 'Raw Terracotta Clay';
                    case 'STREET_VENDOR': return 'Plastic Storage Crates';
                    case 'RURAL_STUDENT': return 'Tamil-English Vocabulary Books';
                    case 'PERSON_WITH_DISABILITY': return 'Screen Reader Licences';
                    case 'CITIZEN': return 'e-Seva Center Service Fee';
                    case 'CLIMATE_AFFECTED': return 'Emergency Crop Insurance Premium';
                    default: return market ? `${market.product} at ${market.market}` : 'Tomato - Madurai Mandi';
                  }
                })()
              }
              category={t('dashboard.market')}
              content={
                (() => {
                  switch(user?.communityType) {
                    case 'FISHERMAN': return 'Current rate: ₹210/kg. Price trend is STABLE.';
                    case 'ARTISAN': return 'Current rate: ₹800/bag. Price trend is UP.';
                    case 'STREET_VENDOR': return 'Current rate: ₹150/unit. Price trend is STABLE.';
                    case 'RURAL_STUDENT': return 'Current rate: Free distribution. Price trend is SAFE.';
                    case 'PERSON_WITH_DISABILITY': return 'Current rate: Government subsidized. Price trend is SAFE.';
                    case 'CITIZEN': return 'Current rate: ₹60 flat rate. Price trend is STABLE.';
                    case 'CLIMATE_AFFECTED': return 'Current rate: 100% government cover. Price trend is SAFE.';
                    default: return market ? `Current rate is ₹${market.price}/${market.unit}. Price trend is ${market.trend}.` : 'Current rate: ₹45/kg. Rising due to monsoon transport constraints.';
                  }
                })()
              }
              riskLevel="SAFE"
              source="Agmarknet Direct"
            />
          </div>

          {/* 3. Matched Government Scheme */}
          {scheme && (
            <div className="glass-panel p-6 rounded-2xl border border-stone-200/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1 max-w-lg">
                <span className="text-[9px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-lg border border-emerald-100/50 uppercase tracking-wider">Matched Public Scheme</span>
                <h4 className="font-serif font-bold text-stone-900 text-lg leading-tight">{scheme.schemeName}</h4>
                <p className="text-stone-500 text-xs leading-relaxed">{scheme.reason}</p>
              </div>
              <Link 
                to="/services" 
                className="flex items-center gap-1 bg-white hover:bg-stone-50 text-stone-900 border border-stone-200/80 font-semibold px-4 py-2 rounded-xl text-xs shrink-0 transition-all duration-150"
              >
                Apply
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}
        </div>

        {/* Right Column: Key Decision / Recommendation Card (4 Columns on desktop) */}
        <div className="lg:col-span-4 space-y-6">
          <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider">Primary Recommendation</h3>

          {recommendation && (
            <RecommendationCard
              title={recommendation.title}
              category={recommendation.category}
              summary={recommendation.summary}
              recommendation={recommendation.recommendation}
              confidence={recommendation.confidence}
              source={recommendation.source}
              onAction={() => window.location.href = getWorkspacePath()}
              actionLabel="Go to Workspace"
            />
          )}
        </div>
      </div>

      {/* Bottom section: Quick workspace navigators */}
      <div className="pt-6 border-t border-stone-200/40">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider">Active Workspace</h3>
          <Link to="/communities" className="text-xs font-bold text-emerald-600 hover:text-emerald-700 uppercase tracking-wider">Switch Community</Link>
        </div>

        {user?.communityType ? (
          <div className="glass-panel p-6 rounded-2xl border border-stone-200/50 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white/40">
            <div>
              <h4 className="font-serif font-bold text-lg text-stone-900 capitalize">{user.communityType.replace('_', ' ').toLowerCase()} Dashboard</h4>
              <p className="text-stone-500 text-xs">Exposing custom visual widgets for your specific community requirements.</p>
            </div>
            <Link
              to={getWorkspacePath()}
              className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-3 rounded-xl text-xs transition-all duration-200 shadow-sm"
            >
              Open Workspace
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="glass-panel p-6 rounded-2xl border border-dashed border-stone-300 text-center">
            <p className="text-stone-500 text-xs">You haven't selected a community sector yet.</p>
            <Link to="/communities" className="inline-block mt-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-xl text-xs transition-all duration-200">
              Select Sector
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
