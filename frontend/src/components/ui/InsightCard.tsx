import React from 'react';
import { ShieldAlert, CheckCircle, Info } from 'lucide-react';

interface InsightCardProps {
  title: string;
  category?: string;
  content: string;
  riskLevel?: 'SAFE' | 'CAUTION' | 'HIGH RISK' | string;
  source?: string;
  updatedAt?: string;
  onClick?: () => void;
}

const InsightCard: React.FC<InsightCardProps> = ({
  title,
  category,
  content,
  riskLevel = 'SAFE',
  source,
  updatedAt,
  onClick
}) => {
  const getRiskStyles = () => {
    switch (riskLevel) {
      case 'HIGH RISK':
        return {
          bg: 'bg-red-50/50 border-red-200/50',
          text: 'text-red-700',
          icon: ShieldAlert,
          dot: 'bg-red-500'
        };
      case 'CAUTION':
        return {
          bg: 'bg-amber-50/50 border-amber-200/50',
          text: 'text-amber-700',
          icon: ShieldAlert,
          dot: 'bg-amber-500'
        };
      case 'SAFE':
      default:
        return {
          bg: 'bg-emerald-50/50 border-emerald-200/50',
          text: 'text-emerald-700',
          icon: CheckCircle,
          dot: 'bg-emerald-500'
        };
    }
  };

  const styles = getRiskStyles();
  const Icon = styles.icon;

  return (
    <div
      onClick={onClick}
      className={`glass-panel p-5 rounded-2xl border border-stone-200/50 ${onClick ? 'hover:border-emerald-300 hover:shadow-md hover:shadow-stone-200/20 cursor-pointer' : ''} transition-all duration-300 flex flex-col justify-between`}
    >
      <div>
        {/* Header: Category & Risk tag */}
        <div className="flex items-center justify-between mb-3.5">
          {category && (
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-lg border border-emerald-100/50">
              {category}
            </span>
          )}

          <div className={`flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg border text-[10px] font-bold uppercase tracking-wider ${styles.bg} ${styles.text}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${styles.dot} ${riskLevel !== 'SAFE' ? 'animate-pulse' : ''}`} />
            {riskLevel}
          </div>
        </div>

        {/* Title */}
        <h3 className="font-serif font-bold text-stone-900 text-lg mb-2 leading-tight">
          {title}
        </h3>

        {/* Content body */}
        <p className="text-stone-600 text-xs leading-relaxed mb-4">
          {content}
        </p>
      </div>

      {/* Footer: Source info */}
      {(source || updatedAt) && (
        <div className="flex items-center justify-between pt-3 border-t border-stone-200/30 text-[10px] text-stone-400 font-medium">
          {source && <span className="truncate max-w-[70%]">Source: {source}</span>}
          {updatedAt && <span>{updatedAt}</span>}
        </div>
      )}
    </div>
  );
};

export default InsightCard;
