import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import api from '../services/api';
import { 
  Sprout, 
  Waves, 
  Scissors, 
  Store, 
  GraduationCap, 
  Accessibility, 
  Search, 
  Flame 
} from 'lucide-react';
import { motion } from 'framer-motion';

const Communities: React.FC = () => {
  const { user, updateUserContext } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleSelectWorkspace = async (type: string, path: string) => {
    try {
      // Update community type on database
      await api.put('/api/user/profile-update', { communityType: type });
      updateUserContext({ communityType: type as any });
      // Navigate to the module workspace
      navigate(path);
    } catch (e) {
      // Fallback redirection if API isn't responding
      navigate(path);
    }
  };

  const communityCards = [
    {
      type: 'FARMER',
      path: '/farmer',
      title: t('communities.farmer'),
      desc: t('communities.farmer_desc'),
      challenges: 'Crop diseases, unpredictable weather, price drops.',
      ai: 'Vision diagnostics, weather-risk mapping, Mandi alerts.',
      icon: Sprout,
      color: 'border-emerald-200 hover:border-emerald-400 bg-emerald-50/15'
    },
    {
      type: 'FISHERMAN',
      path: '/fisherman',
      title: t('communities.fisherman'),
      desc: t('communities.fisherman_desc'),
      challenges: 'High wave surges, border zones, catch pricing volatility.',
      ai: 'Swell warnings, safety alerts, INCOIS integration layout.',
      icon: Waves,
      color: 'border-blue-200 hover:border-blue-400 bg-blue-50/15'
    },
    {
      type: 'ARTISAN',
      path: '/artisan',
      title: t('communities.artisan'),
      desc: t('communities.artisan_desc'),
      challenges: 'Lack of marketing, middle-men exploitation, poor pricing.',
      ai: 'SEO catalog writer, marketing prompts, fair-price models.',
      icon: Scissors,
      color: 'border-amber-200 hover:border-amber-400 bg-amber-50/15'
    },
    {
      type: 'STREET_VENDOR',
      path: '/vendor',
      title: t('communities.vendor'),
      desc: t('communities.vendor_desc'),
      challenges: 'Spoilage, shifting locations, capital shortages.',
      ai: 'Demand forecasting, event trackers, SVANidhi support.',
      icon: Store,
      color: 'border-indigo-200 hover:border-indigo-400 bg-indigo-50/15'
    },
    {
      type: 'RURAL_STUDENT',
      path: '/education',
      title: t('communities.student'),
      desc: t('communities.student_desc'),
      challenges: 'Language barriers, complex teaching, weak foundation.',
      ai: 'Bilingual explanations, real-world examples, quizzes.',
      icon: GraduationCap,
      color: 'border-violet-200 hover:border-violet-400 bg-violet-50/15'
    },
    {
      type: 'PERSON_WITH_DISABILITY',
      path: '/accessibility',
      title: t('communities.pwd'),
      desc: t('communities.pwd_desc'),
      challenges: 'Inaccessible digital portals, complicated text guides.',
      ai: 'Text simplification, WCAG layouts, voice navigations.',
      icon: Accessibility,
      color: 'border-red-200 hover:border-red-400 bg-red-50/15'
    },
    {
      type: 'CITIZEN',
      path: '/services',
      title: t('communities.citizen'),
      desc: t('communities.citizen_desc'),
      challenges: 'Complicated paperwork, unknown scheme eligibilities.',
      ai: 'Conversational scheme match, document checkers.',
      icon: Search,
      color: 'border-stone-200 hover:border-stone-400 bg-stone-50/30'
    },
    {
      type: 'CLIMATE_AFFECTED',
      path: '/climate',
      title: t('communities.climate'),
      desc: t('communities.climate_desc'),
      challenges: 'Extreme heatwaves, localized flash floods, loss of stock.',
      ai: 'Disaster checklists, preparedness plans, local alerts.',
      icon: Flame,
      color: 'border-orange-200 hover:border-orange-400 bg-orange-50/15'
    }
  ];

  return (
    <div className="w-full py-4">
      {/* Title Header */}
      <div className="mb-8">
        <h2 className="font-serif font-bold text-3xl text-stone-900 tracking-tight mb-2">
          {t('communities.heading')}
        </h2>
        <p className="text-stone-500 text-sm max-w-xl">
          {t('communities.subheading')}
        </p>
      </div>

      {/* Grid of Selection Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {communityCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.type}
              onClick={() => handleSelectWorkspace(card.type, card.path)}
              className={`glass-panel border p-6 rounded-2xl cursor-pointer hover:shadow-lg transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 ${card.color}`}
            >
              <div>
                {/* Icon Header */}
                <div className="w-10 h-10 rounded-xl bg-white border border-stone-100 flex items-center justify-center shadow-sm mb-4 text-stone-700">
                  <Icon className="w-5 h-5" />
                </div>

                <h3 className="font-serif font-bold text-lg text-stone-900 mb-2 leading-tight">
                  {card.title}
                </h3>
                
                <p className="text-stone-500 text-[11px] leading-relaxed mb-4">
                  {card.desc}
                </p>
              </div>

              {/* Scope details */}
              <div className="pt-4 border-t border-stone-200/20 text-[10px] space-y-1">
                <p className="text-stone-500"><strong className="text-stone-700 uppercase">Challenges:</strong> {card.challenges}</p>
                <p className="text-stone-500"><strong className="text-stone-700 uppercase">AI Features:</strong> {card.ai}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Communities;
