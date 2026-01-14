
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { SUPPORTED_LANGUAGES } from '../types';

interface SettingsViewProps {
  targetLanguage: string;
  setTargetLanguage: (lang: string) => void;
}

const SettingsView: React.FC<SettingsViewProps> = ({ targetLanguage, setTargetLanguage }) => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-40 bg-background-light/80 dark:bg-background-dark/80 ios-blur px-4 pt-6 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="text-xl font-bold">Settings</h1>
        </div>
      </header>

      <main className="flex-1 p-4 space-y-8">
        <section>
          <div className="flex items-center gap-2 mb-4">
            <span className="material-symbols-outlined text-primary">translate</span>
            <h2 className="text-sm font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">Translation</h2>
          </div>
          
          <div className="bg-white dark:bg-[#1a1e35] rounded-2xl border border-slate-100 dark:border-slate-800 overflow-hidden">
            <div className="p-4 border-b border-slate-100 dark:border-slate-800">
              <p className="font-semibold mb-1">Target Language</p>
              <p className="text-xs text-slate-500">Choose which language Gemini should translate into.</p>
            </div>
            
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {SUPPORTED_LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => setTargetLanguage(lang.name)}
                  className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                >
                  <span className={`text-sm ${targetLanguage === lang.name ? 'font-bold text-primary' : 'font-medium'}`}>
                    {lang.name}
                  </span>
                  {targetLanguage === lang.name && (
                    <span className="material-symbols-outlined text-primary">check_circle</span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="flex items-center gap-2 mb-4">
            <span className="material-symbols-outlined text-primary">person</span>
            <h2 className="text-sm font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">Account</h2>
          </div>
          <div className="bg-white dark:bg-[#1a1e35] rounded-2xl border border-slate-100 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
            <div className="p-4 flex items-center justify-between">
              <span className="text-sm font-medium">Dark Mode</span>
              <div className="w-12 h-6 rounded-full bg-primary relative cursor-pointer">
                <div className="absolute right-1 top-1 w-4 h-4 rounded-full bg-white"></div>
              </div>
            </div>
            <div className="p-4 flex items-center justify-between opacity-50 cursor-not-allowed">
              <span className="text-sm font-medium">Offline Access</span>
              <span className="text-xs font-bold bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">PRO</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default SettingsView;
