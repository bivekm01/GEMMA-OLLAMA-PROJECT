import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, Image as ImageIcon, Paperclip, Loader2, Bot, User, AlertCircle, X, Sparkles, Trash2, RefreshCw } from 'lucide-react';

const ChatInterface = ({ language }) => {
  const [messages, setMessages] = useState(() => {
    // Load cached messages if they exist
    try {
      const cached = localStorage.getItem('gyaansetu-chat');
      return cached ? JSON.parse(cached) : [];
    } catch (e) {
      console.error("Failed to parse cached chat", e);
      return [];
    }
  });
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorToast, setErrorToast] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [filePreview, setFilePreview] = useState(null);
  const [imageBase64, setImageBase64] = useState(null);
  
  // Track the last request for the retry functionality
  const [lastRequest, setLastRequest] = useState(null);
  
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);

  const translations = {
    en: { placeholder: "Ask me anything about your studies...", initial: "Hello! I am GyaanSetu AI. How can I help you today?" },
    hi: { placeholder: "अपनी पढ़ाई के बारे में कुछ भी पूछें...", initial: "नमस्ते! मैं ज्ञानसेतु AI हूँ। मैं आज आपकी कैसे मदद कर सकता हूँ?" },
    ne: { placeholder: "आफ्नो अध्ययनको बारेमा जे पनि सोध्नुहोस्...", initial: "नमस्ते! म ज्ञानसेतु एआई हुँ। म तपाईंलाई आज कसरी मद्दत गर्न सक्छु?" }
  };
  const t = translations[language] || translations.en;

  // Initial welcome message
  useEffect(() => {
    if (messages.length === 0) {
      const initialMsgs = [{ role: 'assistant', content: t.initial }];
      setMessages(initialMsgs);
      localStorage.setItem('gyaansetu-chat', JSON.stringify(initialMsgs));
    }
  }, [language, messages.length, t.initial]);

  // Save to local storage on message change
  useEffect(() => {
    if (messages.length > 0) {
      try {
        localStorage.setItem('gyaansetu-chat', JSON.stringify(messages));
      } catch (e) {
        console.error("Failed to save chat to local storage", e);
      }
    }
  }, [messages]);

  // Auto-scroll
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const mapLangCodeToName = (code) => {
    const map = { en: "English", hi: "Hindi", ne: "Nepali" };
    return map[code] || "English";
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrorToast("Only image files are currently supported for vision.");
      return;
    }

    setSelectedFile(file);
    const reader = new FileReader();
    reader.onload = (event) => {
      setFilePreview(event.target.result);
      // Extract base64 without the data URI prefix for the backend
      const base64Data = event.target.result.split(',')[1];
      setImageBase64(base64Data);
    };
    reader.readAsDataURL(file);
  };

  const clearFile = () => {
    setSelectedFile(null);
    setFilePreview(null);
    setImageBase64(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const executeSend = async (userMsg, currentBase64, currentPreview, isRetry = false) => {
    if (!isRetry) {
        setMessages(prev => [...prev, { role: 'user', content: userMsg, image: currentPreview }]);
    }
    
    setIsLoading(true);
    setErrorToast(null);

    // Add empty assistant message that we will append to for streaming
    setMessages(prev => [...prev, { role: 'assistant', content: '', isError: false }]);

    try {
      let backendUrl = import.meta.env.VITE_BACKEND_URL;
      
      // Fallback to runtime-injected environment variable (useful for Docker/Cloud Run)
      if (!backendUrl && typeof window !== 'undefined' && window.ENV && window.ENV.VITE_BACKEND_URL) {
        if (window.ENV.VITE_BACKEND_URL !== "%%VITE_BACKEND_URL%%") {
          backendUrl = window.ENV.VITE_BACKEND_URL;
        }
      }
      
      if (!backendUrl) {
        backendUrl = 'http://127.0.0.1:8000';
      } else if (backendUrl.endsWith('/')) {
        backendUrl = backendUrl.slice(0, -1);
      }
      const API_URL = `${backendUrl}/api/chat`;
      const langName = mapLangCodeToName(language);

      const requestBody = { 
        message: userMsg || "Describe this image in detail.", 
        language: langName 
      };
      
      if (currentBase64) {
        requestBody.images = [currentBase64];
      }

      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody)
      });

      if (!response.ok) {
        throw new Error('Network response was not ok.');
      }

      if (!response.body) throw new Error("No response body received from the server.");
      const reader = response.body.getReader();
      const decoder = new TextDecoder("utf-8");
      
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        
        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split('\n');
        
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const dataStr = line.substring(6);
            if (dataStr === '[DONE]') {
              setIsLoading(false);
              return;
            }
            try {
              const data = JSON.parse(dataStr);
              if (data.error) {
                setErrorToast(data.error);
                setIsLoading(false);
                setMessages(prev => {
                  const newMsgs = [...prev];
                  newMsgs[newMsgs.length - 1].content = "Sorry, I encountered an error: " + data.error;
                  newMsgs[newMsgs.length - 1].isError = true;
                  return newMsgs;
                });
                return;
              }
              if (data.content) {
                setMessages(prev => {
                  const newMsgs = [...prev];
                  newMsgs[newMsgs.length - 1].content += data.content;
                  return newMsgs;
                });
              }
            } catch (err) {
              // Sometimes chunks are split or not valid JSON immediately, handle gracefully
              console.error("Error parsing stream chunk:", err, dataStr);
            }
          }
        }
      }
    } catch (error) {
      console.error("Error fetching chat:", error);
      setErrorToast("Failed to connect to the AI Tutor. It may have timed out or Ollama is not running.");
      setMessages(prev => {
        const newMsgs = [...prev];
        newMsgs[newMsgs.length - 1].content = "Sorry, the connection timed out or failed. Please check your local Ollama setup and try again.";
        newMsgs[newMsgs.length - 1].isError = true;
        return newMsgs;
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSend = (e) => {
    e?.preventDefault();
    if (!inputValue.trim() && !selectedFile) return;

    const userMsg = inputValue.trim();
    const currentBase64 = imageBase64;
    const currentPreview = filePreview;
    
    // Save for retry
    setLastRequest({ message: userMsg, imageBase64: currentBase64, imagePreview: currentPreview });
    
    setInputValue('');
    clearFile();
    
    executeSend(userMsg, currentBase64, currentPreview, false);
  };

  const handleRetry = () => {
      if (!lastRequest) return;
      
      // Remove the last assistant error message
      setMessages(prev => {
         const newMsgs = [...prev];
         if (newMsgs.length > 0 && newMsgs[newMsgs.length - 1].role === 'assistant' && newMsgs[newMsgs.length - 1].isError) {
             newMsgs.pop();
         }
         return newMsgs;
      });
      
      executeSend(lastRequest.message, lastRequest.imageBase64, lastRequest.imagePreview, true);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
       handleFileSelect({ target: { files: [file] } });
    }
  };

  const clearChat = () => {
    const initialMsgs = [{ role: 'assistant', content: t.initial }];
    setMessages(initialMsgs);
    setLastRequest(null);
    try {
      localStorage.setItem('gyaansetu-chat', JSON.stringify(initialMsgs));
    } catch (e) {
      console.error("Failed to clear chat storage", e);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] w-full max-w-5xl mx-auto px-4 py-4 sm:py-6 relative"
         onDragOver={(e) => e.preventDefault()}
         onDrop={handleDrop}>

      {/* Error Toast */}
      {errorToast && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 animate-slide-up flex items-center bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-200 px-5 py-3 rounded-xl shadow-lg border border-red-200 dark:border-red-800/50 max-w-lg">
          <AlertCircle className="h-5 w-5 mr-3 shrink-0" />
          <p className="text-sm font-medium flex-1">{errorToast}</p>
          <button onClick={() => setErrorToast(null)} className="ml-4 p-1 hover:bg-red-200 dark:hover:bg-red-800/50 rounded-lg transition-colors">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Top Header Actions */}
      {messages.length > 1 && (
        <div className="absolute top-4 right-4 z-20">
          <button 
            onClick={clearChat}
            className="flex items-center text-xs font-medium text-slate-500 hover:text-red-500 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm transition-colors"
            title="Clear Chat History"
          >
            <Trash2 className="h-3.5 w-3.5 mr-1.5" />
            Clear Chat
          </button>
        </div>
      )}

      {/* Empty state when only welcome message */}
      {messages.length <= 1 && !isLoading && (
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center space-y-4 animate-fade-in">
            <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500/20 to-purple-500/20 flex items-center justify-center mb-4 shadow-sm">
              <Sparkles className="h-8 w-8 text-primary-500" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Welcome to GyaanSetu AI</h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-md">{t.initial}</p>
            <p className="text-xs text-slate-400 mt-4">Pro tip: You can drag and drop images here!</p>
          </div>
        </div>
      )}

      {/* Chat History Area */}
      {(messages.length > 1 || isLoading) && (
        <div className="flex-1 overflow-y-auto mb-4 pr-2 space-y-5">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}>
              <div className={`flex max-w-[90%] sm:max-w-[80%] md:max-w-[75%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>

                <div className={`shrink-0 h-9 w-9 sm:h-10 sm:w-10 rounded-full flex items-center justify-center shadow-md ${
                  msg.role === 'user'
                    ? 'bg-gradient-to-br from-primary-500 to-primary-700 ml-3 sm:ml-4'
                    : msg.isError 
                        ? 'bg-gradient-to-br from-red-500 to-red-700 mr-3 sm:mr-4'
                        : 'bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-600 mr-3 sm:mr-4'
                }`}>
                  {msg.role === 'user'
                    ? <User className="h-5 w-5 text-white" />
                    : <Bot className="h-5 w-5 text-slate-700 dark:text-slate-300" />
                  }
                </div>

                <div className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                  {msg.image && (
                    <img src={msg.image} alt="User upload" className="max-w-[200px] sm:max-w-[300px] rounded-xl mb-2 object-cover shadow-sm border border-slate-200 dark:border-slate-700" />
                  )}
                  
                  {msg.content && (
                    <div className={`px-4 py-3 rounded-2xl ${
                      msg.role === 'user'
                        ? 'bg-gradient-to-br from-primary-600 to-primary-500 text-white rounded-tr-sm shadow-lg shadow-primary-500/20'
                        : msg.isError
                            ? 'bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-200 border border-red-200 dark:border-red-800/50 rounded-tl-sm'
                            : 'glass dark:glass-dark text-slate-800 dark:text-slate-200 rounded-tl-sm'
                    }`}>
                      <p className="whitespace-pre-wrap leading-relaxed text-sm sm:text-base">{msg.content}</p>
                    </div>
                  )}
                  
                  {/* Retry Button if this message was an error */}
                  {msg.isError && idx === messages.length - 1 && (
                     <button 
                       onClick={handleRetry}
                       disabled={isLoading}
                       className="mt-2 flex items-center text-xs font-medium text-white bg-primary-500 hover:bg-primary-600 px-3 py-1.5 rounded-lg shadow-sm transition-colors"
                     >
                       <RefreshCw className={`h-3.5 w-3.5 mr-1.5 ${isLoading ? 'animate-spin' : ''}`} />
                       Retry Failed Request
                     </button>
                  )}
                  
                  {/* Loading Animation */}
                  {msg.role === 'assistant' && !msg.content && isLoading && idx === messages.length - 1 && (
                    <div className="glass dark:glass-dark px-5 py-4 rounded-2xl rounded-tl-sm flex items-center space-x-1.5 shadow-sm">
                      <div className="w-2 h-2 rounded-full bg-primary-500 animate-bounce" style={{ animationDelay: '0ms' }}></div>
                      <div className="w-2 h-2 rounded-full bg-primary-500 animate-bounce" style={{ animationDelay: '150ms' }}></div>
                      <div className="w-2 h-2 rounded-full bg-primary-500 animate-bounce" style={{ animationDelay: '300ms' }}></div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      )}

      {/* Input Area */}
      <div className="glass dark:glass-dark rounded-2xl p-2 relative z-10 glow-primary">
        
        {/* File Preview */}
        {filePreview && (
          <div className="px-4 pt-2 pb-1 animate-fade-in">
             <div className="relative inline-block">
               <img src={filePreview} alt="Preview" className="h-16 w-16 object-cover rounded-lg border-2 border-primary-500/50" />
               <button 
                  type="button" 
                  onClick={clearFile}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-0.5 hover:bg-red-600 transition-colors shadow-sm"
                >
                 <X className="h-3 w-3" />
               </button>
             </div>
          </div>
        )}

        <form onSubmit={handleSend} className="flex items-end">
          <div className="flex flex-col w-full">
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={t.placeholder}
              className="w-full max-h-32 min-h-[52px] bg-transparent border-none focus:ring-0 resize-none py-3 px-4 text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 outline-none text-sm sm:text-base"
              rows="1"
            />
            <div className="flex justify-between items-center px-3 pb-2 pt-1">
              <div className="flex space-x-1">
                <input 
                  type="file" 
                  accept="image/*"
                  className="hidden" 
                  ref={fileInputRef} 
                  onChange={handleFileSelect}
                />
                <button type="button" onClick={() => fileInputRef.current?.click()} className="p-2 text-slate-400 hover:text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/30 rounded-xl transition-colors" title="Upload Image">
                  <ImageIcon className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>
                <button type="button" className="p-2 text-slate-400 hover:text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/30 rounded-xl transition-colors" title="Voice Input (Coming Soon)">
                  <Mic className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>
              </div>
              <button
                type="submit"
                disabled={(!inputValue.trim() && !selectedFile) || isLoading}
                className="p-2.5 sm:p-3 bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-700 hover:to-primary-600 disabled:from-slate-300 disabled:to-slate-300 dark:disabled:from-slate-700 dark:disabled:to-slate-700 disabled:cursor-not-allowed text-white rounded-xl transition-all shadow-lg hover:shadow-primary-500/25"
              >
                {isLoading && !messages[messages.length - 1]?.content ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5 ml-0.5" />}
              </button>
            </div>
          </div>
        </form>
      </div>

      <div className="text-center mt-3 text-xs text-slate-400 dark:text-slate-500">
        GyaanSetu AI can make mistakes. Verify important information. Powered by Phi3 Local Engine.
      </div>
    </div>
  );
};

export default ChatInterface;
