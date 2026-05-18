import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import Sidebar from './components/Sidebar.jsx';
import LandingPage from './components/LandingPage.jsx';
import ChatInterface from './components/ChatInterface.jsx';
import Footer from './components/Footer.jsx';

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [language, setLanguage] = useState('en');
  const [currentView, setCurrentView] = useState('landing'); // 'landing' | 'chat'
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isOnline, setIsOnline] = useState(typeof navigator !== 'undefined' && navigator.onLine !== undefined ? navigator.onLine : true);

  // Initialize theme
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Online/Offline detection
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const toggleTheme = () => setDarkMode(!darkMode);
  
  const startChat = () => {
    setCurrentView('chat');
  };

  const goHome = () => {
    setCurrentView('landing');
  };

  return (
    <div className="min-h-screen flex flex-col w-full relative overflow-hidden bg-slate-50 dark:bg-slate-950">
      
      {/* Offline Badge */}
      {!isOnline && (
        <div className="absolute top-0 left-0 right-0 z-50 bg-amber-500 text-white text-center text-xs font-semibold py-1 animate-fade-in shadow-md flex items-center justify-center space-x-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
          </span>
          <span>Offline AI Mode Active - Using Local Models</span>
        </div>
      )}

      {/* Background Effect for App Level */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className={`absolute top-0 -left-4 w-72 h-72 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob ${darkMode ? 'bg-primary-900' : 'bg-primary-300'}`}></div>
        <div className={`absolute top-0 -right-4 w-72 h-72 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000 ${darkMode ? 'bg-purple-900' : 'bg-purple-300'}`}></div>
        <div className={`absolute -bottom-8 left-20 w-72 h-72 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000 ${darkMode ? 'bg-pink-900' : 'bg-pink-300'}`}></div>
        <div className={`absolute top-1/2 right-1/4 w-96 h-96 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000 ${darkMode ? 'bg-indigo-900' : 'bg-indigo-300'}`}></div>
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar 
          darkMode={darkMode} 
          toggleTheme={toggleTheme} 
          language={language} 
          setLanguage={setLanguage}
          toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          goHome={goHome}
        />
        
        <div className="flex flex-1 overflow-hidden">
          {currentView === 'chat' && (
            <Sidebar 
              isOpen={sidebarOpen} 
              closeSidebar={() => setSidebarOpen(false)}
              language={language}
            />
          )}
          
          <main className="flex-1 overflow-y-auto w-full">
            {currentView === 'landing' ? (
              <LandingPage startChat={startChat} language={language} />
            ) : (
              <ChatInterface language={language} />
            )}
          </main>
        </div>
        
        {currentView === 'landing' && <Footer language={language} />}
      </div>
    </div>
  );
}

export default App;
