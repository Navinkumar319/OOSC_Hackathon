import React from 'react';
import { Sparkles, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface RecommendationCardProps {
  title: string;
  category: string;
  summary: string;
  recommendation: string;
  confidence: number;
  source?: string;
  onAction?: () => void;
  actionLabel?: string;
}

const RecommendationCard: React.FC<RecommendationCardProps> = ({
  title,
  category,
  summary,
  recommendation,
  confidence,
  source = 'NOVA AI',
  onAction,
  actionLabel = 'Take Action'
}) => {
  const percentConfidence = Math.round(confidence * 100);

  return (
    <div className="relative overflow-hidden bg-stone-900 text-stone-100 p-6 rounded-2xl border border-stone-800 shadow-xl shadow-stone-950/15">
      {/* Decorative Blob */}
      <div className="absolute top-0 right-0 w-36 h-36 bg-emerald-500/10 rounded-full filter blur-2xl -translate-y-12 translate-x-12" />

      {/* Header: AI badge and Category */}
      <div className="flex items-center justify-between mb-4 relative z-10">
        <div className="flex items-center gap-1.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-1 rounded-xl text-[10px] font-bold tracking-wider uppercase">
          <Sparkles className="w-3.5 h-3.5" />
          AI Recommendation
        </div>
        <span className="text-[10px] font-bold tracking-wider uppercase text-stone-400">
          {category}
        </span>
      </div>

      {/* Title */}
      <h3 className="font-serif font-bold text-xl text-white mb-2 leading-tight relative z-10">
        {title}
      </h3>

      {/* Summary */}
      <p className="text-stone-400 text-xs leading-relaxed mb-4 relative z-10">
        {summary}
      </p>

      {/* The Core Advice */}
      <div className="bg-white/5 border border-white/5 p-4 rounded-xl mb-4 relative z-10">
        <h4 className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 mb-1">Action Advice</h4>
        <p className="text-stone-200 text-xs font-medium leading-relaxed">
          {recommendation}
        </p>
      </div>

      {/* Confidence Bar */}
      <div className="mb-5 relative z-10">
        <div className="flex justify-between items-center text-[10px] font-bold text-stone-400 uppercase mb-1">
          <span>Confidence Indicator</span>
          <span className="text-emerald-400">{percentConfidence}%</span>
        </div>
        <div className="w-full bg-stone-800 h-1.5 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-emerald-500 rounded-full"
            initial={{ width: '0%' }}
            animate={{ width: `${percentConfidence}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* Footer: Source and Action button */}
      <div className="flex items-center justify-between relative z-10 pt-4 border-t border-stone-800/80">
        <span className="text-[9px] text-stone-500 font-medium">Source: {source}</span>
        {onAction && (
          <button
            onClick={onAction}
            className="flex items-center gap-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-3.5 py-1.5 rounded-xl text-xs transition-all duration-200 shadow-sm shadow-emerald-950/20"
          >
            {actionLabel}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
};

export default RecommendationCard;
