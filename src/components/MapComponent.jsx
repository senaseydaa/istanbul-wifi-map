import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Tooltip, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Wifi, MapPin, Phone, Info } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

// Fix for default marker icons
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

// Custom Icon for WiFi
const wifiIcon = (isDark) => new L.DivIcon({
  html: `<div class="${isDark ? 'bg-indigo-600' : 'bg-indigo-600'} p-2 rounded-full border-2 border-white shadow-lg transform -translate-x-1/2 -translate-y-1/2">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>
         </div>`,
  className: 'custom-wifi-marker',
  iconSize: [32, 32],
  iconAnchor: [16, 16],
});

const MapUpdater = ({ points }) => {
  const map = useMap();
  useEffect(() => {
    if (points && points.length > 0) {
      if (points.length < 50) {
        const bounds = L.latLngBounds(points.map(p => [p.coords.lat, p.coords.lon]));
        map.flyToBounds(bounds, { padding: [50, 50], duration: 1.5, maxZoom: 14 });
      } else {
        map.flyTo([41.0082, 28.9784], 11, { duration: 1.5 });
      }
    }
  }, [points, map]);
  return null;
};

const MapComponent = ({ points }) => {
  const { theme, t } = useAppContext();
  const isDark = theme === 'dark';

  const darkUrl = "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png";
  const lightUrl = "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";

  return (
    <MapContainer 
      center={[41.0082, 28.9784]} 
      zoom={11} 
      className="w-full h-full"
      zoomControl={false}
    >
      <MapUpdater points={points} />
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url={isDark ? darkUrl : lightUrl}
      />
      
      {points.map((point, index) => (
        <Marker 
          key={point.Sira_No || index} 
          position={[point.coords.lat, point.coords.lon]}
          icon={wifiIcon(isDark)}
        >
          <Tooltip direction="top" offset={[0, -10]} opacity={1}>
            <div className="font-bold">{point.Lokasyon_Adi}</div>
            <div className="text-xs opacity-80">{point.Semt_Ilce}</div>
          </Tooltip>
          
          <Popup>
            <div className={`p-4 min-w-[250px] transition-colors ${isDark ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}`}>
              <div className="flex items-center space-x-2 mb-3">
                <Wifi className="w-5 h-5 text-indigo-500" />
                <h3 className="font-bold text-lg leading-tight">{point.Lokasyon_Adi}</h3>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-start space-x-2">
                  <MapPin className="w-4 h-4 text-slate-400 mt-1 shrink-0" />
                  <p className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                    {point.Lokasyon_Adi}, {point.Semt_Ilce}, İstanbul
                  </p>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Info className="w-4 h-4 text-slate-400 shrink-0" />
                  <p className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                    {t.map.locationType}: <span className="text-indigo-500 font-medium">{point.Konum_Tipi}</span>
                  </p>
                </div>

                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                  <p className="text-sm text-slate-400 italic font-light">
                    {t.map.infoCenter}
                  </p>
                </div>
              </div>
              
              <button 
                className="w-full mt-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition-all shadow-lg shadow-indigo-500/20"
                onClick={() => window.open(`https://www.google.com/maps/dir/?api=1&destination=${point.coords.lat},${point.coords.lon}`, '_blank')}
              >
                {t.map.directions}
              </button>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default MapComponent;
