
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ChallengeView: React.FC = () => {
  const navigate = useNavigate();
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const handleCheck = (option: string) => {
    setSelectedOption(option);
    setIsCorrect(option === 'Perro');
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white min-h-screen flex flex-col items-center font-display">
      <div className="relative flex h-full min-h-screen w-full max-w-md flex-col">
        <header className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-10">
          <div onClick={() => navigate(-1)} className="text-slate-900 dark:text-white flex size-12 shrink-0 items-center cursor-pointer">
            <span className="material-symbols-outlined">arrow_back_ios</span>
          </div>
          <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">Daily Challenge</h2>
          <div className="flex w-12 items-center justify-end">
            <button className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 bg-transparent text-slate-900 dark:text-white gap-2 text-base font-bold leading-normal tracking-[0.015em] min-w-0 p-0">
              <span className="material-symbols-outlined">info</span>
            </button>
          </div>
        </header>

        <div className="flex flex-col gap-3 p-4">
          <div className="flex gap-6 justify-between items-end">
            <p className="text-slate-900 dark:text-white text-base font-medium leading-normal">Your progress today</p>
            <p className="text-slate-500 dark:text-[#929bc9] text-sm font-normal leading-normal">3 / 10 questions</p>
          </div>
          <div className="rounded-full bg-slate-200 dark:bg-[#323b67] h-2.5 overflow-hidden">
            <div className="h-full rounded-full bg-primary transition-all duration-500" style={{ width: '30%' }}></div>
          </div>
        </div>

        <div className="p-4 flex-1">
          <div className="flex flex-col items-stretch justify-start rounded-xl shadow-lg bg-white dark:bg-[#191e33] border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="w-full bg-center bg-no-repeat aspect-video bg-cover" style={{ backgroundImage: "url('https://picsum.photos/seed/park/800/450')" }}>
              <div className="w-full h-full bg-black/30 flex items-center justify-center backdrop-blur-[2px]">
                <span className="text-white/80 text-xs font-medium uppercase tracking-widest px-3 py-1 bg-black/40 rounded-full">Source Context</span>
              </div>
            </div>
            <div className="flex w-full flex-col items-stretch justify-center gap-4 py-6 px-6">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-sm">translate</span>
                <p className="text-slate-500 dark:text-[#929bc9] text-sm font-medium leading-normal">Spanish Practice</p>
              </div>
              <p className="text-slate-900 dark:text-white text-2xl font-bold leading-tight tracking-tight">
                El <span className="text-primary underline decoration-2 underline-offset-8 decoration-primary/50">______</span> es muy grande.
              </p>
              <div className="flex items-center gap-2 mt-2">
                <span className="material-symbols-outlined text-slate-400 text-sm">lightbulb</span>
                <p className="text-slate-500 dark:text-[#929bc9] text-sm font-normal leading-relaxed">Fill in the missing word. The context is a park scene.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 p-4 mb-4">
          {['Gato', 'Perro', 'Mesa', 'Sol'].map(option => (
            <label 
              key={option}
              className={`group text-base font-semibold leading-normal flex items-center justify-between rounded-xl border-2 px-5 h-16 transition-all cursor-pointer ${
                selectedOption === option 
                  ? 'border-primary bg-primary/10' 
                  : 'border-slate-200 dark:border-[#323b67] text-slate-800 dark:text-white hover:border-primary/50'
              }`}
            >
              <span>{option}</span>
              <input 
                className="hidden" 
                type="radio" 
                name="quiz-options" 
                checked={selectedOption === option}
                onChange={() => handleCheck(option)}
              />
              <div className={`size-5 rounded-full border-2 flex items-center justify-center ${selectedOption === option ? 'border-primary bg-primary' : 'border-slate-300 dark:border-slate-600'}`}>
                <div className={`size-2 bg-white rounded-full ${selectedOption === option ? 'opacity-100' : 'opacity-0'}`}></div>
              </div>
            </label>
          ))}
        </div>

        {isCorrect !== null && (
          <div className="p-4 pb-8 sticky bottom-0 bg-background-light dark:bg-background-dark/95 backdrop-blur-md">
            <div className={`flex flex-1 flex-col items-start justify-between gap-4 rounded-2xl border p-5 sm:flex-row sm:items-center ${isCorrect ? 'border-success/30 bg-success/10' : 'border-error/30 bg-error/10'}`}>
              <div className="flex items-center gap-4">
                <div className={`${isCorrect ? 'bg-success' : 'bg-error'} text-white size-10 rounded-full flex items-center justify-center`}>
                  <span className="material-symbols-outlined">{isCorrect ? 'check_circle' : 'cancel'}</span>
                </div>
                <div className="flex flex-col">
                  <p className={`${isCorrect ? 'text-success' : 'text-error'} text-lg font-bold leading-tight`}>{isCorrect ? 'Correct!' : 'Incorrect'}</p>
                  <p className="text-slate-600 dark:text-[#929bc9] text-sm font-normal leading-tight mt-1">
                    {isCorrect ? "'Perro' means dog in Spanish. Keep it up!" : "Try again or check the context!"}
                  </p>
                </div>
              </div>
              <button 
                onClick={() => { setSelectedOption(null); setIsCorrect(null); }}
                className="flex w-full sm:w-auto min-w-[120px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-6 bg-primary text-white text-base font-bold leading-normal transition-transform active:scale-95 shadow-lg shadow-primary/20"
              >
                <span className="truncate">Next Question</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChallengeView;
