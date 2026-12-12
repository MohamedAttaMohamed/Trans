(function () {
  // Bilingual station dictionary: Metro Lines 1, 2, 3 + LRT + Monorail East + BRT
  const STATIONS = {
    // Line 1
    'helwan': { ar: 'حلوان', en: 'Helwan' },
    'ain-helwan': { ar: 'عين حلوان', en: 'Ain Helwan' },
    'helwan-university': { ar: 'جامعة حلوان', en: 'Helwan University' },
    'wadi-hof': { ar: 'وادي حوف', en: 'Wadi Hof' },
    'hadayek-helwan': { ar: 'حدائق حلوان', en: 'Hadayek Helwan' },
    'el-maasara': { ar: 'المعصرة', en: 'El-Maasara' },
    'tora-el-asmant': { ar: 'طرة الأسمنت', en: 'Tora El-Asmant' },
    'kozika': { ar: 'كوتسيكا', en: 'Kozzika' },
    'tora-el-balad': { ar: 'طرة البلد', en: 'Tora El-Balad' },
    'sakanat-el-maadi': { ar: 'ثكنات المعادي', en: 'Sakanat El-Maadi' },
    'maadi': { ar: 'المعادي', en: 'Maadi' },
    'hadayek-el-maadi': { ar: 'حدائق المعادي', en: 'Hadayek El-Maadi' },
    'dar-el-salam': { ar: 'دار السلام', en: 'Dar El-Salam' },
    'el-zahraa': { ar: 'الزهراء', en: 'El-Zahraa' },
    'mar-girgis': { ar: 'مار جرجس', en: 'Mar Girgis' },
    'el-malek-el-saleh': { ar: 'الملك الصالح', en: 'El-Malek El-Saleh' },
    'sayeda-zeinab': { ar: 'السيدة زينب', en: 'Sayeda Zeinab' },
    'saad-zaghloul': { ar: 'سعد زغلول', en: 'Saad Zaghloul' },
    'sadat': { ar: 'السادات', en: 'Sadat (Tahrir)' },
    'nasser': { ar: 'ناصر', en: 'Nasser' },
    'orabi': { ar: 'عرابي', en: 'Orabi' },
    'al-shohadaa': { ar: 'الشهداء', en: 'Al-Shohadaa (Ramses)' },
    'ghamra': { ar: 'غمرة', en: 'Ghamra' },
    'el-demerdash': { ar: 'الدمرداش', en: 'El-Demerdash' },
    'manshiet-el-sadr': { ar: 'منشية الصدر', en: 'Manshiet El-Sadr' },
    'kobri-el-qobba': { ar: 'كوبري القبة', en: 'Kobri El-Qobba' },
    'hammamat-el-qobba': { ar: 'حمامات القبة', en: 'Hammamat El-Qobba' },
    'saray-el-qobba': { ar: 'سراي القبة', en: 'Saray El-Qobba' },
    'hadayeq-el-zaitoun': { ar: 'حدائق الزيتون', en: 'Hadayeq El-Zaitoun' },
    'helmeyet-el-zaitoun': { ar: 'حلمية الزيتون', en: 'Helmeyet El-Zaitoun' },
    'el-matareyya': { ar: 'المطرية', en: 'El-Matareyya' },
    'ain-shams': { ar: 'عين شمس', en: 'Ain Shams' },
    'ezbet-el-nakhl': { ar: 'عزبة النخل', en: 'Ezbet El-Nakhl' },
    'el-marg': { ar: 'المرج', en: 'El-Marg' },
    'new-el-marg': { ar: 'المرج الجديدة', en: 'New El-Marg' },
    // Line 2
    'shubra-el-kheima': { ar: 'شبرا الخيمة', en: 'Shubra El-Kheima' },
    'kolleyet-el-zeraa': { ar: 'كلية الزراعة', en: 'Kolleyet El-Zeraa' },
    'mezallat': { ar: 'المظلات', en: 'Mezallat' },
    'khalafawy': { ar: 'الخلفاوي', en: 'Khalafawy' },
    'st-teresa': { ar: 'سانت تريزا', en: 'St. Teresa' },
    'rod-el-farag': { ar: 'روض الفرج', en: 'Rod El-Farag' },
    'masarra': { ar: 'مسرة', en: 'Masarra' },
    'attaba': { ar: 'العتبة', en: 'Attaba' },
    'mohamed-naguib': { ar: 'محمد نجيب', en: 'Mohamed Naguib' },
    'opera': { ar: 'الأوبرا', en: 'Opera' },
    'dokki': { ar: 'الدقي', en: 'Dokki' },
    'bohouth': { ar: 'البحوث', en: 'Bohouth' },
    'cairo-university': { ar: 'جامعة القاهرة', en: 'Cairo University' },
    'faisal': { ar: 'فيصل', en: 'Faisal' },
    'giza': { ar: 'الجيزة', en: 'Giza' },
    'omm-el-misryeen': { ar: 'أم المصريين', en: 'Omm El-Misryeen' },
    'sakiat-mekki': { ar: 'ساقية مكي', en: 'Sakiat Mekki' },
    'el-mounib': { ar: 'المنيب', en: 'El-Mounib' },
    // Line 3
    'adly-mansour': { ar: 'عدلي منصور', en: 'Adly Mansour' },
    'haykestep': { ar: 'الهايكستب', en: 'Haykestep' },
    'omar-ibn-el-khattab': { ar: 'عمر بن الخطاب', en: 'Omar Ibn El-Khattab' },
    'qobaa': { ar: 'قباء', en: 'Qobaa' },
    'hisham-barakat': { ar: 'هشام بركات', en: 'Hisham Barakat' },
    'el-nozha': { ar: 'النزهة', en: 'El-Nozha' },
    'nadi-el-shams': { ar: 'نادي الشمس', en: 'Nadi El-Shams' },
    'alf-maskan': { ar: 'ألف مسكن', en: 'Alf Maskan' },
    'heliopolis': { ar: 'هليوبوليس', en: 'Heliopolis' },
    'haroun': { ar: 'هارون', en: 'Haroun' },
    'al-ahram': { ar: 'الأهرام', en: 'Al-Ahram' },
    'koleyet-el-banat': { ar: 'كلية البنات', en: 'Koleyet El-Banat' },
    'stadium': { ar: 'الاستاد', en: 'Cairo Stadium' },
    'fair-zone': { ar: 'أرض المعارض', en: 'Fair Zone' },
    'abbassia': { ar: 'العباسية', en: 'Abbassia' },
    'abdo-pasha': { ar: 'عبده باشا', en: 'Abdo Pasha' },
    'el-geish': { ar: 'الجيش', en: 'El-Geish' },
    'bab-el-shaaria': { ar: 'باب الشعرية', en: 'Bab El-Shaaria' },
    'maspero': { ar: 'ماسبيرو', en: 'Maspero' },
    'safaa-hegazy': { ar: 'صفاء حجازي', en: 'Safaa Hegazy' },
    'kit-kat': { ar: 'الكيت كات', en: 'Kit Kat' },
    'sudan': { ar: 'السودان', en: 'Sudan' },
    'imbaba': { ar: 'إمبابة', en: 'Imbaba' },
    'el-bohy': { ar: 'البوهي', en: 'El-Bohy' },
    'el-qawmia-el-arabia': { ar: 'القومية العربية', en: 'El-Qawmia El-Arabia' },
    'ring-road': { ar: 'الطريق الدائري', en: 'Ring Road' },
    'rod-el-farag-corridor': { ar: 'محور روض الفرج', en: 'Rod El-Farag Corridor' },
    'el-tawfikia': { ar: 'التوفيقية', en: 'El-Tawfikia' },
    'wadi-el-nile': { ar: 'وادي النيل', en: 'Wadi El-Nile' },
    'gamaat-el-dowal': { ar: 'جامعة الدول العربية', en: 'Gamaat El-Dowal' },
    'boulak-el-dakrour': { ar: 'بولاق الدكرور', en: 'Boulak El-Dakrour' },
    // LRT (Cairo -> New Capital)
    'lrt-obour': { ar: 'العبور', en: 'El-Obour' },
    'lrt-future': { ar: 'المستقبل', en: 'Future City' },
    'lrt-shorouk': { ar: 'الشروق', en: 'El-Shorouk' },
    'lrt-new-heliopolis': { ar: 'هليوبوليس الجديدة', en: 'New Heliopolis' },
    'lrt-badr': { ar: 'بدر', en: 'Badr' },
    'lrt-roubiki': { ar: 'الروبيكي', en: 'El-Roubiki' },
    'lrt-capital-airport': { ar: 'مطار العاصمة', en: 'Capital Airport' },
    'lrt-arts-culture': { ar: 'مدينة الفنون والثقافة', en: 'Arts & Culture City' },
    'lrt-10th-ramadan': { ar: 'العاشر من رمضان', en: '10th of Ramadan' },
    // Monorail East (Cairo Fair -> New Capital)
    'mono-stadium': { ar: 'الاستاد (مونوريل)', en: 'Stadium (Monorail)' },
    'mono-hesham-barakat': { ar: 'هشام بركات', en: 'Hesham Barakat' },
    'mono-nouri-khattab': { ar: 'نوري خطاب', en: 'Nouri Khattab' },
    'mono-7th-district': { ar: 'الحي السابع', en: '7th District' },
    'mono-free-zone': { ar: 'المنطقة الحرة', en: 'Free Zone' },
    'mono-marshal-tantawy': { ar: 'المشير طنطاوي', en: 'Marshal Tantawy' },
    'mono-cairo-festival': { ar: 'كايرو فيستيفال', en: 'Cairo Festival' },
    'mono-choueifat': { ar: 'الشويفات', en: 'El-Choueifat' },
    'mono-air-hospital': { ar: 'المستشفى الجوي', en: 'Air Force Hospital' },
    'mono-narjes': { ar: 'حي النرجس', en: 'El-Narjes' },
    'mono-mohamed-naguib-nc': { ar: 'محمد نجيب (التجمع)', en: 'Mohamed Naguib (5th)' },
    'mono-auc': { ar: 'الجامعة الأمريكية', en: 'AUC' },
    'mono-emaar': { ar: 'إعمار', en: 'Emaar' },
    'mono-lotus': { ar: 'اللوتس', en: 'Lotus' },
    'mono-golden-square': { ar: 'المربع الذهبي', en: 'Golden Square' },
    'mono-admin-capital': { ar: 'العاصمة الإدارية (العدالة)', en: 'New Capital (Justice City)' },
  };

  const line1 = [
    'helwan', 'ain-helwan', 'helwan-university', 'wadi-hof', 'hadayek-helwan',
    'el-maasara', 'tora-el-asmant', 'kozika', 'tora-el-balad', 'sakanat-el-maadi',
    'maadi', 'hadayek-el-maadi', 'dar-el-salam', 'el-zahraa', 'mar-girgis',
    'el-malek-el-saleh', 'sayeda-zeinab', 'saad-zaghloul', 'sadat', 'nasser',
    'orabi', 'al-shohadaa', 'ghamra', 'el-demerdash', 'manshiet-el-sadr',
    'kobri-el-qobba', 'hammamat-el-qobba', 'saray-el-qobba', 'hadayeq-el-zaitoun',
    'helmeyet-el-zaitoun', 'el-matareyya', 'ain-shams', 'ezbet-el-nakhl',
    'el-marg', 'new-el-marg',
  ];

  const line2 = [
    'shubra-el-kheima', 'kolleyet-el-zeraa', 'mezallat', 'khalafawy', 'st-teresa',
    'rod-el-farag', 'masarra', 'al-shohadaa', 'attaba', 'mohamed-naguib', 'sadat',
    'opera', 'dokki', 'bohouth', 'cairo-university', 'faisal', 'giza',
    'omm-el-misryeen', 'sakiat-mekki', 'el-mounib',
  ];

  const line3Base = [
    'adly-mansour', 'haykestep', 'omar-ibn-el-khattab', 'qobaa', 'hisham-barakat',
    'el-nozha', 'nadi-el-shams', 'alf-maskan', 'heliopolis', 'haroun', 'al-ahram',
    'koleyet-el-banat', 'stadium', 'fair-zone', 'abbassia', 'abdo-pasha',
    'el-geish', 'bab-el-shaaria', 'attaba', 'nasser', 'maspero', 'safaa-hegazy',
    'kit-kat',
  ];

  const lrtMain = [
    'adly-mansour', 'lrt-obour', 'lrt-future', 'lrt-shorouk',
    'lrt-new-heliopolis', 'lrt-badr', 'lrt-roubiki', 'lrt-capital-airport', 'lrt-arts-culture',
  ];
  const lrtBranch = ['lrt-badr', 'lrt-10th-ramadan'];
  const monoEast = [
    'stadium', 'mono-stadium', 'mono-hesham-barakat', 'mono-nouri-khattab', 'mono-7th-district',
    'mono-free-zone', 'mono-marshal-tantawy', 'mono-cairo-festival', 'mono-choueifat',
    'mono-air-hospital', 'mono-narjes', 'mono-mohamed-naguib-nc', 'mono-auc',
    'mono-emaar', 'mono-lotus', 'mono-golden-square', 'mono-admin-capital',
  ];

  const TRANSIT_LINES = [
    { id: 'line1', ar: 'المترو الخط الأول', en: 'Metro Line 1', color: '#3b82f6', headwayMin: 4, minPerStop: 2.2, trackKey: 'line_1', routes: [line1] },
    { id: 'line2', ar: 'المترو الخط الثاني', en: 'Metro Line 2', color: '#ef4444', headwayMin: 4, minPerStop: 2.1, trackKey: 'line_2', routes: [line2] },
    {
      id: 'line3',
      ar: 'المترو الخط الثالث',
      en: 'Metro Line 3',
      color: '#10b981',
      headwayMin: 5,
      minPerStop: 2.2,
      trackKey: 'line_3',
      routes: [
        [...line3Base, 'sudan', 'imbaba', 'el-bohy', 'el-qawmia-el-arabia', 'ring-road', 'rod-el-farag-corridor'],
        [...line3Base, 'el-tawfikia', 'wadi-el-nile', 'gamaat-el-dowal', 'boulak-el-dakrour', 'cairo-university'],
      ],
    },
    { id: 'lrt', ar: 'القطار الكهربائي الخفيف LRT', en: 'LRT (New Capital)', color: '#f59e0b', headwayMin: 10, minPerStop: 4.5, trackKey: 'lrt_main_ab', routes: [lrtMain, lrtBranch] },
    { id: 'mono', ar: 'مونوريل شرق النيل', en: 'Monorail East', color: '#a855f7', headwayMin: 8, minPerStop: 3.0, trackKey: 'mono_east_ab', routes: [monoEast] },
  ];

  // Key station coordinates (plus interpolated positions along rail_tracks.json)
  const stationCoords = new Map();
  const stationLines = new Map();
  const lineNeighbors = new Map();
  const linesById = new Map(TRANSIT_LINES.map((l) => [l.id, l]));

  function addLineStation(sid, lid) {
    if (!stationLines.has(sid)) stationLines.set(sid, new Set());
    stationLines.get(sid).add(lid);
    if (!lineNeighbors.has(sid)) lineNeighbors.set(sid, new Map());
    if (!lineNeighbors.get(sid).has(lid)) lineNeighbors.get(sid).set(lid, new Set());
  }

  for (const line of TRANSIT_LINES) {
    for (const route of line.routes) {
      for (let i = 0; i < route.length - 1; i++) {
        const a = route[i];
        const b = route[i + 1];
        addLineStation(a, line.id);
        addLineStation(b, line.id);
        lineNeighbors.get(a).get(line.id).add(b);
        lineNeighbors.get(b).get(line.id).add(a);
      }
    }
  }

  // Register BRT stations into STATIONS and stationCoords
  function registerBrtAndTracks(railRaw) {
    const tracks = (railRaw && railRaw.tracks) || {};
    for (const line of TRANSIT_LINES) {
      const tr = tracks[line.trackKey];
      if (!tr || !Array.isArray(tr.points) || tr.points.length < 2) continue;
      const pts = tr.points;
      const route = line.routes[0];
      for (let i = 0; i < route.length; i++) {
        const sid = route[i];
        if (stationCoords.has(sid)) continue;
        const idx = Math.min(pts.length - 1, Math.round((i / Math.max(1, route.length - 1)) * (pts.length - 1)));
        stationCoords.set(sid, { lat: pts[idx][0], lon: pts[idx][1] });
      }
      if (line.id === 'line3' && tracks.line_3_cu && Array.isArray(tracks.line_3_cu.points)) {
        const cuPts = tracks.line_3_cu.points;
        const branch = ['el-tawfikia', 'wadi-el-nile', 'gamaat-el-dowal', 'boulak-el-dakrour', 'cairo-university'];
        for (let i = 0; i < branch.length; i++) {
          const sid = branch[i];
          if (stationCoords.has(sid)) continue;
          const idx = Math.min(cuPts.length - 1, Math.round(((i + 1) / branch.length) * (cuPts.length - 1)));
          stationCoords.set(sid, { lat: cuPts[idx][0], lon: cuPts[idx][1] });
        }
      }
    }
    // 10th of Ramadan branch
    if (tracks.lrt_branch_ab && Array.isArray(tracks.lrt_branch_ab.points)) {
      const bp = tracks.lrt_branch_ab.points;
      stationCoords.set('lrt-10th-ramadan', { lat: bp[bp.length - 1][0], lon: bp[bp.length - 1][1] });
    }
    // BRT stations from HarkhufRail
    const brtList = (window.HarkhufRail && window.HarkhufRail.BRT_STATIONS) || [];
    for (let i = 0; i < brtList.length - 1; i++) {
      const s = brtList[i];
      const next = brtList[i + 1];
      STATIONS[s.id] = { ar: s.ar, en: s.en };
      stationCoords.set(s.id, { lat: s.lat, lon: s.lon });
      addLineStation(s.id, 'brt');
      if (next && next.id !== 'brt-adly-loop') {
        addLineStation(next.id, 'brt');
        lineNeighbors.get(s.id).get('brt').add(next.id);
        lineNeighbors.get(next.id).get('brt').add(s.id);
      }
    }
    if (!linesById.has('brt')) {
      const brtLine = { id: 'brt', ar: 'الأتوبيس الترددي BRT', en: 'BRT (Ring Road)', color: '#06b6d4', headwayMin: 6, minPerStop: 3.5, routes: [] };
      TRANSIT_LINES.push(brtLine);
      linesById.set('brt', brtLine);
    }
  }

  function haversineKm(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const p1 = (lat1 * Math.PI) / 180;
    const p2 = (lat2 * Math.PI) / 180;
    const dp = p2 - p1;
    const dl = ((lon2 - lon1) * Math.PI) / 180;
    const a = Math.sin(dp / 2) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) ** 2;
    return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function findNearestStation(lat, lon) {
    let best = null;
    for (const [id, coord] of stationCoords.entries()) {
      const distKm = haversineKm(lat, lon, coord.lat, coord.lon);
      if (!best || distKm < best.distKm) {
        best = { id, ...coord, distKm, names: STATIONS[id] || { en: id, ar: id } };
      }
    }
    return best;
  }

  function findTransitRoute(originId, destinationId) {
    if (originId === destinationId || !stationLines.has(originId) || !stationLines.has(destinationId)) return null;
    const cmp = (a, b) => (a.stopCount + a.transferCount * 5) - (b.stopCount + b.transferCount * 5);
    const queue = [...stationLines.get(originId)].map((lineId) => ({
      stationId: originId, lineId, stopCount: 0, transferCount: 0, path: [{ stationId: originId, lineId }],
    }));
    const best = new Map();

    while (queue.length > 0) {
      queue.sort(cmp);
      const cur = queue.shift();
      const key = `${cur.stationId}:${cur.lineId}`;
      const prev = best.get(key);
      if (prev && cmp(prev, cur) <= 0) continue;
      best.set(key, cur);

      if (cur.stationId === destinationId) {
        const legs = [];
        for (const step of cur.path) {
          const last = legs[legs.length - 1];
          if (!last || last.lineId !== step.lineId) {
            legs.push({ lineId: step.lineId, stationIds: [step.stationId] });
          } else if (last.stationIds[last.stationIds.length - 1] !== step.stationId) {
            last.stationIds.push(step.stationId);
          }
        }
        return { originId, destinationId, stopCount: cur.stopCount, transferCount: cur.transferCount, legs };
      }

      const neighbors = lineNeighbors.get(cur.stationId)?.get(cur.lineId) || new Set();
      for (const nId of neighbors) {
        queue.push({
          stationId: nId, lineId: cur.lineId, stopCount: cur.stopCount + 1,
          transferCount: cur.transferCount, path: [...cur.path, { stationId: nId, lineId: cur.lineId }],
        });
      }
      for (const nextLineId of stationLines.get(cur.stationId) || []) {
        if (nextLineId === cur.lineId) continue;
        queue.push({
          stationId: cur.stationId, lineId: nextLineId, stopCount: cur.stopCount,
          transferCount: cur.transferCount + 1, path: [...cur.path, { stationId: cur.stationId, lineId: nextLineId }],
        });
      }
    }
    return null;
  }

  function planTransit(origin, target, lang = 'en') {
    const startSt = findNearestStation(origin.lat, origin.lon);
    const endSt = findNearestStation(target.lat, target.lon);
    if (!startSt || !endSt) return null;

    const route = findTransitRoute(startSt.id, endSt.id);
    if (!route) return null;

    const pathCoords = [[origin.lon, origin.lat]];
    let transitMin = 0;
    let fareEgp = 0;
    let metroStops = 0;
    const steps = [];

    const walk1Min = Math.max(1, Math.round((startSt.distKm / 4.5) * 60));
    transitMin += walk1Min;
    steps.push({
      type: 'walk',
      en: `Walk ${startSt.distKm.toFixed(1)} km to ${startSt.names.en}`,
      ar: `امشِ ${startSt.distKm.toFixed(1)} كم إلى محطة ${startSt.names.ar}`,
      min: walk1Min,
    });

    for (const leg of route.legs) {
      const line = linesById.get(leg.lineId);
      const stops = Math.max(1, leg.stationIds.length - 1);
      const legMin = Math.round((line.headwayMin / 2) + stops * line.minPerStop);
      transitMin += legMin;
      if (leg.lineId.startsWith('line')) {
        metroStops += stops;
      } else if (leg.lineId === 'lrt') {
        fareEgp += stops <= 3 ? 10 : stops <= 6 ? 15 : 20;
      } else if (leg.lineId === 'mono') {
        fareEgp += stops <= 5 ? 15 : 25;
      } else if (leg.lineId === 'brt') {
        fareEgp += stops <= 4 ? 10 : 15;
      }
      for (const sid of leg.stationIds) {
        const c = stationCoords.get(sid);
        if (c) pathCoords.push([c.lon, c.lat]);
      }
      const fromName = STATIONS[leg.stationIds[0]] || { en: leg.stationIds[0], ar: leg.stationIds[0] };
      const toName = STATIONS[leg.stationIds[leg.stationIds.length - 1]] || { en: leg.stationIds[leg.stationIds.length - 1], ar: leg.stationIds[leg.stationIds.length - 1] };
      steps.push({
        type: 'transit',
        color: line.color,
        en: `${line.en}: ${fromName.en} → ${toName.en} (${stops} stops)`,
        ar: `${line.ar}: ${fromName.ar} ← ${toName.ar} (${stops} محطات)`,
        min: legMin,
      });
    }

    if (metroStops > 0) {
      fareEgp += metroStops <= 9 ? 8 : metroStops <= 16 ? 10 : metroStops <= 23 ? 15 : 20;
    }

    const walk2Min = Math.max(1, Math.round((endSt.distKm / 4.5) * 60));
    transitMin += walk2Min;
    steps.push({
      type: 'walk',
      en: `Walk ${endSt.distKm.toFixed(1)} km from ${endSt.names.en} to destination`,
      ar: `امشِ ${endSt.distKm.toFixed(1)} كم من ${endSt.names.ar} للوجهة`,
      min: walk2Min,
    });

    pathCoords.push([target.lon, target.lat]);
    const totalKm = haversineKm(origin.lat, origin.lon, target.lat, target.lon);
    return { mode: 'transit', durationMin: transitMin, distanceKm: totalKm, fareEgp, path: pathCoords, steps, lang };
  }

  // Egyptian Railways (Sekka) Inter-City Graph
  function planRailway(origin, target, lang = 'en') {
    const rail = window.HarkhufRail;
    if (!rail || !rail.RAILWAY_STATIONS) return null;
    const stations = rail.RAILWAY_STATIONS;
    const corridors = rail.RAILWAY_CORRIDORS;
    const byId = new Map(stations.map((s) => [s.id, s]));

    const nearest = (lat, lon) => {
      let best = null;
      for (const s of stations) {
        const d = haversineKm(lat, lon, s.lat, s.lon);
        if (!best || d < best.distKm) best = { ...s, distKm: d };
      }
      return best;
    };

    const s1 = nearest(origin.lat, origin.lon);
    const s2 = nearest(target.lat, target.lon);
    if (!s1 || !s2 || s1.id === s2.id) return null;

    // BFS across Sekka corridors
    const adj = new Map();
    for (const c of corridors) {
      for (let i = 0; i < c.stations.length - 1; i++) {
        const a = c.stations[i], b = c.stations[i + 1];
        if (!adj.has(a)) adj.set(a, []);
        if (!adj.has(b)) adj.set(b, []);
        adj.get(a).push(b);
        adj.get(b).push(a);
      }
    }

    const q = [[s1.id]];
    const seen = new Set([s1.id]);
    let found = null;
    while (q.length > 0) {
      const p = q.shift();
      const cur = p[p.length - 1];
      if (cur === s2.id) { found = p; break; }
      for (const nxt of adj.get(cur) || []) {
        if (!seen.has(nxt)) { seen.add(nxt); q.push([...p, nxt]); }
      }
    }
    if (!found) return null;

    let railKm = 0;
    const path = [[origin.lon, origin.lat]];
    for (let i = 0; i < found.length; i++) {
      const st = byId.get(found[i]);
      path.push([st.lon, st.lat]);
      if (i > 0) {
        const prev = byId.get(found[i - 1]);
        railKm += haversineKm(prev.lat, prev.lon, st.lat, st.lon);
      }
    }
    path.push([target.lon, target.lat]);

    const railMin = Math.max(15, Math.round((railKm / 85) * 60));
    const fareEgp = Math.max(15, Math.round((railKm * 0.35) / 5) * 5);
    const steps = [
      { type: 'walk', en: `Reach ${s1.en} Railway Station (${s1.distKm.toFixed(1)} km)`, ar: `توجه إلى محطة قطار ${s1.ar} (${s1.distKm.toFixed(1)} كم)`, min: Math.round(s1.distKm * 3) },
      { type: 'rail', color: '#eab308', en: `Egyptian Railways (Sekka): ${s1.en} → ${s2.en} (${found.length - 1} stops, ${Math.round(railKm)} km)`, ar: `سكك حديد مصر: ${s1.ar} ← ${s2.ar} (${found.length - 1} محطات، ${Math.round(railKm)} كم)`, min: railMin },
      { type: 'walk', en: `From ${s2.en} to destination (${s2.distKm.toFixed(1)} km)`, ar: `من محطة ${s2.ar} إلى الوجهة (${s2.distKm.toFixed(1)} كم)`, min: Math.round(s2.distKm * 3) },
    ];
    return { mode: 'rail', durationMin: railMin, distanceKm: railKm, fareEgp, path, steps, lang };
  }

  // Microbus Safe-Zone Heuristic: Walk to corridor hub -> ride -> walk
  function planMicrobus(origin, target, hubs, router, lang = 'en') {
    const list = Array.isArray(hubs) ? hubs : [];
    const pickHub = (lat, lon) => {
      let best = null;
      for (const h of list) {
        const d = haversineKm(lat, lon, h.lat, h.lon);
        if (!best || d < best.distKm) best = { ...h, distKm: d };
      }
      return best;
    };

    const h1 = pickHub(origin.lat, origin.lon);
    const h2 = pickHub(target.lat, target.lon);
    if (!h1 || !h2) return null;

    const roadRes = router && router.ready ? router.route(h1.lat, h1.lon, h2.lat, h2.lon, 'drive') : null;
    const rideCoords = roadRes ? roadRes.path : [[h1.lon, h1.lat], [h2.lon, h2.lat]];
    const rideKm = roadRes ? roadRes.distanceM / 1000 : haversineKm(h1.lat, h1.lon, h2.lat, h2.lon);

    const walk1Min = Math.max(1, Math.round((h1.distKm / 4.5) * 60));
    const rideMin = Math.max(4, Math.round((rideKm / 28) * 60));
    const walk2Min = Math.max(1, Math.round((h2.distKm / 4.5) * 60));

    const path = [[origin.lon, origin.lat], ...rideCoords, [target.lon, target.lat]];
    const steps = [
      { type: 'walk', en: `Walk ${h1.distKm.toFixed(1)} km to Safe-Zone: ${h1.name}`, ar: `امشِ ${h1.distKm.toFixed(1)} كم إلى نقطة الركوب الآمنة: ${h1.name}`, min: walk1Min },
      { type: 'microbus', color: '#34d399', en: `Ride Microbus corridor: ${h1.name} → ${h2.name} (${rideKm.toFixed(1)} km)`, ar: `اركب ميكروباص من ${h1.name} إلى ${h2.name} (${rideKm.toFixed(1)} كم)`, min: rideMin },
      { type: 'walk', en: `Walk ${h2.distKm.toFixed(1)} km to destination`, ar: `امشِ ${h2.distKm.toFixed(1)} كم إلى الوجهة`, min: walk2Min },
    ];

    const fareEgp = rideKm <= 5 ? 7 : rideKm <= 12 ? 10 : 15;
    return {
      mode: 'microbus',
      durationMin: walk1Min + rideMin + walk2Min,
      distanceKm: h1.distKm + rideKm + h2.distKm,
      fareEgp,
      path,
      steps,
      lang,
    };
  }

  function buildStationsGeoJson(lang = 'en') {
    const features = [];
    for (const [id, coord] of stationCoords.entries()) {
      const lids = [...(stationLines.get(id) || [])];
      const primaryLine = linesById.get(lids[0]);
      const names = STATIONS[id] || { en: id, ar: id };
      const lineNamesEn = lids.map((lid) => linesById.get(lid)?.en || lid).join(' • ');
      const lineNamesAr = lids.map((lid) => linesById.get(lid)?.ar || lid).join(' • ');
      features.push({
        type: 'Feature',
        properties: {
          id,
          label: lang === 'ar' ? names.ar : names.en,
          en: names.en,
          ar: names.ar,
          linesEn: lineNamesEn,
          linesAr: lineNamesAr,
          interchange: lids.length > 1,
          color: primaryLine ? primaryLine.color : '#e6dcc3',
        },
        geometry: { type: 'Point', coordinates: [coord.lon, coord.lat] },
      });
    }
    return { type: 'FeatureCollection', features };
  }

  window.MisrTransit = {
    STATIONS,
    TRANSIT_LINES,
    registerBrtAndTracks,
    findNearestStation,
    findTransitRoute,
    planTransit,
    planRailway,
    planMicrobus,
    buildStationsGeoJson,
  };
})();
