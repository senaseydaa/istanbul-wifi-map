# Findings for IBB Wi-Fi Points Sheet

## Structure:
- **A: Sira_No** (Serial Number)
- **B: Lokasyon_Adi** (Location Name - used as Name)
- **C: Konum_Tipi** (Location Type)
- **D: Konum_Kodu** (Location Code)
- **E: Semt_Ilce** (District)
- **F: Enlem** (Latitude - contains 0s or unusable formats)
- **G: Boylam** (Longitude - contains 0s or unusable formats)

## Missing Data:
- **Address**: Not found as a separate column.
- **Phone**: Not found as a separate column.

## Recommendations:
- Use `Lokasyon_Adi` + `Semt_Ilce` + "Istanbul" for geocoding with Nominatim.
- Tooltips should show `Lokasyon_Adi` and `Semt_Ilce`.
- Popups will have limited info (Name, District, Code) since Address/Phone are missing.
