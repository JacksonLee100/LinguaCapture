
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Scan } from '../types';

interface HomeViewProps {
  scans: Scan[];
  targetLanguage: string;
}

const HomeView: React.FC<HomeViewProps> = ({ scans, targetLanguage }) => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col">
      {/* Top App Bar */}
      <header className="sticky top-0 z-40 bg-background-light/80 dark:bg-background-dark/80 ios-blur px-4 pt-6 pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center overflow-hidden border border-primary/30">
              <img src="https://picsum.photos/seed/user/100/100" alt="User avatar" className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Welcome back,</p>
              <h1 className="text-lg font-bold leading-tight tracking-tight">Alex Rivera</h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
             <div onClick={() => navigate('/settings')} className="px-2 py-1 rounded-lg bg-primary/10 border border-primary/20 flex items-center gap-1 cursor-pointer">
              <span className="material-symbols-outlined text-primary text-[14px]">translate</span>
              <span className="text-[10px] font-bold text-primary">{targetLanguage}</span>
            </div>
            <button className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-200/50 dark:bg-slate-800/50">
              <span className="material-symbols-outlined text-slate-600 dark:text-slate-300">notifications</span>
            </button>
          </div>
        </div>
      </header>

      {/* Stats Section */}
      <section className="px-4 mt-4">
        <div className="flex gap-3">
          <div className="flex-1 bg-white dark:bg-[#1a1e35] p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-primary text-xl">auto_stories</span>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Words</span>
            </div>
            <p className="text-2xl font-bold">1,240</p>
            <p className="text-[10px] text-green-500 font-medium mt-1">+12 today</p>
          </div>
          <div className="flex-1 bg-white dark:bg-[#1a1e35] p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-orange-500 text-xl">local_fire_department</span>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Streak</span>
            </div>
            <p className="text-2xl font-bold">15 Days</p>
            <p className="text-[10px] text-slate-400 font-medium mt-1">Personal record!</p>
          </div>
        </div>
      </section>

      {/* Recent Scans Header */}
      <section className="px-4 mt-8 flex items-center justify-between">
        <h2 className="text-lg font-bold">Recent Scans</h2>
        <button className="text-primary text-sm font-semibold">View All</button>
      </section>

      {/* Image Grid */}
      <section className="px-4 mt-4">
        <div className="grid grid-cols-2 gap-4">
          {scans.map(scan => (
            <div 
              key={scan.id}
              onClick={() => navigate(`/detail/${scan.id}`)}
              className="group relative aspect-[3/4] rounded-xl overflow-hidden bg-slate-200 dark:bg-slate-800 shadow-lg cursor-pointer transition-transform active:scale-95"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center" 
                style={{ 
                  backgroundImage: `linear-gradient(to bottom, transparent 60%, rgba(0,0,0,0.8)), url('${scan.imageUrl}')` 
                }}
              />
              <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/40 ios-blur text-[10px] font-bold text-white uppercase tracking-tighter">
                {scan.langCode}
              </div>
              <div className="absolute bottom-3 left-3 right-3">
                <p className="text-white text-sm font-bold truncate">{scan.title}</p>
                <p className="text-white/60 text-[10px]">{scan.timestamp}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomeView;
