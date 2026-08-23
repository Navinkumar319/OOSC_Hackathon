import React, { useEffect, useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import { animate } from 'framer-motion';

interface MetricCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  description: string;
  color?: 'emerald' | 'stone' | 'amber' | 'blue';
  suffix?: string;
}

const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  icon: Icon,
  description,
  color = 'emerald',
  suffix = ''
}) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    // Animate number from 0 to target value on mount
    const controls = animate(0, value, {
      duration: 1.5,
      ease: 'easeOut',
      onUpdate: (latest) => setDisplayValue(Math.round(latest))
    });
    return () => controls.stop();
  }, [value]);

  const getColorStyles = () => {
    switch (color) {
      case 'amber':
        return {
          iconBg: 'bg-amber-50 text-amber-600 border-amber-100',
          text: 'text-amber-600'
        };
      case 'blue':
        return {
          iconBg: 'bg-blue-50 text-blue-600 border-blue-100',
          text: 'text-blue-600'
        };
      case 'stone':
        return {
          iconBg: 'bg-stone-50 text-stone-600 border-stone-100',
          text: 'text-stone-700'
        };
      case 'emerald':
      default:
        return {
          iconBg: 'bg-emerald-50 text-emerald-600 border-emerald-100',
          text: 'text-emerald-600'
        };
    }
  };

  const styles = getColorStyles();

  return (
    <div className="glass-panel p-6 rounded-2xl border border-stone-200/50 flex items-center justify-between shadow-sm shadow-stone-100 hover:border-emerald-300 transition-all duration-300">
      <div className="flex-1 min-w-0">
        {/* Title */}
        <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block mb-1">
          {title}
        </span>

        {/* Counter Value */}
        <h2 className="font-serif font-bold text-3xl text-stone-900 tracking-tight leading-none mb-2">
          {displayValue.toLocaleString()}{suffix}
        </h2>

        {/* Description */}
        <p className="text-[11px] text-stone-500 font-medium truncate">
          {description}
        </p>
      </div>

      {/* Icon Wrapper */}
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center border shadow-sm ${styles.iconBg}`}>
        <Icon className="w-5 h-5" />
      </div>
    </div>
  );
};

export default MetricCard;
