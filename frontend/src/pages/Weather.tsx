import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { 
  Search, 
  MapPin, 
  Wind, 
  Droplets, 
  CloudRain, 
  Sun, 
  Cloud, 
  AlertTriangle, 
  CheckCircle2, 
  Sparkles, 
  RefreshCw,
  Thermometer,
  CloudSun
} from 'lucide-react';
import { motion } from 'framer-motion';

const Weather: React.FC = () => {
  const { user } = useAuth();
  const [location, setLocation] = useState(user?.location || 'Madurai');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentWeather, setCurrentWeather] = useState<any>(null);
  const [forecast, setForecast] = useState<any[]>([]);
  const [advisory, setAdvisory] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchWeatherData = async (searchLoc: string) => {
    setLoading(true);
    setError(null);
    try {
      // Fetch current, forecast and advisory in parallel
      const [currentRes, forecastRes, advisoryRes] = await Promise.all([
        api.get('/api/weather/current', { params: { location: searchLoc } }),
        api.get('/api/weather/forecast', { params: { location: searchLoc } }),
        api.post('/api/weather/insight', null, { params: { location: searchLoc } })
      ]);

      setCurrentWeather(currentRes.data);
      setForecast(forecastRes.data);
      setAdvisory(advisoryRes.data);
      setLocation(searchLoc);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch weather data. Please try another location.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchWeatherData(location);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      fetchWeatherData(searchQuery.trim());
    }
  };

  const handleRefresh = () => {
    setRefreshing(true);
    fetchWeatherData(location);
  };

  // Get Weather Condition Icon
  const getWeatherIcon = (condition: string) => {
    const cond = condition.toLowerCase();
    if (cond.includes('clear') || cond.includes('sun')) {
      return <Sun className="w-10 h-10 text-amber-500" />;
    }
    if (cond.includes('rain') || cond.includes('shower') || cond.includes('drizzle')) {
      return <CloudRain className="w-10 h-10 text-blue-400" />;
    }
    if (cond.includes('cloud')) {
      return <CloudSun className="w-10 h-10 text-stone-400" />;
    }
    return <Cloud className="w-10 h-10 text-stone-500" />;
  };

  // Advisory Style mapping
  const getRiskBannerStyle = (riskLevel: string) => {
    switch (riskLevel?.toUpperCase()) {
      case 'HIGH RISK':
        return 'bg-red-950/20 border-red-900/30 text-red-400';
      case 'CAUTION':
        return 'bg-amber-950/20 border-amber-900/30 text-amber-500';
      case 'SAFE':
      default:
        return 'bg-emerald-950/20 border-emerald-900/30 text-emerald-400';
    }
  };

  const getRiskIcon = (riskLevel: string) => {
    switch (riskLevel?.toUpperCase()) {
      case 'HIGH RISK':
        return <AlertTriangle className="w-5 h-5 text-red-500 shrink-0" />;
      case 'CAUTION':
        return <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />;
      case 'SAFE':
      default:
        return <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />;
    }
  };

  const getAdvisoryTitle = () => {
    switch (user?.communityType) {
      case 'FARMER': return 'Agri-Weather Advisory';
      case 'FISHERMAN': return 'Marine Weather Advisory';
      case 'ARTISAN': return 'Artisan Weather Advisory';
      case 'STREET_VENDOR': return 'Vendor Weather Advisory';
      case 'RURAL_STUDENT': return 'School & Education Weather Advisory';
      case 'PERSON_WITH_DISABILITY': return 'Accessibility Weather Advisory';
      case 'CLIMATE_AFFECTED': return 'Climate Alert & Advisory';
      case 'CITIZEN': return 'Citizen Weather Advisory';
      default: return 'Weather Advisory';
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="font-serif font-bold text-3xl text-stone-900 tracking-tight">Weather Forecast & Advisories</h2>
          <p className="text-stone-500 text-sm mt-1">Real-time localized parameters and community-specific AI climate advice.</p>
        </div>
        
        {/* Search & Refresh Actions */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          <form onSubmit={handleSearchSubmit} className="relative flex-1 md:flex-none">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search city/location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full md:w-60 bg-white border border-stone-200 rounded-xl py-2 pl-10 pr-4 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
            />
          </form>
          <button
            onClick={handleRefresh}
            disabled={refreshing || loading}
            className="p-2.5 bg-white border border-stone-200 text-stone-600 hover:text-stone-900 rounded-xl hover:bg-stone-50 disabled:opacity-40 transition-colors"
            title="Refresh weather"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-2xl text-sm font-medium flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 shrink-0" />
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex flex-col items-center justify-center min-h-[400px]">
          <div className="w-8 h-8 border-4 border-stone-200 border-t-emerald-600 rounded-full animate-spin"></div>
          <p className="text-stone-500 text-xs mt-3 font-semibold uppercase tracking-wider">Loading local forecast...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Panel: Current Weather Stats + Community Advisory (7 Columns) */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Primary Current Card */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white border border-stone-200/80 rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-sm"
            >
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-stone-500 text-xs font-bold uppercase tracking-widest">
                    <MapPin className="w-4 h-4 text-emerald-600" />
                    <span>{location}</span>
                  </div>
                  <h3 className="text-5xl font-extrabold text-stone-950 tracking-tight pt-2">
                    {currentWeather?.temperature?.toFixed(1)}°C
                  </h3>
                  <p className="text-stone-600 text-sm font-semibold pt-1">
                    {currentWeather?.condition}
                  </p>
                </div>
                <div className="p-4 bg-stone-50 border border-stone-100 rounded-2xl">
                  {getWeatherIcon(currentWeather?.condition || '')}
                </div>
              </div>

              {/* 4-Column Stat Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 mt-8 pt-6 border-t border-stone-100">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-stone-400 text-[10px] font-bold uppercase tracking-wider">
                    <Droplets className="w-3.5 h-3.5" />
                    <span>Humidity</span>
                  </div>
                  <strong className="text-stone-850 text-base font-bold">{currentWeather?.humidity}%</strong>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-stone-400 text-[10px] font-bold uppercase tracking-wider">
                    <Wind className="w-3.5 h-3.5" />
                    <span>Wind Speed</span>
                  </div>
                  <strong className="text-stone-850 text-base font-bold">{currentWeather?.windSpeed} km/h</strong>
                </div>

                <div className="space-y-1 col-span-2 sm:col-span-1">
                  <div className="flex items-center gap-1.5 text-stone-400 text-[10px] font-bold uppercase tracking-wider">
                    <CloudRain className="w-3.5 h-3.5" />
                    <span>Precipitation Prob</span>
                  </div>
                  <strong className="text-stone-850 text-base font-bold">{currentWeather?.rainfallProbability}%</strong>
                </div>
              </div>
            </motion.div>

            {/* AI Community Advisory Insights widget */}
            {advisory && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white border border-stone-200/80 rounded-3xl p-6 md:p-8 space-y-5 shadow-sm"
              >
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div className="space-y-1">
                    <span className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      Sector-Tailored Climate Support
                    </span>
                    <h3 className="font-serif font-bold text-xl text-stone-900">{getAdvisoryTitle()}</h3>
                  </div>
                  {/* Risk Badge */}
                  <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-[10px] font-bold uppercase tracking-wider ${getRiskBannerStyle(advisory.riskLevel)}`}>
                    {getRiskIcon(advisory.riskLevel)}
                    {advisory.riskLevel}
                  </span>
                </div>

                <div className="p-5 bg-stone-50 border border-stone-150 rounded-2xl text-stone-700 text-sm font-medium leading-relaxed">
                  {advisory.aiInsight}
                </div>

                <div className="flex items-center gap-1.5 text-[10px] text-stone-400 font-semibold tracking-wider uppercase">
                  <span>Source: {advisory.source}</span>
                </div>
              </motion.div>
            )}
          </div>

          {/* Right Panel: 7-Day Forecast (5 Columns) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-stone-200/80 rounded-3xl p-6 shadow-sm space-y-6">
              <h3 className="font-serif font-bold text-lg text-stone-900">7-Day Forecast</h3>
              
              <div className="divide-y divide-stone-100/60">
                {forecast.map((day, idx) => (
                  <div key={idx} className="flex justify-between items-center py-3.5 first:pt-0 last:pb-0">
                    <div className="w-24">
                      <strong className="text-stone-850 text-sm font-bold block">{day.day}</strong>
                      <span className="text-stone-400 text-[10px] font-semibold">{day.date}</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="p-1.5 bg-stone-50 border border-stone-100 rounded-lg">
                        {getWeatherIcon(day.condition)}
                      </div>
                      <span className="text-stone-600 text-xs font-medium w-24 truncate">{day.condition}</span>
                    </div>

                    <div className="text-right">
                      <div className="text-stone-900 text-sm font-bold">
                        {day.tempMax?.toFixed(0)}° / {day.tempMin?.toFixed(0)}°
                      </div>
                      <span className="text-blue-500 text-[10px] font-bold uppercase tracking-wider block">
                        {day.rainfallProb}% Rain
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      )}
    </div>
  );
};

export default Weather;
