import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { GraduationCap, Sparkles, BookOpen, AlertCircle, HelpCircle, CheckCircle, ArrowRight } from 'lucide-react';
import SchemeMatcher from '../components/ui/SchemeMatcher';

const Education: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'workspace' | 'schemes'>('workspace');

  const [topic, setTopic] = useState('Fractions');
  const [language, setLanguage] = useState('en');
  const [step, setStep] = useState<number>(1); // 1: explain, 2: practice, 3: result

  const [explanation, setExplanation] = useState<any>(null);
  const [practice, setPractice] = useState<any>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');
  const [evaluation, setEvaluation] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleStartExplain = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setExplanation(null);
    setStep(1);

    try {
      const res = await api.post('/api/education/explain', { topic, language });
      setExplanation(res.data);
    } catch (err) {
      setExplanation({
        topic: topic,
        explanation: 'A fraction represents a numerical value that is a part of a whole. It divides a whole object into equal segments.',
        example: 'Example: Suppose you have a single round Roti (bread). If you divide it into 4 equal slices and give 1 slice to your friend, you gave them 1/4 of the Roti. You have 3/4 slices left with you.'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleLoadPractice = async () => {
    setLoading(true);
    setPractice(null);
    setSelectedAnswer('');
    setEvaluation(null);

    try {
      const res = await api.post('/api/education/practice', { topic, language });
      setPractice(res.data);
      setStep(2);
    } catch (err) {
      setPractice({
        question: 'A farmer picks 10 tomatoes from a crop. 3 tomatoes are spotted with blight, so he discards them. What fraction of tomatoes did he discard?',
        options: ['A) 3/10', 'B) 7/10', 'C) 1/3', 'D) 3/7'],
        correctAnswer: 'A'
      });
      setStep(2);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitEvaluation = async () => {
    if (!selectedAnswer) return;
    setLoading(true);

    try {
      const res = await api.post('/api/education/evaluate', {
        answer: selectedAnswer,
        correctAnswer: practice.correctAnswer,
        language
      });
      setEvaluation(res.data);
      setStep(3);
    } catch (err) {
      setEvaluation({
        isCorrect: selectedAnswer.toUpperCase() === practice.correctAnswer,
        feedback: selectedAnswer.toUpperCase() === practice.correctAnswer 
            ? 'Excellent! Your answer is correct and you understand fractions.' 
            : 'Incorrect. Remember, the total count always becomes the denominator, and the specific count is the numerator. Try again!'
      });
      setStep(3);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full py-4 space-y-8">
      {/* Title Header */}
      <div>
        <div className="flex items-center gap-2 text-violet-600 mb-1">
          <GraduationCap className="w-5 h-5 animate-pulse" />
          <span className="text-xs font-bold uppercase tracking-widest">Rural Student Workspace</span>
        </div>
        <h2 className="font-serif font-bold text-3xl text-stone-900 leading-tight">Bilingual AI Academic Tutor</h2>
        <p className="text-stone-500 text-sm mt-1">Learn complex Math and Science topics through simple regional explanations and local examples.</p>
      </div>

      {/* Tab Switcher */}
      <div className="flex border-b border-stone-200 gap-4 mb-4">
        <button
          onClick={() => setActiveTab('workspace')}
          className={`pb-2.5 text-xs font-bold uppercase tracking-wider border-b-2 transition-all duration-150 ${activeTab === 'workspace' ? 'border-violet-600 text-violet-600' : 'border-transparent text-stone-400 hover:text-stone-600'}`}
        >
          Learning Desk
        </button>
        <button
          onClick={() => setActiveTab('schemes')}
          className={`pb-2.5 text-xs font-bold uppercase tracking-wider border-b-2 transition-all duration-150 ${activeTab === 'schemes' ? 'border-violet-600 text-violet-600' : 'border-transparent text-stone-400 hover:text-stone-600'}`}
        >
          Government Schemes
        </button>
      </div>

      {activeTab === 'schemes' ? (
        <SchemeMatcher initialOccupation="RURAL_STUDENT" />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Subject / Topic selectors (4 Columns) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="glass-panel p-6 rounded-2xl border border-stone-200/50 space-y-6 bg-white/40">
            <h3 className="font-serif font-bold text-lg text-stone-900">Choose Academic Topic</h3>

            <form onSubmit={handleStartExplain} className="space-y-4">
              <div>
                <label className="text-[9px] font-bold text-stone-400 uppercase tracking-wider block mb-1">Language Mode</label>
                <select 
                  disabled
                  value="en"
                  className="w-full bg-stone-100 border border-stone-200/60 rounded-xl px-3 py-2 text-xs text-stone-500 outline-none cursor-not-allowed"
                >
                  <option value="en">English Mode</option>
                </select>
              </div>

              <div>
                <label className="text-[9px] font-bold text-stone-400 uppercase tracking-wider block mb-1">Topic Name</label>
                <input
                  type="text"
                  required
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g. Fractions"
                  className="w-full bg-white border border-stone-200/80 rounded-xl px-3 py-2.5 text-xs outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-violet-600 hover:bg-violet-750 text-white font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all duration-200 shadow-md shadow-violet-600/10"
              >
                {loading && step === 1 ? 'Fetching Explanation...' : 'Explain Topic'}
              </button>
            </form>
          </div>
        </div>

        {/* Right Side: Step Pedagogy wizard (8 Columns) */}
        <div className="lg:col-span-8 space-y-6">
          
          {explanation ? (
            <div className="space-y-6">
              
              {/* Tabs header indicator */}
              <div className="flex items-center gap-1.5 text-[9px] font-bold text-stone-400 uppercase tracking-wider">
                <span className={`px-2 py-0.5 rounded-md ${step === 1 ? 'bg-violet-100 text-violet-700 border border-violet-200' : 'bg-stone-100'}`}>1. Explanation</span>
                <ArrowRight className="w-3 h-3 text-stone-300" />
                <span className={`px-2 py-0.5 rounded-md ${step === 2 ? 'bg-violet-100 text-violet-700 border border-violet-200' : 'bg-stone-100'}`}>2. Practice</span>
                <ArrowRight className="w-3 h-3 text-stone-300" />
                <span className={`px-2 py-0.5 rounded-md ${step === 3 ? 'bg-violet-100 text-violet-700 border border-violet-200' : 'bg-stone-100'}`}>3. Evaluation</span>
              </div>

              {/* Step 1 Content: The Explanation */}
              {step === 1 && (
                <div className="glass-panel p-6 rounded-3xl border border-stone-200/60 bg-white space-y-5">
                  <div>
                    <h4 className="font-serif font-bold text-xl text-stone-900">Conceptual Explanation: {explanation.topic}</h4>
                    <p className="text-stone-600 text-xs leading-relaxed mt-2.5">{explanation.explanation}</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-violet-50/50 border border-violet-100 text-stone-800 space-y-1">
                    <span className="text-[9px] font-bold text-violet-700 uppercase tracking-wider block">Visual Local Analogy</span>
                    <p className="text-stone-700 text-xs leading-relaxed">{explanation.example}</p>
                  </div>

                  <button
                    onClick={handleLoadPractice}
                    className="w-full flex items-center justify-center gap-1.5 bg-violet-600 hover:bg-violet-700 text-white font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all duration-200 shadow-sm"
                  >
                    Start Practice Quiz
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Step 2 Content: Practice Quiz */}
              {step === 2 && practice && (
                <div className="glass-panel p-6 rounded-3xl border border-stone-200/60 bg-white space-y-5">
                  <div className="space-y-2">
                    <span className="text-[9px] font-bold text-violet-700 bg-violet-50 px-2 py-0.5 rounded-md border border-violet-100 uppercase tracking-widest w-max block">Practice Question</span>
                    <h4 className="text-stone-900 text-sm font-semibold leading-relaxed">{practice.question}</h4>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {practice.options?.map((opt: string) => {
                      const letter = opt.substring(0, 1);
                      return (
                        <button
                          key={opt}
                          onClick={() => setSelectedAnswer(letter)}
                          className={`px-4 py-3 rounded-xl border text-xs text-left font-semibold transition-all duration-150
                            ${selectedAnswer === letter 
                              ? 'bg-violet-55/10 border-violet-500 text-violet-700 ring-2 ring-violet-500/10' 
                              : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50'}
                          `}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    onClick={handleSubmitEvaluation}
                    disabled={!selectedAnswer || loading}
                    className="w-full bg-violet-600 hover:bg-violet-700 disabled:bg-stone-200 text-white font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all duration-200 shadow-sm"
                  >
                    {loading ? 'Evaluating...' : 'Submit Answer'}
                  </button>
                </div>
              )}

              {/* Step 3 Content: Evaluation */}
              {step === 3 && evaluation && (
                <div className="glass-panel p-6 rounded-3xl border border-stone-200/60 bg-white space-y-5">
                  <div className="flex items-center gap-2">
                    {evaluation.isCorrect ? (
                      <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-xl uppercase tracking-wider">
                        <CheckCircle className="w-4 h-4 text-emerald-600" />
                        Correct Answer
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 text-xs font-bold text-red-700 bg-red-50 border border-red-100 px-3 py-1 rounded-xl uppercase tracking-wider">
                        <AlertCircle className="w-4 h-4 text-red-600" />
                        Incorrect Answer
                      </div>
                    )}
                  </div>

                  <p className="text-stone-700 text-xs leading-relaxed font-medium bg-stone-50 border border-stone-100 p-4 rounded-xl">
                    {evaluation.feedback}
                  </p>

                  <div className="flex gap-4">
                    <button
                      onClick={() => setStep(1)}
                      className="w-1/2 bg-white hover:bg-stone-50 text-stone-900 border border-stone-200 font-bold py-3 rounded-xl text-xs uppercase tracking-wider transition-all duration-150"
                    >
                      Review Concept
                    </button>
                    <button
                      onClick={handleLoadPractice}
                      className="w-1/2 bg-violet-600 hover:bg-violet-700 text-white font-bold py-3 rounded-xl text-xs uppercase tracking-wider transition-all duration-150 shadow-sm"
                    >
                      Next Question
                    </button>
                  </div>
                </div>
              )}

            </div>
          ) : (
            <div className="glass-panel border-dashed border-2 border-stone-300 p-12 rounded-3xl text-center flex flex-col items-center justify-center h-64 bg-white/20">
              <BookOpen className="w-8 h-8 text-stone-300 mb-3" />
              <p className="text-stone-500 text-xs">Choose a topic on the left and click explain to start your personalized learning session.</p>
            </div>
          )}
        </div>
        </div>
      )}
    </div>
  );
};

export default Education;
