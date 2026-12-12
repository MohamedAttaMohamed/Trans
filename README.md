# MisrNav (Hukuf Map + Sekka + Tariqi)

**100% Offline Egyptian Vector Map, A* Road Routing & Multi-Modal Transit Navigator**

MisrNav is a privacy-first, installable navigation and transit application built for everyday movement across Egypt. It combines offline vector mapping, road and multimodal routing, live GPS guidance, Egyptian transit information, emergency tools, and saved places in one bilingual Arabic/English experience.

The app runs as a static web application and can be installed as a PWA on supported browsers. With a service worker, web app manifest, and bundled WebAssembly assets, its core map, routing, and utility features remain usable without a network connection. No API keys, backend account, analytics service, or cloud database is required.

---

## 📖 About & The Idea

Egypt's mobility environment is fragmented: major transit networks, informal microbuses, railways, road traffic, restricted zones, and weak mobile coverage can affect the same journey. MisrNav was created to help commuters, travelers, and people in low-connectivity areas make decisions with one consistent, local-first tool.

**MisrNav** brings three complementary capabilities into one offline-first application:
1. **Hukuf Map**: Compact WebAssembly vector map of Egypt, 105K-node A* arterial routing, personal survival pins (Home, Work/Uni, Flag, Urgent, Star, Breadcrumbs), and arterial Microbus safe-zones.
2. **Sekka & Transport**: Complete bilingual transit graph covering Cairo Metro Lines 1, 2, 3, LRT, Monorail East, Ring Road BRT, and 18 Egyptian Railways inter-city stations—complete with EGP fare estimation and operating timetables.
3. **Tariqi**: Restricted / military zone overlays with route intersection warnings and native Arabic RTL label shaping.

**Core Philosophy:** Keep essential journeys understandable and usable offline. Map tiles, routing data, station knowledge, search, navigation utilities, and personal data stay on the device, while the interface works in both English and Arabic with RTL support.

---

## 🛠️ Technologies & Stack

| Layer | Technologies Used |
|-------|-------------------|
| **Map Rendering** | MapLibre GL JS, PMTiles (`pmtiles.js`), Mapbox GL RTL Text Plugin (`mapbox-gl-rtl-text.js`) |
| **Offline Data & Binary Storage** | WebAssembly (`.wasm`) memory-mapped archives (`egypt_tiles.wasm`, `egypt_roads.wasm`, `egypt_glyphs.wasm`), JSON Geo-datasets |
| **Routing & Graph Algorithms** | Custom HKRG v2 Contracted Graph A* Router (`binary_router.js`), Transfer-penalized Multi-Modal Transit BFS/Dijkstra (`transit_planner.js`), Point-in-Polygon zone checks |
| **Frontend & UI** | Vanilla ES6+ JavaScript, HTML5, CSS3 (AMOLED Dark & WCAG AA High Contrast, CSS Logical/RTL support), Inline SVG (Schematic Metro Map) |
| **Device & Browser APIs** | Geolocation API, DeviceOrientation Compass, Web Speech API (`speechSynthesis` AR/EN TTS), Vibration API (Haptics), `localStorage`, Clipboard API, Web Share/File APIs, and JSON backup/restore |
| **Offline Installation** | Web App Manifest, SVG app icon, and Service Worker cache for the app shell, map assets, routing assets, and data |
| **Testing & Validation** | Python `unittest` launch smoke tests, HTTP asset verification, browser runtime validation, and static WebAssembly asset checks |
| **Astronomical & Utility Math** | Offline Solar Declination & Equation of Time (Egyptian General Authority of Survey prayer times), Spherical Trigonometry (Qibla bearing & Haversine) |
| **Deployment** | Zero-build static bundle compatible with any HTTP server, PWA/WebView (Flutter & React Native), or `xloaderx9.html` / `xupdaterx9.html` pipeline |

---

## 🚀 Key Features

### 🗺️ **Offline Map & Routing**
- **Offline Vector Map of Egypt**: 8.4 MB WASM-backed PMTiles (`data/egypt_tiles.wasm`) with Arabic/English RTL shaping (`mapbox-gl-rtl-text.js`) and Noto Sans glyphs (`data/egypt_glyphs.wasm`).
- **Offline A\* Road Router**: 105,605 intersections and 181,443 edges (`data/egypt_roads.wasm`) supporting Walk and Drive modes.
- **5,611+ Curated POIs & Aliases**: Instant search with Google Maps link parsing (`@lat,lon`, `!3d!4d`, `q=`, `ll=`, short links) and coordinate lookup.
- **Clutter Masking & Off-Route Detection**: 1.4 km proximity clutter masking during active navigation, live GPS speed/bearing HUD, and automatic off-route recalculation.

### 🚌 **Multi-Modal Transit & Rail**
- **Cairo Metro (Lines 1, 2, 3)**: 200+ stations with interchange highlighting and bilingual labels.
- **LRT & Monorail East**: Cairo ↔ New Administrative Capital & 10th of Ramadan branch.
- **BRT (Bus Rapid Transit)**: Ring Road rapid transit corridor stations.
- **Egyptian Railways (Sekka)**: 18 major inter-city stations across Delta, Canal Cities, Suez, and Upper Egypt (Cairo ↔ Alexandria ↔ Luxor ↔ Aswan).
- **Microbus Safe-Zones**: Emerald pickup safe-zones at arterial hubs with 220m radius proximity alerts.
- **Egyptian Fare Estimator (EGP)**: Automatic ticket cost estimation across Metro tiers (8 / 10 / 15 / 20 EGP), LRT, Monorail, BRT, Microbus, and Railways.

### ⚡ **Offline Utilities & Safety Tools (`misr_tools.js`)**
- **Interactive Schematic Metro Map**: Pure-SVG tube-style diagram with tap-to-route interchanges.
- **Emergency SOS Generator (`🚨`)**: Generates bilingual Arabic/English SOS payloads with live GPS coordinates, accuracy, nearest hospital/police station, and one-tap SMS / `122` / `123` dialer links.
- **Microbus Line Explorer & Passenger Callouts**: Popular Cairo corridors with Arabic TTS passenger callouts (*"نادي على المحطة"*).
- **Fuel & Ride-Hailing Cost Comparison**: Compares Public Transit vs. Microbus vs. Private Car Fuel (92-octane EGP) vs. Uber/Careem estimates.
- **Offline Qibla & Egyptian Prayer Times**: Astronomical solar calculations (Egyptian General Authority of Survey method) and live Qibla compass bearing.
- **Live Operating Timetables**: First/last train and open/closed status for Metro, LRT, and Railways.

### 🎨 **UI/UX, Accessibility & Privacy**
- **Bilingual Arabic RTL / English**: Instant UI and map label switching (`ع` / `EN`).
- **Voice Guidance & Haptics**: Offline Web Speech TTS (Arabic & English) + turn vibration feedback.
- **Natural Bilingual Audio**: Queued, deduplicated Arabic/Egyptian and English speech with automatic high-quality local voice selection and clearer navigation phrasing.
- **WCAG AA High-Contrast Mode**: Toggleable AMOLED dark / high-contrast theme (`◐`).
- **Map Layer Filters (`🗺`)**: Independently toggle Metro/Rail lines, Stations, Military/Restricted Zones (`Tariqi`), and POIs.
- **Tap-to-Inspect**: Tap any station or restricted zone on the map for details and quick routing.
- **Offline Backup & Restore**: Export and import Home, Work/Uni, Flag/Star/Urgent pins, and Breadcrumbs as local JSON files.
- **Zero Tracking**: 100% local `localStorage`, zero analytics, zero cloud dependencies.

---

## 📁 Project Structure

```text
├── index.html                   # Main entry point
├── xloaderx9.html               # Pipeline loader
├── xupdaterx9.html              # Pipeline updater
├── version.json                 # Build metadata
├── app.js                       # Core map, search, GPS, routing & UI controller
├── binary_router.js             # HKRG v2 WASM A* road router
├── transit_planner.js           # Metro, LRT, Monorail, BRT, Microbus & ENR planner
├── rail_overlay.js              # GeoJSON overlays for rail, BRT & military zones
├── misr_tools.js                # Schematic SVG map, SOS, Cost, Qibla, Timetables
├── ux_features.js               # Bilingual i18n, RTL, TTS voice, haptics, contrast
├── personal_store.js            # Local places, breadcrumbs & JSON export/import
├── google_maps_links.js         # Google Maps URL & coordinate parser
├── tracking_mode.js             # Live GPS telemetry, off-route & safe-zone engine
├── sync.js                      # Offline sync helper
├── styles.css                   # AMOLED Dark & High Contrast styles
├── manifest.json                # Installable PWA metadata
├── sw.js                        # Offline app-shell and asset cache
├── icons/
│   └── misrnav.svg              # PWA application icon
├── tests/
│   └── smoke_test.py            # Launch and required-file smoke tests
├── data/
│   ├── egypt_tiles.wasm         # Offline Egypt vector map tiles
│   ├── egypt_roads.wasm         # Offline A* road graph
│   ├── egypt_glyphs.wasm        # Font glyphs
│   ├── egypt_poi.json           # 5,611 curated POIs
│   ├── harkhuf_intel.json       # Microbus hubs & corridors
│   └── rail_tracks.json         # Metro, LRT & Monorail geometries
├── lib/                         # MapLibre GL JS, PMTiles, RTL text plugin
└── documentation/
    ├── APPLICATION_OVERVIEW.md
    └── TECHNICAL_ARCHITECTURE.md
```

---

## ▶️ Running Locally

Serve the root directory with any static web server:

```bash
python3 -m http.server 8080
```

Then open [http://localhost:8080/](http://localhost:8080/) in your browser.

For the full offline/PWA experience, serve over localhost or HTTPS. Add MisrNav to the home screen from a supported browser; the app shell and bundled map assets are cached for offline use.

## Testing

```bash
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```


---

## 👤 Author & Bio

**Mohamed Atta Mohamed**  
Software engineer and systems builder creating practical, privacy-respecting geospatial tools for Egypt. Mohamed Atta Mohamed designs and develops MisrNav around local-first software, accessible bilingual interfaces, offline navigation, public-transit planning, and resilient experiences for low-connectivity environments.

- **GitHub:** [@MohamedAttaMohamed](https://github.com/MohamedAttaMohamed)
- **Repository:** [MohamedAttaMohamed/Trans](https://github.com/MohamedAttaMohamed/Trans)
