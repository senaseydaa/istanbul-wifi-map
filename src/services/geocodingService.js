import axios from 'axios';

const CACHE_KEY = 'istanbul_wifi_coords_cache';

const getCache = () => {
  const cache = localStorage.getItem(CACHE_KEY);
  return cache ? JSON.parse(cache) : {};
};

const setCache = (cache) => {
  localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
};

export const getCoordinates = async (locationName, district) => {
  const cache = getCache();
  const query = `${locationName}, ${district}, Istanbul, Turkey`;
  
  if (cache[query]) {
    return cache[query];
  }

  try {
    // Adding a delay to respect Nominatim's rate limit (1 request per second)
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const response = await axios.get('https://nominatim.openstreetmap.org/search', {
      params: {
        q: query,
        format: 'json',
        limit: 1,
      },
      headers: {
        'User-Agent': 'IstanbulWifiMap/1.0'
      }
    });

    if (response.data && response.data.length > 0) {
      const coords = {
        lat: parseFloat(response.data[0].lat),
        lon: parseFloat(response.data[0].lon),
      };
      
      cache[query] = coords;
      setCache(cache);
      return coords;
    }
  } catch (error) {
    console.error('Geocoding error for:', query, error);
  }
  
  return null;
};
