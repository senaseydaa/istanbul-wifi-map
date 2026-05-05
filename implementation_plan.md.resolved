# Istanbul IBB Wi-Fi Map Application Implementation Plan

A modern, mobile-responsive web application that displays free IBB Wi-Fi points across Istanbul on an interactive map.

## User Review Required

> [!IMPORTANT]
> The provided Google Sheet does not contain "Address" or "Phone Number" columns. I will use `Lokasyon_Adi` (Location Name) and `Semt_Ilce` (District) to construct search queries for Nominatim and display them in popups.

> [!NOTE]
> Geocoding via Nominatim API will be performed on the client side and cached in `localStorage` to comply with rate limits and improve performance.

## Proposed Changes

### Core Setup
- Initialize a React + Vite project.
- Install dependencies: `leaflet`, `react-leaflet`, `lucide-react`, `framer-motion`, `axios`, `papaparse` (for CSV parsing), `react-router-dom`.
- Configure Tailwind CSS with a premium color palette (Indigo/Blue/White).

### Components

#### [NEW] `LandingPage.jsx`
- Hero section with a background image of Istanbul and a clear Call to Action (CTA).
- Features section highlighting the benefits of free Wi-Fi.
- Smooth scroll and fade-in animations.

#### [NEW] `MapPage.jsx`
- A full-screen or large map interface.
- Sidebar or floating panel for searching/filtering locations (optional but adds value).
- `MapComponent` to wrap Leaflet logic.

#### [NEW] `MapComponent.jsx`
- Handles Leaflet map rendering.
- Manages markers with tooltips and popups.
- Custom marker icon for IBB Wi-Fi.

### Data & Geocoding
- `dataService.js`: Fetches and parses CSV from Google Sheets.
- `geocodingService.js`: Handles Nominatim API calls with `localStorage` caching.

## Verification Plan

### Automated Tests
- N/A (Manual verification prioritized for UI/UX).

### Manual Verification
1.  **Landing Page**: Verify responsiveness and animations.
2.  **Navigation**: Ensure seamless transition between Landing and Map pages.
3.  **Map Loading**: Verify that markers appear correctly after geocoding.
4.  **Caching**: Check `localStorage` to ensure coordinates are being saved.
5.  **Interactivity**: Hover on marker for tooltip (Name + District), click for popup (Details).
