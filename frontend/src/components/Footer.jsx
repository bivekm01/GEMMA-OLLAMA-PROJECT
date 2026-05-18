import React from 'react';
import { BrainCircuit, Heart } from 'lucide-react';

const Footer = ({ language }) => {
  const translations = {
    en: { rights: "All rights reserved.", madeWith: "Built with AI for the future of education." },
    hi: { rights: "सभी अधिकार सुरक्षित।", madeWith: "शिक्षा के भविष्य के लिए AI के साथ निर्मित।" },
    ne: { rights: "सबै अधिकार सुरक्षित।", madeWith: "शिक्षाको भविष्यको लागि AI द्वारा निर्मित।" }
  };
  const t = translations[language] || translations.en;

  return (
    <footer className="w-full border-t border-slate-200/30 dark:border-slate-800/50 bg-white/30 dark:bg-slate-900/30 backdrop-blur-md mt-auto z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center space-x-2">
          <BrainCircuit className="h-5 w-5 text-primary-500" />
          <span className="text-lg font-bold text-slate-900 dark:text-white">
            GyaanSetu <span className="text-primary-500">AI</span>
          </span>
        </div>
        <div className="text-sm text-slate-500 dark:text-slate-400 text-center md:text-left">
          &copy; {new Date().getFullYear()} GyaanSetu AI. {t.rights}
        </div>
        <div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
          <span>{t.madeWith}</span>
          <Heart className="h-3.5 w-3.5 text-red-400 ml-1.5 animate-pulse" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
