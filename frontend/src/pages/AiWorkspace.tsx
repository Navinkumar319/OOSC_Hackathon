import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import api from '../services/api';
import { 
  Bot, 
  User as UserIcon, 
  Sparkles, 
  Volume2, 
  VolumeX, 
  CheckCircle,
  HelpCircle,
  AlertTriangle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import AIInput from '../components/ui/AIInput';
import VoiceButton from '../components/ui/VoiceButton';

interface Message {
  id: number;
  sender: 'USER' | 'AI';
  content: string;
}

const AiWorkspace: React.FC = () => {
  const { user } = useAuth();
  const { language, t } = useLanguage();
  const [searchParams] = useSearchParams();

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: 'AI',
      content: 'Hello! I am NOVA AI. How can I assist you with your decision-making today?'
    }
  ]);
  const [inputPlaceholder, setInputPlaceholder] = useState('');
  const [loading, setLoading] = useState(false);

  // AI Response metadata panel states
  const [signals, setSignals] = useState<string[]>(['No signals active']);
  const [sources, setSources] = useState<string[]>(['NOVA Core']);
  const [confidence, setConfidence] = useState<number>(0.85);
  const [recommendation, setRecommendation] = useState<string>('Type a query to receive a personalized decision recommendation.');

  // Voice Interaction states
  const [voiceState, setVoiceState] = useState<'IDLE' | 'LISTENING' | 'PROCESSING' | 'SPEAKING'>('IDLE');
  const [audioFeedback, setAudioFeedback] = useState<HTMLAudioElement | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);
  const [inputText, setInputText] = useState('');
  const recognitionRef = useRef<any>(null);
  const latestTranscriptRef = useRef('');

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    setInputPlaceholder(t('ai_workspace.placeholder'));
    
    // Auto-scroll chat to bottom on updates
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, t]);

  // Check if routed with voice mode trigger active
  useEffect(() => {
    if (searchParams.get('voice') === 'true') {
      handleVoiceTrigger();
    }
  }, [searchParams]);

  const handleSendMessage = async (text: string) => {
    setInputText('');
    setLoading(true);
    // Add user message
    const userMsgId = Date.now();
    setMessages(prev => [...prev, { id: userMsgId, sender: 'USER', content: text }]);

    try {
      const res = await api.post('/api/ai/chat', {
        message: text,
        communityType: user?.communityType,
        language: language,
        location: user?.location,
        context: {}
      });

      const aiResponse = res.data;
      
      // Update dialogue
      setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'AI', content: aiResponse.answer }]);

      // Update right intelligence signals panel
      if (aiResponse.signals && aiResponse.signals.length > 0) setSignals(aiResponse.signals);
      if (aiResponse.sources && aiResponse.sources.length > 0) setSources(aiResponse.sources);
      if (aiResponse.confidence) setConfidence(aiResponse.confidence);
      if (aiResponse.recommendation) setRecommendation(aiResponse.recommendation);

      // Play Voice response if voice triggers were active
      if (voiceState === 'PROCESSING') {
        setVoiceState('SPEAKING');
        if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel();
          const utterance = new SpeechSynthesisUtterance(aiResponse.answer);
          utterance.lang = (language as string) === 'ta' ? 'ta-IN' : 'en-US';
          utterance.rate = 1.0;
          utterance.onend = () => setVoiceState('IDLE');
          utterance.onerror = () => setVoiceState('IDLE');
          window.speechSynthesis.speak(utterance);
        } else {
          setVoiceState('IDLE');
        }
      }
    } catch (e) {
      setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'AI', content: 'Sorry, I am facing an issue connecting. Please try again.' }]);
      setVoiceState('IDLE');
    } finally {
      setLoading(false);
    }
  };

  const handleVoiceTrigger = async () => {
    if (voiceState === 'LISTENING') {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    } else {
      if (audioFeedback) {
        audioFeedback.pause();
      }
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }

      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (!SpeechRecognition) {
        alert("Speech recognition is not supported in this browser. Please use Google Chrome or Microsoft Edge.");
        return;
      }

      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = (language as string) === 'ta' ? 'ta-IN' : 'en-IN';

      recognition.onstart = () => {
        setVoiceState('LISTENING');
        setInputText('');
        latestTranscriptRef.current = '';
      };

      recognition.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((result: any) => result[0])
          .map((result: any) => result.transcript)
          .join('');
        setInputText(transcript);
        latestTranscriptRef.current = transcript;
      };

      recognition.onerror = (event: any) => {
        console.error("Speech recognition error", event);
        setVoiceState('IDLE');
      };

      recognition.onend = () => {
        const finalQuery = latestTranscriptRef.current.trim();
        if (finalQuery) {
          setVoiceState('PROCESSING');
          handleSendMessage(finalQuery);
        } else {
          setVoiceState('IDLE');
        }
      };

      recognitionRef.current = recognition;
      recognition.start();
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 py-4 h-[calc(100vh-140px)]">
      
      {/* 1. Left Panel: Context constraints (3 Columns) */}
      <div className="lg:col-span-3 flex flex-col justify-between glass-panel p-5 rounded-2xl border border-stone-200/50 h-full overflow-y-auto bg-white/40">
        <div>
          <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-4">Workspace Context</h3>
          
          <div className="space-y-4">
            <div>
              <label className="text-[9px] font-bold text-stone-400 uppercase tracking-wider block mb-1">Target Community</label>
              <div className="text-xs font-bold text-stone-900 bg-stone-100 rounded-lg px-3 py-2 uppercase tracking-wide">
                💼 {user?.communityType?.replace('_', ' ') || 'General Citizen'}
              </div>
            </div>

            <div>
              <label className="text-[9px] font-bold text-stone-400 uppercase tracking-wider block mb-1">Geographic Location</label>
              <div className="text-xs font-bold text-stone-900 bg-stone-100 rounded-lg px-3 py-2">
                📍 {user?.location || 'Tamil Nadu, India'}
              </div>
            </div>

            <div>
              <label className="text-[9px] font-bold text-stone-400 uppercase tracking-wider block mb-1">Interaction Language</label>
              <div className="text-xs font-bold text-stone-900 bg-stone-100 rounded-lg px-3 py-2 uppercase">
                🌐 English (EN)
              </div>
            </div>

            <div>
              <label className="text-[9px] font-bold text-stone-400 uppercase tracking-wider block mb-1">Current Active Focus</label>
              <div className="text-xs font-semibold text-emerald-700 bg-emerald-50 rounded-lg px-3 py-2 border border-emerald-100/50">
                Decision Support (High Alert Mode)
              </div>
            </div>
          </div>
        </div>

        {/* Floating Voice Button trigger on Desktop */}
        <div className="pt-4 border-t border-stone-200/30 flex items-center justify-center">
          <VoiceButton state={voiceState} onClick={handleVoiceTrigger} language={language} />
        </div>
      </div>

      {/* 2. Center Panel: Scrollable Conversation (6 Columns) */}
      <div className="lg:col-span-6 flex flex-col justify-between glass-panel rounded-2xl border border-stone-200/50 h-full overflow-hidden bg-white/70">
        {/* Chat Title header */}
        <div className="px-5 py-3.5 border-b border-stone-200/50 bg-white/40 backdrop-blur-md flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bot className="w-5 h-5 text-emerald-600" />
            <h3 className="font-serif font-bold text-stone-900 text-sm">{t('ai_workspace.title')}</h3>
          </div>
          <span className="text-[9px] font-bold text-emerald-600 uppercase tracking-wider bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100/50">Connected</span>
        </div>

        {/* Scroll dialogue list */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-4">
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-3 max-w-[85%] ${msg.sender === 'USER' ? 'ml-auto flex-row-reverse' : ''}`}
              >
                {/* Avatar Icon */}
                <div className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center border text-xs font-bold
                  ${msg.sender === 'USER' ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-stone-900 border-stone-800 text-white'}
                `}>
                  {msg.sender === 'USER' ? <UserIcon className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                {/* Message Content */}
                <div className={`p-3.5 rounded-2xl text-xs leading-relaxed border shadow-sm
                  ${msg.sender === 'USER' 
                    ? 'bg-emerald-600 border-emerald-500 text-white rounded-tr-none' 
                    : 'bg-white border-stone-200/80 text-stone-800 rounded-tl-none'}
                `}>
                  {msg.content}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {loading && (
            <div className="flex items-center gap-2 text-stone-400 text-[10px] uppercase font-bold tracking-widest pl-11">
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce"></div>
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce delay-100"></div>
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce delay-200"></div>
              <span>NOVA is thinking...</span>
            </div>
          )}
        </div>

        {/* Message Input Panel */}
        <div className="p-4 border-t border-stone-200/50 bg-white/40">
          <AIInput value={inputText} onChange={setInputText} onSend={handleSendMessage} placeholder={inputPlaceholder} onVoiceTrigger={handleVoiceTrigger} disabled={loading} />
        </div>
      </div>

      {/* 3. Right Panel: Live Intelligence Signals (3 Columns) */}
      <div className="lg:col-span-3 flex flex-col gap-5 glass-panel p-5 rounded-2xl border border-stone-200/50 h-full overflow-y-auto bg-white/40">
        {/* Active Signals */}
        <div>
          <h4 className="text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-2.5">{t('ai_workspace.signals')}</h4>
          <div className="flex flex-wrap gap-1.5">
            {signals.map((sig, i) => (
              <span key={i} className="text-[10px] font-semibold text-stone-600 bg-stone-100 rounded-lg px-2.5 py-1 border border-stone-200/30">
                ⚡ {sig}
              </span>
            ))}
          </div>
        </div>

        {/* Confidence Gauge */}
        <div>
          <div className="flex justify-between items-center text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-1.5">
            <span>{t('ai_workspace.confidence')}</span>
            <span className="text-emerald-600 font-bold">{Math.round(confidence * 100)}%</span>
          </div>
          <div className="w-full h-1.5 bg-stone-200 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-emerald-500 rounded-full"
              initial={{ width: '0%' }}
              animate={{ width: `${confidence * 100}%` }}
              transition={{ duration: 0.8 }}
            />
          </div>
        </div>

        {/* Primary recommendation alert card */}
        <div>
          <h4 className="text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-2">Recommendation</h4>
          <div className="p-4 rounded-xl bg-stone-900 border border-stone-800 text-stone-100">
            <div className="flex items-center gap-1.5 text-emerald-400 text-[9px] font-bold tracking-wider uppercase mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              AI Recommendation
            </div>
            <p className="text-[11px] leading-relaxed text-stone-200 font-medium">
              {recommendation}
            </p>
          </div>
        </div>

        {/* Validated references sources */}
        <div>
          <h4 className="text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-2.5">{t('ai_workspace.sources')}</h4>
          <div className="space-y-1.5">
            {sources.map((src, i) => (
              <div key={i} className="flex items-center gap-1.5 text-[10px] font-semibold text-stone-600 bg-emerald-50/50 border border-emerald-100/50 rounded-lg px-2.5 py-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span className="truncate">{src}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default AiWorkspace;
