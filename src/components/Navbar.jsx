import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Wifi, Sun, Moon, Languages } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const Navbar = () => {
  const location = useLocation();
  const { theme, language, toggleTheme, toggleLanguage, t } = useAppContext();

  const isDark = theme === 'dark';

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent py-6">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-3 group">
          <div className={`p-2 rounded-xl transition-colors ${isDark ? 'bg-white/5 group-hover:bg-white/10' : 'bg-slate-100 group-hover:bg-slate-200'}`}>
            <Wifi className={`w-6 h-6 ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`} />
          </div>
          <span className={`text-xl font-light tracking-widest transition-colors ${isDark ? 'text-white/90 group-hover:text-white' : 'text-indigo-950'}`}>
            İBB Wi-Fi
          </span>
        </Link>
        
        <div className="flex items-center space-x-8">
          <div className="flex items-center space-x-8 mr-4 pr-8 border-r border-white/10">
            <NavLink to="/" active={location.pathname === '/'} isDark={isDark}>{t.nav.home}</NavLink>
            <NavLink to="/map" active={location.pathname === '/map'} isDark={isDark}>{t.nav.map}</NavLink>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={toggleLanguage}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg border transition-all duration-300 text-xs font-medium tracking-tighter ${
                isDark 
                  ? 'border-white/10 text-white/50 hover:text-white hover:border-white/20' 
                  : 'border-slate-200 text-slate-500 hover:text-indigo-600 hover:border-indigo-200'
              }`}
            >
              <Languages className="w-4 h-4" />
              <span>{language.toUpperCase()}</span>
            </button>

            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg border transition-all duration-300 ${
                isDark 
                  ? 'border-white/10 text-white/50 hover:text-white hover:border-white/20' 
                  : 'border-slate-200 text-slate-500 hover:text-indigo-600 hover:border-indigo-200'
              }`}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

const NavLink = ({ to, children, active, isDark }) => (
  <Link 
    to={to} 
    className={`relative text-sm font-light tracking-[0.2em] uppercase transition-all duration-300 ${
      active 
        ? (isDark ? 'text-white' : 'text-indigo-600') 
        : (isDark ? 'text-white/50 hover:text-white' : 'text-slate-500 hover:text-indigo-600')
    }`}
  >
    {children}
    {active && (
      <div className={`absolute -bottom-2 left-0 w-full h-px shadow-[0_0_8px_rgba(129,140,248,0.8)] ${
        isDark ? 'bg-indigo-400' : 'bg-indigo-600'
      }`} />
    )}
  </Link>
);

export default Navbar;
