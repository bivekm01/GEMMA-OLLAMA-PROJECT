import React from 'react';
import { Sparkles, Brain, BookOpen, ChevronRight, Globe, Zap, GraduationCap } from 'lucide-react';

const LandingPage = ({ startChat, language }) => {
  const translations = {
    en: {
      heroTitle: "Unlock Your Potential with",
      subtitle: "Your personal AI tutor designed for students. Learn smarter, understand deeper, and excel in your studies.",
      cta: "Start Learning Now",
      exploreCta: "Explore Features",
      features: [
        { title: "Smart Tutoring", desc: "Get instant, personalized explanations for any subject, powered by advanced AI." },
        { title: "Multi-language", desc: "Learn seamlessly in English, Hindi, or Nepali — your language, your pace." },
        { title: "Interactive UI", desc: "A beautiful, distraction-free environment designed for deep focus." }
      ],
      stats: [
        { value: "3", label: "Languages" },
        { value: "24/7", label: "Available" },
        { value: "∞", label: "Topics" }
      ]
    },
    hi: {
      heroTitle: "अपनी क्षमता को अनलॉक करें",
      subtitle: "छात्रों के लिए डिज़ाइन किया गया आपका व्यक्तिगत AI ट्यूटर। समझदारी से सीखें, गहराई से समझें और अपनी पढ़ाई में उत्कृष्टता प्राप्त करें।",
      cta: "अभी सीखना शुरू करें",
      exploreCta: "फीचर्स देखें",
      features: [
        { title: "स्मार्ट ट्यूशन", desc: "किसी भी विषय के लिए त्वरित, व्यक्तिगत स्पष्टीकरण प्राप्त करें।" },
        { title: "बहुभाषी", desc: "अंग्रेजी, हिंदी या नेपाली में आसानी से सीखें।" },
        { title: "इंटरैक्टिव UI", desc: "एक सुंदर व्याकुलता-मुक्त वातावरण।" }
      ],
      stats: [
        { value: "3", label: "भाषाएँ" },
        { value: "24/7", label: "उपलब्ध" },
        { value: "∞", label: "विषय" }
      ]
    },
    ne: {
      heroTitle: "तपाईंको क्षमता अनलक गर्नुहोस्",
      subtitle: "विद्यार्थीहरूको लागि डिजाइन गरिएको तपाईंको व्यक्तिगत एआई ट्यूटर। स्मार्ट सिक्नुहोस्, गहिरो बुझ्नुहोस्, र आफ्नो अध्ययनमा उत्कृष्ट हुनुहोस्।",
      cta: "अहिले सिक्न सुरु गर्नुहोस्",
      exploreCta: "सुविधाहरू हेर्नुहोस्",
      features: [
        { title: "स्मार्ट ट्यूटोरिङ", desc: "कुनै पनि विषयको लागि तत्काल, व्यक्तिगत व्याख्या प्राप्त गर्नुहोस्।" },
        { title: "बहु-भाषा", desc: "अंग्रेजी, हिन्दी, वा नेपालीमा निर्बाध रूपमा सिक्नुहोस्।" },
        { title: "अन्तरक्रियात्मक UI", desc: "एक सुन्दर विचलन-मुक्त वातावरण।" }
      ],
      stats: [
        { value: "3", label: "भाषाहरू" },
        { value: "24/7", label: "उपलब्ध" },
        { value: "∞", label: "विषयहरू" }
      ]
    }
  };

  const t = translations[language] || translations.en;
  const icons = [Brain, Globe, BookOpen];

  const FeatureCard = ({ icon: Icon, title, desc, delay, index }) => (
    <div
      className="glass dark:glass-dark p-6 sm:p-8 rounded-2xl opacity-0 animate-slide-up hover:-translate-y-2 transition-all duration-300 group cursor-default"
      style={{ animationDelay: delay }}
    >
      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900/50 dark:to-primary-800/30 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
        <Icon className="h-7 w-7 text-primary-600 dark:text-primary-400" />
      </div>
      <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-3">{title}</h3>
      <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{desc}</p>
    </div>
  );

  return (
    <div className="relative flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-4 sm:px-6 py-16 sm:py-20 overflow-hidden">
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.15] dark:opacity-[0.08] z-0"></div>

      {/* Floating particles */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary-400/40 rounded-full animate-pulse"></div>
        <div className="absolute top-1/3 right-1/3 w-1.5 h-1.5 bg-purple-400/40 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-1/4 left-1/3 w-2.5 h-2.5 bg-pink-400/30 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-2/3 right-1/4 w-1 h-1 bg-primary-300/50 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
      </div>

      {/* Hero Section */}
      <div className="max-w-4xl mx-auto text-center z-10">
        {/* Badge */}
        <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass dark:glass-dark text-sm font-medium text-primary-600 dark:text-primary-400 mb-8 animate-fade-in">
          <Sparkles className="h-4 w-4 animate-pulse" />
          <span>GyaanSetu AI is now available</span>
          <Zap className="h-3.5 w-3.5" />
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          {t.heroTitle} <br className="hidden md:block" />
          <span className="text-gradient">GyaanSetu AI</span>
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed animate-slide-up" style={{ animationDelay: '0.2s' }}>
          {t.subtitle}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <button
            onClick={startChat}
            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-700 hover:to-primary-600 text-white rounded-2xl font-bold text-lg shadow-xl shadow-primary-500/30 hover:shadow-primary-500/50 hover:-translate-y-1 active:translate-y-0 transition-all flex items-center justify-center group"
          >
            <GraduationCap className="mr-2 h-5 w-5" />
            {t.cta}
            <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Stats row */}
        <div className="flex items-center justify-center gap-8 sm:gap-12 mt-12 animate-slide-up" style={{ animationDelay: '0.35s' }}>
          {t.stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-2xl sm:text-3xl font-extrabold text-gradient">{stat.value}</div>
              <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Feature Cards */}
      <div className="max-w-6xl mx-auto w-full mt-20 sm:mt-24 grid grid-cols-1 md:grid-cols-3 gap-6 z-10 px-2">
        {t.features.map((feature, index) => (
          <FeatureCard
            key={index}
            icon={icons[index]}
            title={feature.title}
            desc={feature.desc}
            delay={`${0.4 + index * 0.1}s`}
            index={index}
          />
        ))}
      </div>
    </div>
  );
};

export default LandingPage;
