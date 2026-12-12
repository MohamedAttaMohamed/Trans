(function () {
  const TRACK_META = {
    line_1: { name: 'Metro Line 1 (Helwan ↔ New El-Marg)', nameAr: 'المترو الخط الأول (حلوان ↔ المرج الجديدة)', short: 'M1', color: '#3b82f6' },
    line_2: { name: 'Metro Line 2 (El-Mounib ↔ Shubra)', nameAr: 'المترو الخط الثاني (المنيب ↔ شبرا)', short: 'M2', color: '#ef4444' },
    line_3: { name: 'Metro Line 3 (Adly Mansour ↔ Rod El-Farag)', nameAr: 'المترو الخط الثالث (عدلي منصور ↔ روض الفرج)', short: 'M3', color: '#10b981' },
    line_3_cu: { name: 'Metro Line 3 (Kit Kat ↔ Cairo Univ)', nameAr: 'المترو الخط الثالث (الكيت كات ↔ جامعة القاهرة)', short: 'M3', color: '#10b981' },
    lrt_main_ab: { name: 'LRT (Adly Mansour ↔ New Capital)', nameAr: 'القطار الكهربائي الخفيف (عدلي منصور ↔ العاصمة)', short: 'LRT', color: '#f59e0b' },
    lrt_branch_ab: { name: 'LRT (10th of Ramadan Branch)', nameAr: 'القطار الكهربائي الخفيف (فرع العاشر)', short: 'LRT', color: '#f59e0b' },
    mono_east_ab: { name: 'Monorail East (Cairo Fair ↔ New Capital)', nameAr: 'مونوريل شرق النيل (أرض المعارض ↔ العاصمة)', short: 'Mono', color: '#a855f7' },
  };

  // Ring Road BRT (Bus Rapid Transit) major stations
  const BRT_STATIONS = [
    { id: 'brt-adly', en: 'BRT Adly Mansour', ar: 'BRT عدلي منصور', lat: 30.1469, lon: 31.4214 },
    { id: 'brt-suez', en: 'BRT Suez Road', ar: 'BRT طريق السويس', lat: 30.0880, lon: 31.4125 },
    { id: 'brt-academy', en: 'BRT Police Academy', ar: 'BRT أكاديمية الشرطة', lat: 30.0492, lon: 31.4095 },
    { id: 'brt-ain-sokhna', en: 'BRT Ain Sokhna Rd', ar: 'BRT طريق السخنة', lat: 29.9930, lon: 31.3840 },
    { id: 'brt-autostrad', en: 'BRT Autostrad', ar: 'BRT الأتوستراد', lat: 29.9690, lon: 31.3095 },
    { id: 'brt-maadi', en: 'BRT Maadi / Carrefour', ar: 'BRT المعادي / كارفور', lat: 29.9815, lon: 31.3145 },
    { id: 'brt-mounib', en: 'BRT El-Mounib', ar: 'BRT المنيب', lat: 29.9812, lon: 31.2118 },
    { id: 'brt-marioutiya', en: 'BRT Marioutiya', ar: 'BRT المريوطية', lat: 29.9985, lon: 31.1485 },
    { id: 'brt-mehwar', en: 'BRT 26th July Mehwar', ar: 'BRT محور 26 يوليو', lat: 30.0475, lon: 31.1245 },
    { id: 'brt-bashtil', en: 'BRT Bashtil', ar: 'BRT بشتيل', lat: 30.0725, lon: 31.1795 },
    { id: 'brt-warraq', en: 'BRT El-Warraq', ar: 'BRT الوراق', lat: 30.1055, lon: 31.2155 },
    { id: 'brt-shubra-banha', en: 'BRT Shubra-Banha', ar: 'BRT شبرا - بنها', lat: 30.1380, lon: 31.2680 },
    { id: 'brt-marg', en: 'BRT El-Marg', ar: 'BRT المرج', lat: 30.1520, lon: 31.3360 },
    { id: 'brt-salam', en: 'BRT El-Salam', ar: 'BRT السلام', lat: 30.1560, lon: 31.3850 },
    { id: 'brt-adly-loop', en: 'BRT Adly Mansour', ar: 'BRT عدلي منصور', lat: 30.1469, lon: 31.4214 },
  ];

  // 18 Major Egyptian Railways (Sekka) Stations
  const RAILWAY_STATIONS = [
    { id: 'enr-cairo', en: 'Cairo (Ramses)', ar: 'محطة مصر (رمسيس)', lat: 30.0634, lon: 31.2471 },
    { id: 'enr-giza', en: 'Giza', ar: 'الجيزة', lat: 30.0108, lon: 31.2072 },
    { id: 'enr-banha', en: 'Banha', ar: 'بنها', lat: 30.4561, lon: 31.1818 },
    { id: 'enr-tanta', en: 'Tanta', ar: 'طنطا', lat: 30.7825, lon: 30.9936 },
    { id: 'enr-damanhour', en: 'Damanhour', ar: 'دمنهور', lat: 31.0341, lon: 30.4682 },
    { id: 'enr-alex', en: 'Alexandria (Misr)', ar: 'الإسكندرية (محطة مصر)', lat: 31.1927, lon: 29.9061 },
    { id: 'enr-zagazig', en: 'Zagazig', ar: 'الزقازيق', lat: 30.5831, lon: 31.5122 },
    { id: 'enr-ismailia', en: 'Ismailia', ar: 'الإسماعيلية', lat: 30.5965, lon: 32.2715 },
    { id: 'enr-portsaid', en: 'Port Said', ar: 'بورسعيد', lat: 31.2565, lon: 32.2841 },
    { id: 'enr-suez', en: 'Suez', ar: 'السويس', lat: 29.9668, lon: 32.5498 },
    { id: 'enr-benisuef', en: 'Beni Suef', ar: 'بني سويف', lat: 29.0661, lon: 31.0994 },
    { id: 'enr-minya', en: 'El-Minya', ar: 'المنيا', lat: 28.0968, lon: 30.7503 },
    { id: 'enr-assiut', en: 'Assiut', ar: 'أسيوط', lat: 27.1783, lon: 31.1859 },
    { id: 'enr-sohag', en: 'Sohag', ar: 'سوهاج', lat: 26.5569, lon: 31.6948 },
    { id: 'enr-qena', en: 'Qena', ar: 'قنا', lat: 26.1551, lon: 32.7160 },
    { id: 'enr-luxor', en: 'Luxor', ar: 'الأقصر', lat: 25.6969, lon: 32.6421 },
    { id: 'enr-edfu', en: 'Edfu', ar: 'إدفو', lat: 24.9781, lon: 32.8732 },
    { id: 'enr-aswan', en: 'Aswan', ar: 'أسوان', lat: 24.0938, lon: 32.8998 },
  ];

  const RAILWAY_CORRIDORS = [
    {
      id: 'enr-delta-alex',
      name: 'Cairo ↔ Alexandria Railway',
      nameAr: 'سكك حديد القاهرة ↔ الإسكندرية',
      stations: ['enr-cairo', 'enr-banha', 'enr-tanta', 'enr-damanhour', 'enr-alex'],
    },
    {
      id: 'enr-canal',
      name: 'Cairo ↔ Canal Cities Railway',
      nameAr: 'سكك حديد القاهرة ↔ مدن القناة',
      stations: ['enr-cairo', 'enr-banha', 'enr-zagazig', 'enr-ismailia', 'enr-portsaid'],
    },
    {
      id: 'enr-suez',
      name: 'Ismailia ↔ Suez Railway',
      nameAr: 'سكك حديد الإسماعيلية ↔ السويس',
      stations: ['enr-ismailia', 'enr-suez'],
    },
    {
      id: 'enr-upper',
      name: 'Cairo ↔ Aswan Upper Egypt Railway',
      nameAr: 'سكك حديد الصعيد (القاهرة ↔ أسوان)',
      stations: [
        'enr-cairo', 'enr-giza', 'enr-benisuef', 'enr-minya', 'enr-assiut',
        'enr-sohag', 'enr-qena', 'enr-luxor', 'enr-edfu', 'enr-aswan',
      ],
    },
  ];

  // Military / Restricted Areas (Tariqi overlay data)
  const MILITARY_ZONES = [
    {
      id: 'mil-haikstep',
      en: 'Haikstep Military Zone',
      ar: 'منطقة الهايكستب العسكرية',
      polygon: [
        [31.385, 30.145], [31.445, 30.145], [31.445, 30.185], [31.385, 30.185], [31.385, 30.145],
      ],
    },
    {
      id: 'mil-almaza',
      en: 'Almaza Air Base Restricted Zone',
      ar: 'منطقة قاعدة ألماظة الجوية',
      polygon: [
        [31.345, 30.082], [31.382, 30.082], [31.382, 30.110], [31.345, 30.110], [31.345, 30.082],
      ],
    },
    {
      id: 'mil-cairo-west',
      en: 'Cairo West Military Restricted Zone',
      ar: 'منطقة غرب القاهرة العسكرية',
      polygon: [
        [30.880, 30.095], [30.945, 30.095], [30.945, 30.140], [30.880, 30.140], [30.880, 30.095],
      ],
    },
    {
      id: 'mil-inshas',
      en: 'Inshas Military Restricted Zone',
      ar: 'منطقة أنشاص العسكرية',
      polygon: [
        [31.425, 30.310], [31.485, 30.310], [31.485, 30.355], [31.425, 30.355], [31.425, 30.310],
      ],
    },
    {
      id: 'mil-octagon',
      en: 'Strategic Command Restricted Zone',
      ar: 'منطقة القيادة الاستراتيجية (محظورة)',
      polygon: [
        [31.655, 29.965], [31.735, 29.965], [31.735, 30.015], [31.655, 30.015], [31.655, 29.965],
      ],
    },
  ];

  function buildGeoJson(raw) {
    const tracks = (raw && raw.tracks) || {};
    const features = [];

    for (const [id, meta] of Object.entries(TRACK_META)) {
      const track = tracks[id];
      if (!track || !Array.isArray(track.points) || track.points.length < 2) continue;
      // rail_tracks.json stores [lat, lon]; GeoJSON requires [lon, lat]
      const coords = track.points.map((pt) => [pt[1], pt[0]]);
      features.push({
        type: 'Feature',
        properties: { id, name: meta.name, nameAr: meta.nameAr, short: meta.short, color: meta.color },
        geometry: { type: 'LineString', coordinates: coords },
      });
    }

    // Add BRT Ring Road line
    features.push({
      type: 'Feature',
      properties: {
        id: 'brt_ring',
        name: 'BRT (Ring Road Rapid Transit)',
        nameAr: 'الأتوبيس الترددي (الدائري)',
        short: 'BRT',
        color: '#06b6d4',
      },
      geometry: {
        type: 'LineString',
        coordinates: BRT_STATIONS.map((s) => [s.lon, s.lat]),
      },
    });

    return { type: 'FeatureCollection', features };
  }

  function buildRailwayGeoJson() {
    const byId = new Map(RAILWAY_STATIONS.map((s) => [s.id, s]));
    const lineFeatures = RAILWAY_CORRIDORS.map((c) => ({
      type: 'Feature',
      properties: { id: c.id, name: c.name, nameAr: c.nameAr, short: 'ENR', color: '#eab308' },
      geometry: {
        type: 'LineString',
        coordinates: c.stations.map((sid) => {
          const st = byId.get(sid);
          return [st.lon, st.lat];
        }),
      },
    }));
    const stationFeatures = RAILWAY_STATIONS.map((s) => ({
      type: 'Feature',
      properties: { id: s.id, en: s.en, ar: s.ar, kind: 'railway', color: '#eab308' },
      geometry: { type: 'Point', coordinates: [s.lon, s.lat] },
    }));
    return {
      lines: { type: 'FeatureCollection', features: lineFeatures },
      stations: { type: 'FeatureCollection', features: stationFeatures },
    };
  }

  function buildBrtStationsGeoJson() {
    const unique = [];
    const seen = new Set();
    for (const s of BRT_STATIONS) {
      if (seen.has(s.id)) continue;
      seen.add(s.id);
      unique.push({
        type: 'Feature',
        properties: { id: s.id, en: s.en, ar: s.ar, kind: 'brt', color: '#06b6d4' },
        geometry: { type: 'Point', coordinates: [s.lon, s.lat] },
      });
    }
    return { type: 'FeatureCollection', features: unique };
  }

  function buildMilitaryGeoJson() {
    return {
      type: 'FeatureCollection',
      features: MILITARY_ZONES.map((z) => ({
        type: 'Feature',
        properties: { id: z.id, en: z.en, ar: z.ar },
        geometry: { type: 'Polygon', coordinates: [z.polygon] },
      })),
    };
  }

  function pointInRing(lon, lat, ring) {
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const xi = ring[i][0], yi = ring[i][1];
      const xj = ring[j][0], yj = ring[j][1];
      const intersect = yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-12) + xi;
      if (intersect) inside = !inside;
    }
    return inside;
  }

  function checkRestrictedZone(lat, lon) {
    for (const z of MILITARY_ZONES) {
      if (pointInRing(lon, lat, z.polygon)) return z;
    }
    return null;
  }

  function routeCrossesRestricted(coords) {
    if (!Array.isArray(coords)) return null;
    for (let i = 0; i < coords.length; i += 2) {
      const [lon, lat] = coords[i];
      const hit = checkRestrictedZone(lat, lon);
      if (hit) return hit;
    }
    return null;
  }

  async function loadRailGeoJson() {
    const { loadJson } = window.__harkhufIO;
    const raw = await loadJson('data/rail_tracks.json');
    return buildGeoJson(raw);
  }

  window.HarkhufRail = {
    TRACK_META,
    BRT_STATIONS,
    RAILWAY_STATIONS,
    RAILWAY_CORRIDORS,
    MILITARY_ZONES,
    buildGeoJson,
    buildRailwayGeoJson,
    buildBrtStationsGeoJson,
    buildMilitaryGeoJson,
    checkRestrictedZone,
    routeCrossesRestricted,
    loadRailGeoJson,
  };
})();
