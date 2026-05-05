import axios from 'axios';
import Papa from 'papaparse';

const SHEET_URL = 'https://docs.google.com/spreadsheets/d/1nCk2gl3H7p7dM94QNCVvnY1FFUW5Qe9uI30yno60cYU/export?format=csv';

const cleanCoordinate = (coordStr) => {
  if (!coordStr) return null;
  const str = String(coordStr).trim();
  if (str === '0' || str === '') return null;
  // Remove all dots and commas
  const cleanStr = str.replace(/[.,]/g, '');
  if (cleanStr.length < 2) return null;
  // Insert decimal point after the first 2 characters
  const formatted = cleanStr.substring(0, 2) + '.' + cleanStr.substring(2);
  const num = parseFloat(formatted);
  return isNaN(num) ? null : num;
};

export const fetchWifiData = async () => {
  try {
    const response = await axios.get(SHEET_URL);
    const results = Papa.parse(response.data, {
      header: true,
      skipEmptyLines: true,
      transformHeader: header => header.trim()
    });
    
    if (results.data.length > 0) {
      console.log("Örnek raw veri:", results.data[0]);
    }
    
    const validData = results.data
      .map(item => ({
        ...item,
        coords: cleanCoordinate(item.Enlem) && cleanCoordinate(item.Boylam) 
          ? { lat: cleanCoordinate(item.Enlem), lon: cleanCoordinate(item.Boylam) }
          : null
      }))
      .filter(item => item.coords !== null); // Keep only points with valid coordinates

    console.log(`Çekilen ve temizlenen geçerli nokta sayısı: ${validData.length}`);
    return validData;
  } catch (error) {
    console.error('Error fetching WiFi data:', error);
    // Fallback data if fetch fails
    return [
      {
        "Sira_No": "1",
        "Lokasyon_Adi": "Sultanahmet Meydanı (Hata Verisi)",
        "Konum_Tipi": "Meydan",
        "Semt_Ilce": "Fatih",
        "coords": { lat: 41.0054, lon: 28.9768 }
      }
    ];
  }
};
