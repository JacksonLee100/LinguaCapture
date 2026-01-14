
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import HomeView from './views/HomeView';
import LibraryView from './views/LibraryView';
import DetailView from './views/DetailView';
import AIAnalysisView from './views/AIAnalysisView';
import ChallengeView from './views/ChallengeView';
import SettingsView from './views/SettingsView';
import { View, Scan } from './types';

const INITIAL_SCANS: Scan[] = [
  {
    id: '1',
    title: 'Manga Ch. 52',
    langCode: 'JA',
    timestamp: '2 hours ago',
    imageUrl: 'https://picsum.photos/seed/manga/400/600',
    sourceLabel: 'Captured from: "Weekly Shonen Jump"',
    extractedLines: [
      'お前、本当にそれで行くのか？',
      'ああ、決めたんだ。',
      'そうか。なら止めはしないよ。'
    ]
  },
  {
    id: '2',
    title: 'Le Monde Article',
    langCode: 'FR',
    timestamp: 'Yesterday',
    imageUrl: 'https://picsum.photos/seed/news/400/600',
    sourceLabel: 'Captured from: "Le Monde Edition 2024"',
    extractedLines: [
      'La situation économique mondiale reste tendue.',
      'Les experts prévoient une croissance modérée.',
      'De nouvelles réformes sont attendues prochainement.'
    ]
  },
  {
    id: '3',
    title: 'WhatsApp Chat',
    langCode: 'ES',
    timestamp: 'Oct 24',
    imageUrl: 'https://picsum.photos/seed/chat/400/600',
    sourceLabel: 'Captured from: "Chat with Maria"',
    extractedLines: [
      '¿Hola, cómo estás?',
      'Todo bien, ¿y tú?',
      '¿Quieres ir a cenar esta noche?'
    ]
  },
  {
    id: '4',
    title: 'Pasta Recipe',
    langCode: 'IT',
    timestamp: 'Oct 22',
    imageUrl: 'https://picsum.photos/seed/recipe/400/600',
    sourceLabel: 'Captured from: "Il Grande Libro di Cucina"',
    extractedLines: [
      'Iniziate bollendo l\'acqua salata.',
      'Soffriggete l\'aglio in olio d\'oliva.',
      'Aggiungete i pomodori freschi.'
    ]
  }
];

const Navigation: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <nav className="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-background-dark/90 ios-blur border-t border-slate-200 dark:border-slate-800 px-6 pt-3 pb-8 z-50 flex items-center justify-between">
        <button 
          onClick={() => navigate('/')}
          className={`flex flex-col items-center gap-1 ${isActive('/') ? 'text-primary' : 'text-slate-400 dark:text-slate-500'}`}
        >
          <span className={`material-symbols-outlined ${isActive('/') ? 'fill-[1]' : ''}`}>home</span>
          <span className="text-[10px] font-bold">Home</span>
        </button>
        <button 
          onClick={() => navigate('/library')}
          className={`flex flex-col items-center gap-1 ${isActive('/library') ? 'text-primary' : 'text-slate-400 dark:text-slate-500'}`}
        >
          <span className={`material-symbols-outlined ${isActive('/library') ? 'fill-[1]' : ''}`}>collections_bookmark</span>
          <span className="text-[10px] font-medium">Library</span>
        </button>
        <div className="w-12"></div>
        <button 
          onClick={() => navigate('/challenge')}
          className={`flex flex-col items-center gap-1 ${isActive('/challenge') ? 'text-primary' : 'text-slate-400 dark:text-slate-500'}`}
        >
          <span className={`material-symbols-outlined ${isActive('/challenge') ? 'fill-[1]' : ''}`}>quiz</span>
          <span className="text-[10px] font-medium">Daily</span>
        </button>
        <button 
          onClick={() => navigate('/settings')}
          className={`flex flex-col items-center gap-1 ${isActive('/settings') ? 'text-primary' : 'text-slate-400 dark:text-slate-500'}`}
        >
          <span className={`material-symbols-outlined ${isActive('/settings') ? 'fill-[1]' : ''}`}>settings</span>
          <span className="text-[10px] font-medium">Settings</span>
        </button>
      </nav>

      {/* FAB */}
      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[60]">
        <button 
          onClick={() => alert("Scanner feature would open camera here!")}
          className="w-16 h-16 rounded-full bg-primary text-white shadow-[0_8px_30px_rgb(19,55,236,0.4)] flex items-center justify-center transition-transform active:scale-90 ring-4 ring-background-light dark:ring-background-dark"
        >
          <span className="material-symbols-outlined text-3xl">add_a_photo</span>
        </button>
      </div>
    </>
  );
};

const App: React.FC = () => {
  const [scans] = useState<Scan[]>(INITIAL_SCANS);
  const [targetLanguage, setTargetLanguage] = useState<string>(() => {
    return localStorage.getItem('linguist_target_lang') || 'Chinese';
  });

  useEffect(() => {
    localStorage.setItem('linguist_target_lang', targetLanguage);
  }, [targetLanguage]);

  return (
    <Router>
      <div className="min-h-screen pb-32 max-w-md mx-auto relative bg-background-light dark:bg-background-dark shadow-2xl">
        <Routes>
          <Route path="/" element={<HomeView scans={scans} targetLanguage={targetLanguage} />} />
          <Route path="/library" element={<LibraryView />} />
          <Route path="/detail/:id" element={<DetailView scans={scans} targetLanguage={targetLanguage} />} />
          <Route path="/analysis/:phrase" element={<AIAnalysisView targetLanguage={targetLanguage} />} />
          <Route path="/challenge" element={<ChallengeView />} />
          <Route path="/settings" element={<SettingsView targetLanguage={targetLanguage} setTargetLanguage={setTargetLanguage} />} />
        </Routes>
        
        {/* Only show navigation on main routes */}
        <ConditionalNavigation />
      </div>
    </Router>
  );
};

const ConditionalNavigation: React.FC = () => {
  const location = useLocation();
  const hideNav = ['/analysis', '/challenge', '/settings'].some(path => location.pathname.startsWith(path));
  if (hideNav) return null;
  return <Navigation />;
};

export default App;
