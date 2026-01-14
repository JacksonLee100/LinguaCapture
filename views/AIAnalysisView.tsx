
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPhraseInsights, PhraseInsights } from '../geminiService';

interface AIAnalysisViewProps {
  targetLanguage: string;
}

const AIAnalysisView: React.FC<AIAnalysisViewProps> = ({ targetLanguage }) => {
  const { phrase } = useParams();
  const navigate = useNavigate();
  const [insights, setInsights] = useState<PhraseInsights | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInsights = async () => {
      if (!phrase) return;
      try {
        const data = await getPhraseInsights(phrase, targetLanguage);
        setInsights(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchInsights();
  }, [phrase, targetLanguage]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-background-dark text-white p-6 space-y-4">
        <div className="w-16 h-16 border-4 border-gemini border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gemini font-bold tracking-widest uppercase text-xs">Gemini is thinking...</p>
        <p className="text-white/40 text-[10px] uppercase tracking-tighter">Analyzing in {targetLanguage}</p>
      </div>
    );
  }

  return (
    <div className="bg-background-dark text-white min-h-screen flex flex-col font-display">
      <header className="sticky top-0 z-50 glass-panel px-4 py-3 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="flex items-center justify-center size-10 rounded-full hover:bg-white/10">
          <span className="material-symbols-outlined text-white">arrow_back_ios_new</span>
        </button>
        <div className="flex flex-col items-center">
          <h2 className="text-white text-sm font-bold tracking-tight">AI Analysis</h2>
          <div className="flex items-center gap-1">
            <span className="size-2 rounded-full bg-green-400 animate-pulse"></span>
            <p className="text-[#929bc9] text-[10px] font-medium uppercase tracking-widest">Translating to {targetLanguage}</p>
          </div>
        </div>
        <button onClick={() => navigate('/settings')} className="flex items-center justify-center size-10 rounded-full hover:bg-white/10">
          <span className="material-symbols-outlined text-white">settings</span>
        </button>
      </header>

      <main className="flex-1 overflow-y-auto pb-48">
        <section className="px-6 pt-8 pb-4">
          <div className="flex justify-center mb-2">
            <span className="px-3 py-1 rounded-full bg-primary/20 border border-primary/30 text-primary text-[10px] font-bold uppercase tracking-wider">Selected Text</span>
          </div>
          <h1 className="text-white tracking-tight text-[36px] font-bold leading-tight text-center">{insights?.term || phrase}</h1>
          <p className="text-[#929bc9] text-base font-normal leading-normal pt-2 text-center italic">{insights?.pronunciation}</p>
          <div className="mt-4 flex flex-col items-center">
             <p className="text-primary text-xl font-bold text-center">
               {insights?.translation}
             </p>
             <span className="text-[10px] text-white/30 uppercase tracking-[0.2em] mt-1">Main Translation</span>
          </div>
        </section>

        <section className="px-4">
          <div className="rounded-2xl glass-panel p-5 relative overflow-hidden">
            <div className="absolute top-4 right-4 opacity-50">
              <span className="material-symbols-outlined text-indigo-400 text-3xl">auto_awesome</span>
            </div>
            <div className="flex items-center gap-2 mb-4">
              <div className="ai-gradient-bg p-1.5 rounded-lg">
                <span className="material-symbols-outlined text-white text-sm">psychology</span>
              </div>
              <h3 className="text-white text-lg font-bold tracking-tight">Deep Breakdown</h3>
            </div>

            <div className="flex flex-col gap-3">
              {/* Grammar Breakdown */}
              <details className="flex flex-col rounded-xl bg-slate-800/50 border border-slate-700/50 px-4 py-1 group" open>
                <summary className="flex cursor-pointer items-center justify-between gap-6 py-3">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-blue-400">menu_book</span>
                    <p className="text-white text-sm font-semibold">Grammar</p>
                  </div>
                  <span className="material-symbols-outlined text-slate-400 group-open:rotate-180 transition-transform">expand_more</span>
                </summary>
                <div className="pb-4 text-[#929bc9] text-sm leading-relaxed border-t border-slate-700/50 pt-3">
                  {insights?.grammarBreakdown.map((item, i) => (
                    <p key={i} className="mb-2"><span className="text-blue-300 font-bold">{item.part}:</span> {item.explanation}</p>
                  ))}
                </div>
              </details>

              {/* Examples */}
              <details className="flex flex-col rounded-xl bg-slate-800/50 border border-slate-700/50 px-4 py-1 group">
                <summary className="flex cursor-pointer items-center justify-between gap-6 py-3">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-purple-400">chat_bubble_outline</span>
                    <p className="text-white text-sm font-semibold">Examples</p>
                  </div>
                  <span className="material-symbols-outlined text-slate-400 group-open:rotate-180 transition-transform">expand_more</span>
                </summary>
                <div className="pb-4 text-[#929bc9] text-sm leading-relaxed border-t border-slate-700/50 pt-3 space-y-3">
                  {insights?.examples.map((ex, i) => (
                    <div key={i} className="bg-black/20 p-3 rounded-lg border-l-2 border-primary">
                      <p className="text-white italic">"{ex.phrase}"</p>
                      <p className="text-[12px] mt-1 opacity-70">"{ex.translation}"</p>
                    </div>
                  ))}
                </div>
              </details>

              {/* Cultural Context */}
              <details className="flex flex-col rounded-xl bg-slate-800/50 border border-slate-700/50 px-4 py-1 group">
                <summary className="flex cursor-pointer items-center justify-between gap-6 py-3">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-yellow-400">public</span>
                    <p className="text-white text-sm font-semibold">Cultural Note</p>
                  </div>
                  <span className="material-symbols-outlined text-slate-400 group-open:rotate-180 transition-transform">expand_more</span>
                </summary>
                <div className="pb-4 text-[#929bc9] text-sm leading-relaxed border-t border-slate-700/50 pt-3">
                  {insights?.culturalContext}
                </div>
              </details>

              {/* Synonyms */}
              <details className="flex flex-col rounded-xl bg-slate-800/50 border border-slate-700/50 px-4 py-1 group">
                <summary className="flex cursor-pointer items-center justify-between gap-6 py-3">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-emerald-400">layers</span>
                    <p className="text-white text-sm font-semibold">Synonyms</p>
                  </div>
                  <span className="material-symbols-outlined text-slate-400 group-open:rotate-180 transition-transform">expand_more</span>
                </summary>
                <div className="pb-4 text-[#929bc9] text-sm leading-relaxed border-t border-slate-700/50 pt-3">
                  <div className="flex flex-wrap gap-2">
                    {insights?.synonyms.map((syn, i) => (
                      <span key={i} className="px-3 py-1 bg-white/5 rounded-full border border-white/10 text-white text-xs">{syn}</span>
                    ))}
                  </div>
                </div>
              </details>
            </div>
          </div>
        </section>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 p-6 glass-panel border-t border-white/10 flex flex-col gap-4">
        <button className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-primary/20 active:scale-[0.98] transition-transform">
          <span className="material-symbols-outlined">bookmark_add</span>
          Save to Library
        </button>
      </footer>
    </div>
  );
};

export default AIAnalysisView;
