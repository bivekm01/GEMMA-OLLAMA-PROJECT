import React from 'react';
import { Moon, Sun, Menu, Globe, BrainCircuit } from 'lucide-react';

const Navbar = ({ darkMode, toggleTheme, language, setLanguage, toggleSidebar, goHome }) => {
  return (
    <nav className="glass dark:glass-dark sticky top-0 z-50 border-b border-white/10 dark:border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left: Logo + Hamburger */}
          <div className="flex items-center">
            <button
              onClick={toggleSidebar}
              className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-200/50 dark:hover:bg-slate-800/50 focus:outline-none focus:ring-2 focus:ring-primary-500 lg:hidden mr-2 transition-colors"
              aria-label="Toggle sidebar"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="flex items-center cursor-pointer group" onClick={goHome}>
              <div className="p-1.5 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 group-hover:from-primary-400 group-hover:to-primary-600 transition-all duration-300 shadow-lg shadow-primary-500/20">
                <BrainCircuit className="h-6 w-6 text-white" />
              </div>
              <span className="ml-3 text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                GyaanSetu <span className="text-primary-500">AI</span>
              </span>
            </div>
          </div>

          {/* Right: Language + Theme */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            <div className="flex items-center glass dark:glass-dark rounded-xl px-3 py-1.5">
              <Globe className="h-4 w-4 text-primary-500 mr-2" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-transparent border-none text-sm font-medium text-slate-700 dark:text-slate-200 focus:ring-0 cursor-pointer outline-none"
              >
                <option value="en">English</option>
                <option value="hi">हिंदी</option>
                <option value="ne">नेपाली</option>
              </select>
            </div>

            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-200/50 dark:hover:bg-slate-800/50 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
              aria-label="Toggle Dark Mode"
            >
              {darkMode ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
