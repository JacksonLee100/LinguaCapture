
import React from 'react';
import { useNavigate } from 'react-router-dom';

const LibraryView: React.FC = () => {
  const navigate = useNavigate();

  const handleSpeak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(utterance);
  };

  const vocabulary = [
    { id: '1', term: "C'est la vie", translation: "That's life", imageUrl: 'https://picsum.photos/seed/lib1/100/100' },
    { id: '2', term: "Je ne comprends pas", translation: "I do not understand", imageUrl: 'https://picsum.photos/seed/lib2/100/100' },
    { id: '3', term: "Bon appétit", translation: "Enjoy your meal", imageUrl: 'https://picsum.photos/seed/lib3/100/100' },
    { id: '4', term: "Enchanté", translation: "Nice to meet you", imageUrl: 'https://picsum.photos/seed/lib4/100/100' },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-20 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
        <div className="flex items-center p-4 pb-2 justify-between">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-gray-200 dark:hover:bg-white/10 cursor-pointer">
            <span className="material-symbols-outlined text-2xl">settings</span>
          </div>
          <h2 className="text-xl font-bold leading-tight tracking-tight flex-1 text-center">Library</h2>
          <div className="flex w-10 items-center justify-end">
            <button className="flex items-center justify-center rounded-full size-10 hover:bg-gray-200 dark:hover:bg-white/10">
              <span className="material-symbols-outlined text-2xl">list_alt</span>
            </button>
          </div>
        </div>
        
        <div className="px-4 py-2">
          <label className="flex flex-col min-w-40 h-11 w-full">
            <div className="flex w-full flex-1 items-stretch rounded-xl h-full bg-gray-200 dark:bg-[#232948]">
              <div className="flex items-center justify-center pl-4 text-gray-500 dark:text-[#929bc9]">
                <span className="material-symbols-outlined">search</span>
              </div>
              <input className="form-input flex w-full min-w-0 flex-1 border-none bg-transparent focus:ring-0 text-base font-normal placeholder:text-gray-500 dark:placeholder:text-[#929bc9] px-3" placeholder="Search your vocabulary..."/>
            </div>
          </label>
        </div>

        <div className="flex gap-2 px-4 py-3 overflow-x-auto custom-scrollbar">
          <button className="flex h-9 shrink-0 items-center justify-center gap-x-1 rounded-full bg-primary text-white px-4 shadow-sm shadow-primary/20">
            <span className="text-sm font-medium">Recent</span>
            <span className="material-symbols-outlined text-lg">expand_more</span>
          </button>
          <button className="flex h-9 shrink-0 items-center justify-center gap-x-1 rounded-full bg-gray-200 dark:bg-[#232948] px-4 text-gray-700 dark:text-white">
            <span className="text-sm font-medium">By Source</span>
            <span className="material-symbols-outlined text-lg">expand_more</span>
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto px-4 py-6">
        <h3 className="text-lg font-bold pb-2 text-primary dark:text-primary/90">Saved Phrases</h3>
        <div className="space-y-4">
          {vocabulary.map(item => (
            <div 
              key={item.id}
              className="flex items-stretch justify-between gap-4 rounded-xl bg-white dark:bg-[#191e33] p-4 shadow-sm border border-gray-100 dark:border-white/5 cursor-pointer active:bg-slate-50 dark:active:bg-slate-800"
              onClick={() => navigate(`/analysis/${encodeURIComponent(item.term)}`)}
            >
              <div className="flex flex-[2] flex-col justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <p className="text-base font-bold leading-tight">{item.term}</p>
                  <p className="text-gray-500 dark:text-[#929bc9] text-sm font-normal">{item.translation}</p>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleSpeak(item.term); }}
                    className="flex h-8 items-center justify-center rounded-lg bg-primary/10 dark:bg-primary/20 text-primary px-3 gap-1 text-xs font-semibold"
                  >
                    <span className="material-symbols-outlined text-lg">volume_up</span>
                    <span>Listen</span>
                  </button>
                  <button className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-100 dark:bg-red-500/10 text-red-500">
                    <span className="material-symbols-outlined text-lg">delete</span>
                  </button>
                </div>
              </div>
              <div className="w-24 h-24 bg-center bg-no-repeat bg-cover rounded-lg flex-shrink-0" style={{ backgroundImage: `url('${item.imageUrl}')` }}></div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default LibraryView;
