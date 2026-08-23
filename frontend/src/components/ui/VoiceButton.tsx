import React from 'react';
import { Mic, Square, Loader2, Volume2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface VoiceButtonProps {
  state: 'IDLE' | 'LISTENING' | 'PROCESSING' | 'SPEAKING';
  onClick: () => void;
  language?: string;
}

const VoiceButton: React.FC<VoiceButtonProps> = ({ state, onClick, language = 'en' }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-2">
      <div className="relative">
        {/* Pulsing Waveform Rings around the Button when listening */}
        {state === 'LISTENING' && (
          <>
            <motion.span
              className="absolute inset-0 rounded-full bg-emerald-500/20"
              initial={{ scale: 1, opacity: 0.8 }}
              animate={{ scale: 1.8, opacity: 0 }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeOut' }}
            />
            <motion.span
              className="absolute inset-0 rounded-full bg-emerald-500/10"
              initial={{ scale: 1, opacity: 0.6 }}
              animate={{ scale: 2.4, opacity: 0 }}
              transition={{ repeat: Infinity, duration: 2, ease: 'easeOut', delay: 0.5 }}
            />
          </>
        )}

        <button
          onClick={onClick}
          className={`
            w-16 h-16 rounded-full flex items-center justify-center border transition-all duration-300 relative z-10 shadow-lg
            ${state === 'LISTENING' ? 'bg-red-500 border-red-400 text-white shadow-red-500/25' : ''}
            ${state === 'PROCESSING' ? 'bg-amber-100 border-amber-200 text-amber-600' : ''}
            ${state === 'SPEAKING' ? 'bg-emerald-600 border-emerald-500 text-white shadow-emerald-600/20' : ''}
            ${state === 'IDLE' ? 'bg-white border-stone-200 text-stone-600 hover:border-emerald-500 hover:text-emerald-600 shadow-stone-100' : ''}
          `}
        >
          {state === 'IDLE' && <Mic className="w-6 h-6" />}
          {state === 'LISTENING' && <Square className="w-6 h-6 animate-pulse" />}
          {state === 'PROCESSING' && <Loader2 className="w-6 h-6 animate-spin" />}
          {state === 'SPEAKING' && <Volume2 className="w-6 h-6" />}
        </button>
      </div>

      {/* Dynamic State Text Label */}
      <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 mt-1">
        {state === 'IDLE' && (language === 'ta' ? 'குரல் உதவி' : 'Speak')}
        {state === 'LISTENING' && (language === 'ta' ? 'கேட்கிறது...' : 'Listening...')}
        {state === 'PROCESSING' && (language === 'ta' ? 'பகுப்பாய்வு செய்கிறது...' : 'Processing...')}
        {state === 'SPEAKING' && (language === 'ta' ? 'பேசுகிறது...' : 'Speaking...')}
      </span>

      {/* Visual Waveform Bar Graph when listening */}
      {state === 'LISTENING' && (
        <div className="flex items-center gap-0.5 h-4 mt-1">
          {[0.6, 1.2, 0.4, 1.5, 0.8, 1.1, 0.5, 1.4, 0.7].map((h, i) => (
            <motion.div
              key={i}
              className="w-0.75 bg-red-500 rounded-full"
              initial={{ height: 4 }}
              animate={{ height: [4, 16 * h, 4] }}
              transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.05 }}
            />
          ))}
        </div>
      )}

      {/* Speaking Soundwaves */}
      {state === 'SPEAKING' && (
        <div className="flex items-center gap-0.5 h-4 mt-1">
          {[0.5, 0.9, 0.4, 1.1, 0.6, 0.8, 0.3].map((h, i) => (
            <motion.div
              key={i}
              className="w-0.75 bg-emerald-600 rounded-full"
              initial={{ height: 4 }}
              animate={{ height: [4, 12 * h, 4] }}
              transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.08 }}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default VoiceButton;
