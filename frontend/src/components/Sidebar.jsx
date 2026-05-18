import React from 'react';
import { MessageSquare, Plus, Settings, History, X } from 'lucide-react';

const Sidebar = ({ isOpen, closeSidebar, language }) => {
  const translations = {
    en: { newChat: "New Chat", history: "Recent Chats", settings: "Settings" },
    hi: { newChat: "नई चैट", history: "हाल की चैट", settings: "सेटिंग्स" },
    ne: { newChat: "नयाँ कुराकानी", history: "भर्खरका कुराकानीहरू", settings: "सेटिङहरू" }
  };
  const t = translations[language] || translations.en;

  const mockHistory = [
    "Newton's Laws of Motion",
    "Photosynthesis explained",
    "Algebraic equations"
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm lg:hidden"
          onClick={closeSidebar}
        ></div>
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-40
        w-64 glass dark:glass-dark border-r border-white/20 dark:border-slate-800/50
        transform transition-transform duration-300 ease-in-out
        flex flex-col h-[calc(100vh-4rem)]
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-4 flex-1 overflow-y-auto">
          {/* Mobile close button */}
          <div className="flex justify-end lg:hidden mb-4">
            <button onClick={closeSidebar} className="text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200">
              <X className="h-5 w-5" />
            </button>
          </div>

          <button className="w-full flex items-center justify-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white py-3 px-4 rounded-xl transition-all shadow-lg hover:shadow-primary-500/25 mb-8 group">
            <Plus className="h-5 w-5 group-hover:rotate-90 transition-transform duration-300" />
            <span className="font-medium">{t.newChat}</span>
          </button>

          <div className="space-y-4">
            <div className="flex items-center text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              <History className="h-4 w-4 mr-2" />
              {t.history}
            </div>
            <div className="space-y-1">
              {mockHistory.map((chat, idx) => (
                <button key={idx} className="w-full flex items-center space-x-3 px-3 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-white/50 dark:hover:bg-slate-800/50 rounded-lg transition-colors text-left truncate">
                  <MessageSquare className="h-4 w-4 shrink-0 opacity-70" />
                  <span className="truncate">{chat}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-slate-200/50 dark:border-slate-700/50">
          <button className="w-full flex items-center space-x-3 px-3 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-white/50 dark:hover:bg-slate-800/50 rounded-lg transition-colors text-left">
            <Settings className="h-4 w-4 opacity-70" />
            <span>{t.settings}</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
