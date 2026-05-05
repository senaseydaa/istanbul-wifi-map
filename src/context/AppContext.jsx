import React, { createContext, useState, useContext, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState('dark'); // Default to dark as requested earlier
  const [language, setLanguage] = useState('tr');

  const translations = {
    tr: {
      nav: { home: 'Anasayfa', map: 'Harita' },
      landing: {
        title: 'İstanbul\'un Ücretsiz İnterneti',
        titleHighlight: 'Parmaklarınızın Ucunda',
        description: 'Şehrin her noktasında kesintisiz erişim sağlayan İBB Wi-Fi ağlarını harita üzerinden keşfedin.',
        button: 'Haritayı Keşfet',
        cards: [
          { title: '500+ Nokta', desc: 'İstanbul\'un her ilçesinde aktif erişim noktaları.' },
          { title: 'Hızlı Erişim', desc: 'Tek tıkla en yakın Wi-Fi noktasını bulun.' },
          { title: 'Güvenli Ağ', desc: 'İBB güvencesiyle şifreli ve güvenli deneyim.' }
        ]
      },
      map: {
        searchPlaceholder: 'Lokasyon veya ilçe ara...',
        searchButton: 'Ara',
        loading: 'Veriler Yükleniyor...',
        totalPoints: 'nokta gösteriliyor',
        total: 'Toplam',
        directions: 'Yol Tarifi Al',
        locationType: 'Konum Tipi',
        infoCenter: 'Bilgi için: 153 Çözüm Merkezi'
      }
    },
    en: {
      nav: { home: 'Home', map: 'Map' },
      landing: {
        title: 'Istanbul\'s Free Internet',
        titleHighlight: 'At Your Fingertips',
        description: 'Discover IBB Wi-Fi networks providing seamless access across every point of the city on the map.',
        button: 'Explore Map',
        cards: [
          { title: '500+ Points', desc: 'Active access points in every district of Istanbul.' },
          { title: 'Fast Access', desc: 'Find and connect to the nearest Wi-Fi in one click.' },
          { title: 'Secure Network', desc: 'Encrypted and secure experience with IBB assurance.' }
        ]
      },
      map: {
        searchPlaceholder: 'Search location or district...',
        searchButton: 'Search',
        loading: 'Loading Data...',
        totalPoints: 'points showing',
        total: 'Total',
        directions: 'Get Directions',
        locationType: 'Location Type',
        infoCenter: 'For Info: 153 Solution Center'
      }
    }
  };

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  const toggleLanguage = () => setLanguage(prev => prev === 'tr' ? 'en' : 'tr');

  const t = translations[language];

  return (
    <AppContext.Provider value={{ theme, language, toggleTheme, toggleLanguage, t }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
