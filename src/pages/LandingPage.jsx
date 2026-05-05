import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Zap, Shield, Signal } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const LandingPage = () => {
  const { theme, t } = useAppContext();
  const isDark = theme === 'dark';

  return (
    <div className={`relative min-h-screen flex flex-col items-center overflow-x-hidden transition-colors duration-500 ${
      isDark ? 'bg-[#0A0F1E] text-[#E0E7FF]' : 'bg-[#F8FAFC] text-slate-900'
    }`}>
      {/* Dynamic Background Gradient */}
      <div className={`absolute inset-0 transition-opacity duration-1000 -z-10 ${
        isDark 
          ? 'bg-gradient-to-br from-[#0A0F1E] via-[#161B33] to-[#0A0F1E] opacity-100' 
          : 'bg-gradient-to-br from-indigo-50/50 via-white to-blue-50/50 opacity-100'
      }`} />
      
      {/* Hero Section */}
      <main className="flex-1 w-full max-w-7xl px-6 lg:px-12 flex flex-col items-center justify-center pt-32 pb-20">
        <motion.div
          key={`${theme}-${t.landing.title}`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center"
        >
          <h1 className={`text-4xl md:text-6xl lg:text-7xl font-light tracking-tight leading-tight mb-8 transition-colors ${
            isDark ? 'text-white' : 'text-indigo-950'
          }`}>
            {t.landing.title} <br />
            <span className={`font-normal opacity-90 ${isDark ? 'text-indigo-200' : 'text-indigo-600'}`}>
              {t.landing.titleHighlight}
            </span>
          </h1>
          
          <p className={`text-lg md:text-xl max-w-3xl mx-auto leading-relaxed mb-12 font-light transition-colors ${
            isDark ? 'text-slate-400' : 'text-slate-500'
          }`}>
            {t.landing.description}
          </p>

          <div className="flex justify-center">
            <Link
              to="/map"
              className={`inline-flex items-center px-10 py-4 rounded-full border transition-all duration-300 group shadow-lg ${
                isDark 
                  ? 'bg-[#0A0F1E] border-white/20 hover:border-white/40 text-white shadow-black/20' 
                  : 'bg-indigo-600 border-indigo-500 hover:bg-indigo-700 text-white shadow-indigo-200'
              }`}
            >
              <MapPin className={`w-5 h-5 mr-3 transition-transform group-hover:scale-110 ${isDark ? 'text-indigo-400' : 'text-indigo-200'}`} />
              <span className="font-light tracking-wider">{t.landing.button}</span>
            </Link>
          </div>
        </motion.div>

        {/* Info Cards Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-32 w-full"
        >
          {t.landing.cards.map((card, idx) => (
            <InfoCard 
              key={idx}
              icon={[<Signal />, <Zap />, <Shield />][idx]}
              title={card.title}
              description={card.desc}
              isDark={isDark}
            />
          ))}
        </motion.div>
      </main>

      {/* Subtle bottom decorative element */}
      <div className={`absolute bottom-0 left-0 w-full h-px transition-colors ${
        isDark ? 'bg-gradient-to-r from-transparent via-white/10 to-transparent' : 'bg-gradient-to-r from-transparent via-indigo-100 to-transparent'
      }`} />
    </div>
  );
};

const InfoCard = ({ icon, title, description, isDark }) => (
  <div className={`flex flex-col items-center p-10 rounded-3xl backdrop-blur-xl border transition-all duration-500 text-center group ${
    isDark 
      ? 'bg-white/5 border-white/10 hover:bg-white/10' 
      : 'bg-white border-slate-200 hover:border-indigo-200 shadow-sm hover:shadow-md'
  }`}>
    <div className={`mb-6 p-4 rounded-2xl transition-transform duration-500 group-hover:scale-110 ${
      isDark ? 'bg-white/5 text-indigo-400' : 'bg-indigo-50 text-indigo-600'
    }`}>
      {React.cloneElement(icon, { className: "w-8 h-8" })}
    </div>
    <h3 className={`text-xl font-semibold mb-3 tracking-wide transition-colors ${
      isDark ? 'text-white' : 'text-indigo-950'
    }`}>{title}</h3>
    <p className={`font-light leading-relaxed text-sm transition-colors ${
      isDark ? 'text-slate-400' : 'text-slate-500'
    }`}>
      {description}
    </p>
  </div>
);

export default LandingPage;
