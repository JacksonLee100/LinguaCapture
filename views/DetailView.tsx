
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Scan } from '../types';

interface DetailViewProps {
  scans: Scan[];
  targetLanguage: string;
}

const DetailView: React.FC<DetailViewProps> = ({ scans, targetLanguage }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [focusedIndex, setFocusedIndex] = useState<number | null>(1);

  const scan = scans.find(s => s.id === id);
  if (!scan) return <div className="p-10 text-center">Scan not found</div>;

  return (
    <div className="flex flex-col bg-background-light dark:bg-background-dark min-h-screen">
      <header className="fixed top-0 z-50 w-full bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center p-4 justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined cursor-pointer" onClick={() => navigate(-1)}>arrow_back_ios</span>
            <h2 className="text-lg font-bold leading-tight tracking-tight">Detail</h2>
          </div>
          <div className="flex items-center gap-3">
             <div onClick={() => navigate('/settings')} className="px-2 py-1 rounded-lg bg-primary/10 border border-primary/20 flex items-center gap-1 cursor-pointer">
              <span className="material-symbols-outlined text-primary text-[14px]">translate</span>
              <span className="text-[10px] font-bold text-primary">{targetLanguage}</span>
            </div>
            <button className="flex items-center justify-center size-10 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800">
              <span className="material-symbols-outlined">more_horiz</span>
            </button>
          </div>
        </div>
        <div className="bg-primary/10 dark:bg-primary/20 py-2 px-4 flex items-center justify-center gap-2 border-t border-primary/20">
          <span className="material-symbols-outlined text-[18px] text-primary">auto_awesome</span>
          <p className="text-[12px] font-medium text-primary">Gemini will translate to {targetLanguage}</p>
        </div>
      </header>

      <main className="flex flex-col flex-1 mt-[105px] pb-24">
        {/* Header Image */}
        <div className="relative w-full h-[30vh] overflow-hidden">
          <div 
            className="absolute inset-0 bg-center bg-no-repeat bg-cover" 
            style={{ backgroundImage: `url('${scan.imageUrl}')` }}
          />
          <div className="absolute inset-0 custom-overlay flex flex-col justify-end p-6 bg-gradient-to-t from-background-dark/90 to-transparent">
            <span className="bg-primary text-white text-[10px] font-bold px-2 py-1 rounded-full w-fit mb-2 uppercase tracking-widest">Original Source</span>
            <p className="text-white/70 text-sm line-clamp-1">{scan.sourceLabel}</p>
          </div>
        </div>

        {/* Extracted Text */}
        <div className="flex flex-col px-4 pt-6 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold tracking-tight">Extracted Text</h3>
            <div className="flex items-center gap-2 text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
              <span className="material-symbols-outlined text-sm">flare</span>
              Focus Active
            </div>
          </div>

          <div className="space-y-4">
            {scan.extractedLines.map((line, index) => {
              const isFocused = focusedIndex === index;
              return (
                <div key={index} className="relative">
                  {isFocused && (
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-6 z-20">
                      <button 
                        onClick={() => navigate(`/analysis/${encodeURIComponent(line)}`)}
                        className="flex items-center gap-2 bg-slate-800 dark:bg-slate-900 text-white px-4 py-2 rounded-full shadow-lg border border-slate-700 whitespace-nowrap relative"
                      >
                        <span className="material-symbols-outlined text-[18px] text-gemini fill-icon">flare</span>
                        <span className="text-xs font-semibold tracking-wide uppercase">Gemini Deep Dive</span>
                      </button>
                    </div>
                  )}
                  
                  <div 
                    onClick={() => setFocusedIndex(isFocused ? null : index)}
                    className={`relative p-5 rounded-2xl transition-all ${
                      isFocused 
                        ? 'bg-white dark:bg-slate-800 shadow-xl ring-2 ring-primary/30 dark:ring-primary/40' 
                        : 'bg-transparent hover:bg-slate-100 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <p className={`text-xl font-semibold leading-relaxed ${isFocused ? 'text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400 font-normal'}`}>
                          {line}
                        </p>
                      </div>
                      <div className="flex flex-col gap-3">
                        <button className={`${isFocused ? 'text-yellow-500' : 'text-slate-400'}`}>
                          <span className={`material-symbols-outlined ${isFocused ? 'fill-[1]' : ''}`}>star</span>
                        </button>
                        {isFocused && (
                          <button className="text-primary">
                            <span className="material-symbols-outlined">volume_up</span>
                          </button>
                        )}
                      </div>
                    </div>
                    {isFocused && (
                      <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-700">
                        <p className="text-primary font-medium text-lg leading-relaxed italic">
                          Tapping 'Deep Dive' will generate the {targetLanguage} translation.
                        </p>
                      </div>
                    )}
                    {isFocused && (
                      <div className="absolute -left-1 top-1/2 -translate-y-1/2 w-1.5 h-12 bg-primary rounded-full"></div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full shadow-2xl px-6 py-3 flex items-center justify-between z-50">
        <button className="flex items-center justify-center p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300">
          <span className="material-symbols-outlined">keyboard_arrow_up</span>
        </button>
        <div className="flex flex-col items-center">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Progress</span>
          <div className="flex items-center gap-1 mt-1">
            <div className="w-2 h-2 rounded-full bg-primary"></div>
            <div className="w-8 h-1 rounded-full bg-primary"></div>
            <div className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-700"></div>
          </div>
        </div>
        <button className="flex items-center justify-center p-2 rounded-full bg-primary text-white shadow-lg shadow-primary/30">
          <span className="material-symbols-outlined">keyboard_arrow_down</span>
        </button>
      </nav>
    </div>
  );
};

export default DetailView;
