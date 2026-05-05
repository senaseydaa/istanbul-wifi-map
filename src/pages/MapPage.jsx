import React, { useState, useEffect } from 'react';
import { fetchWifiData } from '../services/dataService';
import MapComponent from '../components/MapComponent';
import { Loader2, Search } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const MapPage = () => {
  const [points, setPoints] = useState([]);
  const [filteredPoints, setFilteredPoints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const { theme, t } = useAppContext();
  const isDark = theme === 'dark';

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const data = await fetchWifiData();
      setPoints(data);
      setFilteredPoints(data);
      setLoading(false);
    };

    loadData();
  }, []);

  const handleSearch = () => {
    if (!searchQuery.trim()) {
      setFilteredPoints(points);
      return;
    }
    
    const query = searchQuery.toLocaleLowerCase('tr-TR');
    const filtered = points.filter(p => {
      const loc = p.Lokasyon_Adi ? p.Lokasyon_Adi.toLocaleLowerCase('tr-TR') : '';
      const dist = p.Semt_Ilce ? p.Semt_Ilce.toLocaleLowerCase('tr-TR') : '';
      return loc.includes(query) || dist.includes(query);
    });
    setFilteredPoints(filtered);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  useEffect(() => {
    if (searchQuery === '') {
       setFilteredPoints(points);
    }
  }, [searchQuery, points]);

  return (
    <div className={`pt-16 h-screen flex flex-col transition-colors duration-500 ${isDark ? 'bg-[#0A0F1E]' : 'bg-white'}`}>
      <div className={`border-b transition-colors ${isDark ? 'bg-[#0A0F1E] border-white/5' : 'bg-white border-slate-100'} p-4`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-96 flex">
            <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${isDark ? 'text-slate-500' : 'text-slate-400'}`} />
            <input
              type="text"
              placeholder={t.map.searchPlaceholder}
              className={`w-full border rounded-l-xl py-2.5 pl-10 pr-4 transition-all font-light text-sm outline-none ${
                isDark 
                  ? 'bg-[#161B33] border-white/10 text-[#E0E7FF] placeholder:text-slate-500 focus:ring-1 focus:ring-indigo-500/30' 
                  : 'bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:ring-1 focus:ring-indigo-600/20'
              }`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button 
              onClick={handleSearch}
              className={`border border-l-0 px-8 rounded-r-xl transition-all duration-300 font-light tracking-widest text-xs uppercase ${
                isDark 
                  ? 'bg-[#0A0F1E] hover:bg-[#1C223D] text-white/90 border-white/10' 
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white border-indigo-600'
              }`}
            >
              {t.map.searchButton}
            </button>
          </div>
          
          {loading && (
            <div className="flex items-center space-x-3 text-indigo-400">
              <Loader2 className="w-5 h-5 animate-spin" />
              <span className="text-sm font-light italic">{t.map.loading}</span>
            </div>
          )}
          
          <div className={`text-sm font-light tracking-wide ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            {t.map.total} <span className={`font-bold ${isDark ? 'text-white' : 'text-indigo-600'}`}>{filteredPoints.length}</span> {t.map.totalPoints}
          </div>
        </div>
      </div>

      <div className="flex-1 relative">
        <MapComponent points={filteredPoints} />
      </div>
    </div>
  );
};

export default MapPage;
