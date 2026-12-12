/**
 * MisrNav Smart Offline Utilities:
 * 1. Offline Interactive Schematic Metro & Transit Map
 * 2. Emergency Offline SOS & Nearest Safe Hub Generator
 * 3. Cairo Microbus Explorer & Passenger Audio Callouts (نادي على المحطة)
 * 4. Multi-Modal Fuel, Uber/Careem & Public Transit Cost Comparison
 * 5. Offline Qibla Direction & Egyptian Prayer Times Calculator
 * 6. Transit Timetable, Live Operating Status & Last-Train Countdown
 */
(function (global) {
  'use strict';

  // ---------------- 1. Timetables & Operating Hours ----------------
  const OPERATING_HOURS = {
    metro: {
      openHour: 5,
      openMin: 15,
      closeHour: 0, // Midnight
      closeMin: 30, // 00:30 AM
      nameEn: 'Cairo Metro (Lines 1, 2, 3)',
      nameAr: 'مترو القاهرة (الخطوط 1، 2، 3)',
      ramadanCloseHour: 1,
      ramadanCloseMin: 30,
    },
    lrt: {
      openHour: 6,
      openMin: 0,
      closeHour: 23,
      closeMin: 0,
      nameEn: 'LRT Light Rail Transit',
      nameAr: 'القطار الكهربائي الخفيف LRT',
    },
    rail: {
      openHour: 4,
      openMin: 30,
      closeHour: 23,
      closeMin: 50,
      nameEn: 'Egyptian Railways (Sekka)',
      nameAr: 'سكك حديد مصر',
    },
  };

  function getTransitStatus(mode = 'metro') {
    const now = new Date();
    const curHour = now.getHours();
    const curMin = now.getMinutes();
    const curTimeVal = curHour * 60 + curMin;

    const sched = OPERATING_HOURS[mode] || OPERATING_HOURS.metro;
    const openTimeVal = sched.openHour * 60 + sched.openMin;
    const closeTimeVal = (sched.closeHour === 0 ? 24 : sched.closeHour) * 60 + sched.closeMin;

    let isOpen = false;
    let minsUntilClose = 0;
    let minsUntilOpen = 0;

    if (curTimeVal >= openTimeVal && curTimeVal < closeTimeVal) {
      isOpen = true;
      minsUntilClose = closeTimeVal - curTimeVal;
    } else {
      isOpen = false;
      if (curTimeVal < openTimeVal) {
        minsUntilOpen = openTimeVal - curTimeVal;
      } else {
        minsUntilOpen = (24 * 60 - curTimeVal) + openTimeVal;
      }
    }

    return {
      mode,
      isOpen,
      nameEn: sched.nameEn,
      nameAr: sched.nameAr,
      minsUntilClose,
      minsUntilOpen,
      formattedClose: `${String(sched.closeHour).padStart(2, '0')}:${String(sched.closeMin).padStart(2, '0')}`,
      formattedOpen: `${String(sched.openHour).padStart(2, '0')}:${String(sched.openMin).padStart(2, '0')}`,
    };
  }

  // ---------------- 2. Multi-Modal Travel & Fuel Cost Calculator ----------------
  // Standard Egyptian market prices (Dec 2026 / current rates)
  const FUEL_PRICES_EGP = {
    petrol80: 13.75,
    petrol92: 15.25,
    petrol95: 17.00,
  };

  function calculateMultiModalCost(distanceKm, transitFareEgp = 10) {
    const km = Math.max(0.1, distanceKm || 1);
    
    // Average fuel consumption: 8.5 Liters / 100 km in Cairo traffic
    const litersUsed = (km / 100) * 8.5;
    const fuelCost92 = Math.round(litersUsed * FUEL_PRICES_EGP.petrol92);

    // Ride-hailing estimate (Cairo base fare 16 EGP + 4.25 EGP/km + 0.85/min)
    const estMinutes = Math.round((km / 25) * 60);
    const rideHailingEst = Math.max(25, Math.round(18 + (km * 4.4) + (estMinutes * 0.9)));

    // Microbus baseline (corridor fare)
    const microbusFare = km <= 6 ? 7 : km <= 14 ? 10 : 15;

    return {
      distanceKm: km,
      litersFuel: Number(litersUsed.toFixed(1)),
      fuelCost92,
      rideHailingEst,
      transitFareEgp: transitFareEgp || 10,
      microbusFare,
      savingsVsRideHailing: Math.max(0, rideHailingEst - (transitFareEgp || 10)),
    };
  }

  // ---------------- 3. Microbus Phrases & Corridor Soundboard ----------------
  const MICROBUS_PHRASES = [
    { id: 'side', ar: 'على جنب يا أسطى لو سمحت', en: 'Drop me off at the curb please', phon: 'Ala gamb ya osta' },
    { id: 'next', ar: 'نازل المحطة الجاية', en: 'Getting off at the next stop', phon: 'Nazel el mahata el gaya' },
    { id: 'back', ar: 'أي حد ورا معاه فلوس؟', en: 'Anyone in the back passing fare?', phon: 'Ay had wara maah feloos?' },
    { id: 'keep', ar: 'خلي الباقي معاك يا أسطى', en: 'Keep the change', phon: 'Khaly el baqy ma\'ak' },
    { id: 'ramses', ar: 'رمسيس رمسيس مباشرة', en: 'Ramses direct', phon: 'Ramses Ramses Mobashara' },
    { id: 'giza', ar: 'ميدان الجيزة يا كابتن', en: 'Giza Square', phon: 'Midan El Giza' },
    { id: 'tagamoa', ar: 'التجمع الخامس يا ريس', en: 'Fifth Settlement / New Cairo', phon: 'El Tagamoa' },
  ];

  const POPULAR_CORRIDORS = [
    { fromAr: 'ميدان رمسيس', toAr: 'المعادي / صقر قريش', fromEn: 'Ramses', toEn: 'Maadi', fare: '10 EGP' },
    { fromAr: 'ميدان الجيزة', toAr: 'مدينة 6 أكتوبر / الحصري', fromEn: 'Giza Square', toEn: '6th of October', fare: '15 EGP' },
    { fromAr: 'العباسية', toAr: 'التجمع الخامس / الجامعة الأمريكية', fromEn: 'Abbassia', toEn: 'AUC / New Cairo', fare: '15 EGP' },
    { fromAr: 'شبرا الخيمة', toAr: 'وسط البلد / التحرير', fromEn: 'Shubra', toEn: 'Downtown / Tahrir', fare: '8 EGP' },
    { fromAr: 'حلوان', toAr: 'موقف المنيب', fromEn: 'Helwan', toEn: 'El-Mounib Hub', fare: '12 EGP' },
    { fromAr: 'مدينة نصر', toAr: 'مصر الجديدة / روكسي', fromEn: 'Nasr City', toEn: 'Roxy / Heliopolis', fare: '8 EGP' },
  ];

  function speakPhrase(phraseObj) {
    if (window.MisrUX && typeof window.MisrUX.speak === 'function') {
      window.MisrUX.speak(phraseObj.en, phraseObj.ar, true);
    } else if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(phraseObj.ar);
      u.lang = 'ar-EG';
      u.rate = 0.92;
      u.pitch = 1.02;
      u.volume = 1.0;
      window.speechSynthesis.speak(u);
    }
  }

  // ---------------- 4. Offline Qibla Direction & Solar Prayer Times ----------------
  const MECCA_COORDS = { lat: 21.4225, lon: 39.8262 };

  function calculateQiblaBearing(lat, lon) {
    const lat1 = (lat * Math.PI) / 180;
    const lat2 = (MECCA_COORDS.lat * Math.PI) / 180;
    const dLon = ((MECCA_COORDS.lon - lon) * Math.PI) / 180;

    const y = Math.sin(dLon);
    const x = Math.cos(lat1) * Math.tan(lat2) - Math.sin(lat1) * Math.cos(dLon);
    const bearing = (Math.atan2(y, x) * 180) / Math.PI;
    return (bearing + 360) % 360;
  }

  // Accurate Astronomical Offline Prayer Time Formulas (General Egyptian Survey Authority Method)
  function calculatePrayerTimes(lat, lon, date = new Date()) {
    const d = new Date(date);
    const dayOfYear = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24);
    
    // Solar declination & equation of time approx
    const b = (2 * Math.PI * (dayOfYear - 81)) / 365;
    const eot = 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b); // minutes
    const declination = 23.45 * Math.sin(((dayOfYear - 81) * 2 * Math.PI) / 365); // degrees
    const declRad = (declination * Math.PI) / 180;
    const latRad = (lat * Math.PI) / 180;

    // Solar noon (Dhuhr) in local Egypt time (UTC+2 standard)
    const timeZoneOffsetHours = 2; // Egypt standard time
    const solarNoonMin = 720 - 4 * lon - eot + timeZoneOffsetHours * 60;

    // Hour angle calculation for an altitude angle
    function getHourAngle(angleDeg) {
      const angleRad = (angleDeg * Math.PI) / 180;
      const cosH = (Math.sin(angleRad) - Math.sin(latRad) * Math.sin(declRad)) / (Math.cos(latRad) * Math.cos(declRad));
      if (cosH > 1 || cosH < -1) return null;
      return (Math.acos(cosH) * 180) / Math.PI;
    }

    // Egyptian General Authority of Survey: Fajr 19.5°, Isha 17.5°
    const fajrHA = getHourAngle(-19.5) || 105;
    const sunriseHA = getHourAngle(-0.833) || 90;
    const ishaHA = getHourAngle(-17.5) || 105;

    // Asr (Shafi'i: shadow length = object + noon shadow)
    const noonShadow = Math.tan(Math.abs(latRad - declRad));
    const asrAltitude = (Math.atan(1 / (1 + noonShadow)) * 180) / Math.PI;
    const asrHA = getHourAngle(asrAltitude) || 45;

    const formatMins = (mins) => {
      const total = (mins + 1440) % 1440;
      const h = Math.floor(total / 60);
      const m = Math.floor(total % 60);
      return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    };

    return {
      fajr: formatMins(solarNoonMin - fajrHA * 4),
      sunrise: formatMins(solarNoonMin - sunriseHA * 4),
      dhuhr: formatMins(solarNoonMin),
      asr: formatMins(solarNoonMin + asrHA * 4),
      maghrib: formatMins(solarNoonMin + sunriseHA * 4 + 3), // +3 min buffer
      isha: formatMins(solarNoonMin + ishaHA * 4),
      qiblaBearing: Math.round(calculateQiblaBearing(lat, lon)),
    };
  }

  // ---------------- 5. Emergency Offline SOS Generator ----------------
  function generateSosPayload(userLoc, pois = []) {
    const lat = userLoc ? userLoc.lat : 30.0444;
    const lon = userLoc ? userLoc.lon : 31.2357;
    const acc = userLoc && userLoc.accuracy ? Math.round(userLoc.accuracy) : 15;

    // Find closest hospital, police station, or transit hub from POIs
    let nearestHospital = null;
    let nearestPolice = null;

    function dist(p) {
      const R = 6371000;
      const p1 = (lat * Math.PI) / 180;
      const p2 = (p.la * Math.PI) / 180;
      const dp = p2 - p1;
      const dl = ((p.lo - lon) * Math.PI) / 180;
      const a = Math.sin(dp * 0.5) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin(dl * 0.5) ** 2;
      return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    }

    for (const p of pois) {
      const d = dist(p);
      if (p.c === 'hospital') {
        if (!nearestHospital || d < nearestHospital.distM) nearestHospital = { ...p, distM: Math.round(d) };
      } else if (p.c === 'police') {
        if (!nearestPolice || d < nearestPolice.distM) nearestPolice = { ...p, distM: Math.round(d) };
      }
    }

    const mapLink = `https://maps.google.com/?q=${lat.toFixed(5)},${lon.toFixed(5)}`;
    const hospStrAr = nearestHospital ? `\nأقرب مستشفى: ${nearestHospital.n || nearestHospital.a} (${(nearestHospital.distM / 1000).toFixed(1)} كم)` : '';
    const hospStrEn = nearestHospital ? `\nNearest Hospital: ${nearestHospital.n || nearestHospital.a} (${(nearestHospital.distM / 1000).toFixed(1)} km)` : '';
    const polStrAr = nearestPolice ? `\nأقرب نقطة شرطة: ${nearestPolice.n || nearestPolice.a} (${(nearestPolice.distM / 1000).toFixed(1)} كم)` : '';

    const textAr = `🚨 نداء طوارئ SOS! أحتاج مساعدة في موقعي الحالي:\nالإحداثيات: ${lat.toFixed(5)}, ${lon.toFixed(5)} (دقة ${acc}م)\nرابط الخريطة: ${mapLink}${hospStrAr}${polStrAr}`;
    const textEn = `🚨 SOS Emergency! Need assistance at my location:\nCoordinates: ${lat.toFixed(5)}, ${lon.toFixed(5)} (acc ~${acc}m)\nMap: ${mapLink}${hospStrEn}`;

    return {
      lat,
      lon,
      accuracyM: acc,
      textAr,
      textEn,
      mapLink,
      nearestHospital,
      nearestPolice,
      policeTel: '122',
      ambulanceTel: '123',
    };
  }

  // ---------------- 6. Schematic Metro SVG Diagram ----------------
  function getSchematicMetroSvg() {
    return `
<svg viewBox="0 0 920 620" class="schematic-svg" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="2" stdDeviation="4" flood-color="#000" flood-opacity="0.6"/>
    </filter>
  </defs>

  <!-- Background grid subtle -->
  <rect width="100%" height="100%" fill="#07090e" rx="12"/>
  <g stroke="rgba(255,255,255,0.04)" stroke-width="1">
    <line x1="0" y1="100" x2="920" y2="100"/>
    <line x1="0" y1="200" x2="920" y2="200"/>
    <line x1="0" y1="300" x2="920" y2="300"/>
    <line x1="0" y1="400" x2="920" y2="400"/>
    <line x1="0" y1="500" x2="920" y2="500"/>
  </g>

  <!-- LINE 1 (Blue): Helwan to New El-Marg -->
  <path d="M 460 580 L 460 480 L 460 380 L 460 280 L 520 200 L 600 130 L 700 80"
        stroke="#3b82f6" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  
  <!-- LINE 2 (Red): El-Mounib to Shubra -->
  <path d="M 320 540 L 370 470 L 410 410 L 460 350 L 510 320 L 530 250 L 530 140 L 490 80"
        stroke="#ef4444" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>

  <!-- LINE 3 (Green): Rod El-Farag / Cairo Univ -> Adly Mansour -->
  <path d="M 220 210 L 320 270 L 420 310 L 480 320 L 540 320 L 640 280 L 760 230 L 860 190"
        stroke="#10b981" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <path d="M 230 420 L 320 360 L 420 310"
        stroke="#10b981" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2,2" fill="none"/>

  <!-- LRT (Amber): Adly Mansour to New Capital -->
  <path d="M 860 190 L 890 190 L 900 280 L 890 400"
        stroke="#f59e0b" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>

  <!-- INTERCHANGES (Dual Rings) -->
  <!-- Sadat (L1 & L2) -->
  <g class="metro-node" transform="translate(460, 350)" data-id="sadat" filter="url(#glow)">
    <circle r="11" fill="#fff" stroke="#000" stroke-width="2"/>
    <circle r="5" fill="#ef4444"/>
    <text x="-16" y="5" text-anchor="end" fill="#fff" font-size="12" font-weight="bold">Sadat السادات</text>
  </g>

  <!-- Shohadaa / Ramses (L1 & L2) -->
  <g class="metro-node" transform="translate(530, 250)" data-id="al-shohadaa" filter="url(#glow)">
    <circle r="11" fill="#fff" stroke="#000" stroke-width="2"/>
    <circle r="5" fill="#3b82f6"/>
    <text x="16" y="5" fill="#fff" font-size="12" font-weight="bold">Al-Shohadaa الشهداء (رمسيس)</text>
  </g>

  <!-- Attaba (L2 & L3) -->
  <g class="metro-node" transform="translate(510, 320)" data-id="attaba" filter="url(#glow)">
    <circle r="11" fill="#fff" stroke="#000" stroke-width="2"/>
    <circle r="5" fill="#10b981"/>
    <text x="16" y="18" fill="#fff" font-size="12" font-weight="bold">Attaba العتبة</text>
  </g>

  <!-- Nasser (L1 & L3) -->
  <g class="metro-node" transform="translate(470, 305)" data-id="nasser" filter="url(#glow)">
    <circle r="9" fill="#fff" stroke="#000" stroke-width="2"/>
    <circle r="4" fill="#3b82f6"/>
    <text x="-14" y="-8" text-anchor="end" fill="#7dd3fc" font-size="11">Nasser ناصر</text>
  </g>

  <!-- Kit Kat (L3 Branch Split) -->
  <g class="metro-node" transform="translate(420, 310)" data-id="kit-kat" filter="url(#glow)">
    <circle r="10" fill="#fff" stroke="#000" stroke-width="2"/>
    <circle r="5" fill="#10b981"/>
    <text x="-14" y="-8" text-anchor="end" fill="#6ee7b7" font-size="11" font-weight="bold">Kit Kat الكيت كات</text>
  </g>

  <!-- Adly Mansour (L3 + LRT Hub) -->
  <g class="metro-node" transform="translate(860, 190)" data-id="adly-mansour" filter="url(#glow)">
    <circle r="12" fill="#fff" stroke="#f59e0b" stroke-width="3"/>
    <circle r="6" fill="#10b981"/>
    <text x="0" y="-18" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="bold">Adly Mansour عدلي منصور (محطة مركزية)</text>
  </g>

  <!-- Terminals -->
  <g class="metro-node" transform="translate(460, 580)" data-id="helwan">
    <circle r="7" fill="#3b82f6" stroke="#fff" stroke-width="2"/>
    <text x="14" y="5" fill="#93c5fd" font-size="11">Helwan حلوان</text>
  </g>
  <g class="metro-node" transform="translate(700, 80)" data-id="new-el-marg">
    <circle r="7" fill="#3b82f6" stroke="#fff" stroke-width="2"/>
    <text x="14" y="5" fill="#93c5fd" font-size="11">New El-Marg المرج الجديدة</text>
  </g>
  <g class="metro-node" transform="translate(320, 540)" data-id="el-mounib">
    <circle r="7" fill="#ef4444" stroke="#fff" stroke-width="2"/>
    <text x="-14" y="5" text-anchor="end" fill="#fca5a5" font-size="11">El-Mounib المنيب</text>
  </g>
  <g class="metro-node" transform="translate(490, 80)" data-id="shubra-el-kheima">
    <circle r="7" fill="#ef4444" stroke="#fff" stroke-width="2"/>
    <text x="-14" y="5" text-anchor="end" fill="#fca5a5" font-size="11">Shubra شبرا الخيمة</text>
  </g>
  <g class="metro-node" transform="translate(230, 420)" data-id="cairo-university">
    <circle r="9" fill="#fff" stroke="#10b981" stroke-width="2"/>
    <circle r="4" fill="#ef4444"/>
    <text x="-14" y="5" text-anchor="end" fill="#a7f3d0" font-size="11">Cairo Univ جامعة القاهرة</text>
  </g>

  <!-- Legend -->
  <g transform="translate(25, 480)" fill="#fff" font-size="11">
    <rect x="-10" y="-15" width="230" height="120" rx="8" fill="rgba(15,23,42,0.85)" stroke="rgba(255,255,255,0.1)"/>
    <circle cx="8" cy="8" r="5" fill="#3b82f6"/><text x="24" y="12">Line 1 (Helwan ↔ Marg)</text>
    <circle cx="8" cy="30" r="5" fill="#ef4444"/><text x="24" y="34">Line 2 (Mounib ↔ Shubra)</text>
    <circle cx="8" cy="52" r="5" fill="#10b981"/><text x="24" y="56">Line 3 (Rod Farag ↔ Adly M.)</text>
    <circle cx="8" cy="74" r="5" fill="#f59e0b"/><text x="24" y="78">LRT (Capital ↔ 10th Ram.)</text>
  </g>
</svg>
`;
  }

  // Export
  global.MisrTools = {
    OPERATING_HOURS,
    FUEL_PRICES_EGP,
    MICROBUS_PHRASES,
    POPULAR_CORRIDORS,
    getTransitStatus,
    calculateMultiModalCost,
    speakPhrase,
    calculateQiblaBearing,
    calculatePrayerTimes,
    generateSosPayload,
    getSchematicMetroSvg,
  };
})(window);
