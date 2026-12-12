(function () {
  const LANG_KEY = 'misrnav_lang_v1';
  const VOICE_KEY = 'misrnav_voice_v1';
  const CONTRAST_KEY = 'misrnav_contrast_v1';

  const STRINGS = {
    en: {
      searchPlaceholder: 'Where to? / Paste Google Maps link',
      remaining: 'remaining',
      arrival: 'arrival',
      stop: 'Stop',
      start: 'Start',
      calculating: 'Calculating progress…',
      savedTitle: 'Saved & Breadcrumbs',
      savedSub: 'Long-tap anywhere on map to pin or go',
      setHome: '⌂ Set Home Here',
      setWork: '◈ Set Work/Uni Here',
      saveSpot: '+ Save Spot',
      dropCrumb: '● Drop Breadcrumb',
      walk: 'Walk',
      drive: 'Drive',
      transit: 'Transit',
      microbus: 'Microbus',
      rail: 'Rail',
      selectedLocation: 'Selected Location',
      saveBreadcrumb: 'Save / Breadcrumb',
      goTo: 'Go To',
      cancel: 'Cancel',
      saveLocation: 'Save Location',
      save: 'Save',
      savedSpot: 'Saved Spot',
      delete: 'Delete',
      update: 'Update',
      close: 'Close',
      voiceOn: 'Voice guidance enabled',
      voiceOff: 'Voice guidance muted',
      militaryWarn: 'Restricted / Military Zone nearby',
      egp: 'EGP',
      enable: 'Enable',
      locRequired: 'Location Required',
      locBlockedTitle: 'Location Blocked',
      locBlockedDesc: 'Allow location access for live compass tracking.',
      permRequiredTitle: 'Permission Required',
      permRequiredDesc: 'Allow location access so MisrNav can lock onto your position.',
      gpsDisabledTitle: 'GPS & Location Disabled',
      gpsDisabledDesc: 'Turn on GPS / Location Services on your device.',
      exportPlaces: '↓ Export JSON',
      importPlaces: '↑ Import JSON',
      importSuccess: 'Saved places imported',
      importFail: 'Invalid backup JSON file',
      layersTitle: 'Map Layers',
      layerLines: 'Metro & Rail Lines',
      layerStations: 'Transit & Rail Stations',
      layerMilitary: 'Military / Restricted Zones',
      layerPois: 'Places & POIs',
      interchange: 'Interchange Station',
      militaryNotice: 'Restricted area — entry or photography prohibited',
      sosTitle: 'Emergency SOS',
      sosBtn: '🚨 SOS',
      toolsBtn: '⚡ Tools',
      toolsTitle: 'Transit Tools & Utilities',
      tabMetroMap: 'Metro Map',
      tabMicrobus: 'Microbus Helper',
      tabCost: 'Cost & Fuel',
      tabQibla: 'Qibla & Prayers',
      tabTimetable: 'Timetable',
      copySos: 'Copy SOS Message',
      smsSos: 'Send SMS',
      callPolice: 'Call Police (122)',
      callAmbulance: 'Call Ambulance (123)',
      calloutTitle: 'Passenger Audio Callouts',
      corridorsTitle: 'Major Corridor Guide',
      costEstimate: 'Trip Cost Comparison',
      fuelDrive: 'Car Fuel (92-Octane)',
      rideHailing: 'Uber / Careem Estimate',
      transitCost: 'Public Transit / Metro',
      savingsLabel: 'Estimated Savings with Transit',
      qiblaDirection: 'Qibla Bearing',
      prayerTimes: 'Egyptian Prayer Times (Offline)',
      fajr: 'Fajr',
      dhuhr: 'Dhuhr',
      asr: 'Asr',
      maghrib: 'Maghrib',
      isha: 'Isha',
      metroOpen: 'Service Running',
      metroClosed: 'Service Closed',
      lastTrain: 'Last train leaves around',
    },
    ar: {
      searchPlaceholder: 'إلى أين؟ / الصق رابط خرائط جوجل',
      remaining: 'متبقي',
      arrival: 'الوصول',
      stop: 'إيقاف',
      start: 'ابدأ',
      calculating: 'جاري حساب التقدم…',
      savedTitle: 'الأماكن المحفوظة والعلامات',
      savedSub: 'اضغط مطولاً على الخريطة للحفظ أو الذهاب',
      setHome: '⌂ تعيين المنزل هنا',
      setWork: '◈ تعيين العمل/الجامعة',
      saveSpot: '+ حفظ موقع',
      dropCrumb: '● إضافة علامة',
      walk: 'مشي',
      drive: 'قيادة',
      transit: 'مترو/نقل',
      microbus: 'ميكروباص',
      rail: 'قطار',
      selectedLocation: 'الموقع المحدد',
      saveBreadcrumb: 'حفظ / علامة',
      goTo: 'انطلاق',
      cancel: 'إلغاء',
      saveLocation: 'حفظ الموقع',
      save: 'حفظ',
      savedSpot: 'موقع محفوظ',
      delete: 'حذف',
      update: 'تحديث',
      close: 'إغلاق',
      voiceOn: 'تم تفعيل التوجيه الصوتي',
      voiceOff: 'تم كتم التوجيه الصوتي',
      militaryWarn: 'تنبيه: منطقة عسكرية / محظورة قريبة',
      egp: 'ج.م',
      enable: 'تفعيل',
      locRequired: 'الموقع مطلوب',
      locBlockedTitle: 'الموقع محظور',
      locBlockedDesc: 'اسمح بالوصول للموقع لتفعيل البوصلة والتتبع المباشر.',
      permRequiredTitle: 'الإذن مطلوب',
      permRequiredDesc: 'اسمح بالوصول للموقع لتحديد مكانك على الخريطة.',
      gpsDisabledTitle: 'خدمة الموقع معطلة',
      gpsDisabledDesc: 'قم بتشغيل GPS / خدمات الموقع على جهازك.',
      exportPlaces: '↓ تصدير JSON',
      importPlaces: '↑ استيراد JSON',
      importSuccess: 'تم استيراد الأماكن المحفوظة',
      importFail: 'ملف النسخ الاحتياطي غير صالح',
      layersTitle: 'طبقات الخريطة',
      layerLines: 'خطوط المترو والقطار',
      layerStations: 'محطات النقل والسكك الحديدية',
      layerMilitary: 'المناطق العسكرية والمحظورة',
      layerPois: 'الأماكن والمعالم',
      interchange: 'محطة تبادلية',
      militaryNotice: 'منطقة محظورة — ممنوع الدخول أو التصوير',
      sosTitle: 'طوارئ SOS وطلب النجدة',
      sosBtn: '🚨 استغاثة',
      toolsBtn: '⚡ أدوات',
      toolsTitle: 'أدوات التنقل والمرافق',
      tabMetroMap: 'خريطة المترو',
      tabMicrobus: 'الميكروباص',
      tabCost: 'التكلفة والوقود',
      tabQibla: 'القبلة ومواقيت الصلاة',
      tabTimetable: 'مواعيد القطار',
      copySos: 'نسخ رسالة الاستغاثة',
      smsSos: 'إرسال رسالة SMS',
      callPolice: 'شرطة النجدة (122)',
      callAmbulance: 'الإسعاف (123)',
      calloutTitle: 'نادي على المحطة (تسجيلات صوتية)',
      corridorsTitle: 'أشهر خطوط ومواقف الميكروباص',
      costEstimate: 'مقارنة تكلفة الرحلة',
      fuelDrive: 'بنزين سيارة خاصة (92)',
      rideHailing: 'أوبر / كريم تقريبي',
      transitCost: 'المترو والمواصلات العامة',
      savingsLabel: 'الوفر باستخدام المواصلات العامة',
      qiblaDirection: 'اتجاه القبلة',
      prayerTimes: 'مواقيت الصلاة بمصر (بدون إنترنت)',
      fajr: 'الفجر',
      dhuhr: 'الظهر',
      asr: 'العصر',
      maghrib: 'المغرب',
      isha: 'العشاء',
      metroOpen: 'الخدمة تعمل الآن',
      metroClosed: 'الخدمة متوقفة حالياً',
      lastTrain: 'آخر قطار يتحرك حوالي',
    },
  };

  let lang = localStorage.getItem(LANG_KEY) === 'ar' ? 'ar' : 'en';
  let voiceEnabled = localStorage.getItem(VOICE_KEY) !== '0';
  let highContrast = localStorage.getItem(CONTRAST_KEY) === '1';
  let lastSpokenAt = 0;
  let lastSpokenKey = '';
  let speechQueue = [];
  let speechRunning = false;

  function t(key) {
    return (STRINGS[lang] && STRINGS[lang][key]) || STRINGS.en[key] || key;
  }

  function applyLanguage(newLang) {
    lang = newLang === 'ar' ? 'ar' : 'en';
    localStorage.setItem(LANG_KEY, lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    const setText = (id, key) => {
      const el = document.getElementById(id);
      if (el) el.textContent = t(key);
    };
    const searchEl = document.getElementById('search-input');
    if (searchEl) searchEl.placeholder = t('searchPlaceholder');

    setText('btn-stop-tracking', 'stop');
    setText('btn-start-tracking', 'start');
    setText('btn-save-home', 'setHome');
    setText('btn-save-work', 'setWork');
    setText('btn-save-fav', 'saveSpot');
    setText('btn-drop-crumb', 'dropCrumb');
    setText('btn-export-places', 'exportPlaces');
    setText('btn-import-places', 'importPlaces');
    setText('btn-gps-retry', 'enable');
    setText('layers-title', 'layersTitle');
    setText('lbl-layer-lines', 'layerLines');
    setText('lbl-layer-stations', 'layerStations');
    setText('lbl-layer-military', 'layerMilitary');
    setText('lbl-layer-pois', 'layerPois');
    setText('tools-sheet-title', 'toolsTitle');
    setText('sos-sheet-title', 'sosTitle');
    setText('btn-copy-sos', 'copySos');
    setText('btn-call-police', 'callPolice');
    setText('btn-call-ambulance', 'callAmbulance');
    setText('tool-tab-metro', 'tabMetroMap');
    setText('tool-tab-microbus', 'tabMicrobus');
    setText('tool-tab-cost', 'tabCost');
    setText('tool-tab-qibla', 'tabQibla');
    setText('tool-tab-timetable', 'tabTimetable');
    setText('longtap-title', 'selectedLocation');
    setText('btn-longtap-save', 'saveBreadcrumb');
    setText('btn-longtap-go', 'goTo');
    setText('btn-longtap-cancel', 'cancel');
    setText('save-modal-heading', 'saveLocation');
    setText('btn-save-cancel', 'cancel');
    setText('btn-save-confirm', 'save');
    setText('btn-manage-delete', 'delete');
    setText('btn-manage-save', 'update');
    setText('btn-manage-go', 'goTo');
    setText('btn-manage-close', 'close');

    document.querySelectorAll('.mode-tab[data-mode]').forEach((btn) => {
      const m = btn.dataset.mode;
      if (STRINGS[lang][m]) btn.textContent = STRINGS[lang][m];
    });

    const langBtn = document.getElementById('btn-toggle-lang');
    if (langBtn) langBtn.textContent = lang === 'ar' ? 'EN' : 'ع';
  }

  function toggleLanguage() {
    applyLanguage(lang === 'en' ? 'ar' : 'en');
    return lang;
  }

  function applyContrast(enabled) {
    highContrast = !!enabled;
    localStorage.setItem(CONTRAST_KEY, highContrast ? '1' : '0');
    document.body.classList.toggle('high-contrast', highContrast);
    const btn = document.getElementById('btn-toggle-contrast');
    if (btn) btn.classList.toggle('active', highContrast);
  }

  function toggleContrast() {
    applyContrast(!highContrast);
    return highContrast;
  }

  function applyVoice(enabled) {
    voiceEnabled = !!enabled;
    localStorage.setItem(VOICE_KEY, voiceEnabled ? '1' : '0');
    if (!voiceEnabled && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      speechQueue = [];
      speechRunning = false;
    }
    const btn = document.getElementById('btn-toggle-voice');
    if (btn) {
      btn.classList.toggle('active', voiceEnabled);
      btn.textContent = voiceEnabled ? '🔊' : '🔇';
    }
  }

  function toggleVoice() {
    applyVoice(!voiceEnabled);
    if (voiceEnabled) speak(t('voiceOn'), t('voiceOn'), true);
    return voiceEnabled;
  }

  function speak(enText, arText, force = false) {
    if (!voiceEnabled || !('speechSynthesis' in window)) return;
    const now = Date.now();
    if (!force && now - lastSpokenAt < 6000) return;
    const text = lang === 'ar' ? (arText || enText) : (enText || arText);
    if (!text || !text.trim()) return;
    const key = `${lang}:${text}`;
    if (!force && key === lastSpokenKey) return;
    lastSpokenKey = key;
    lastSpokenAt = now;

    if (force) {
      window.speechSynthesis.cancel();
      speechQueue = [];
      speechRunning = false;
    }

    speechQueue.push({ text: text.trim(), lang });
    if (!speechRunning) drainSpeechQueue();
  }

  function chooseVoice(language) {
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return null;
    const prefix = language === 'ar' ? 'ar' : 'en';
    const preferredNames = language === 'ar'
      ? ['egypt', 'arabic', 'nasser', 'sami', 'salma', 'mena']
      : ['natural', 'siri', 'samantha', 'daniel', 'google uk', 'google us'];

    const ranked = voices
      .filter((voice) => !voice.lang || voice.lang.toLowerCase().startsWith(prefix))
      .sort((a, b) => {
        const aName = `${a.name || ''} ${a.lang || ''}`.toLowerCase();
        const bName = `${b.name || ''} ${b.lang || ''}`.toLowerCase();
        const aScore = preferredNames.findIndex((name) => aName.includes(name));
        const bScore = preferredNames.findIndex((name) => bName.includes(name));
        const scoreA = aScore >= 0 ? 100 - aScore : 0;
        const scoreB = bScore >= 0 ? 100 - bScore : 0;
        return scoreB - scoreA;
      });
    return ranked[0] || null;
  }

  function naturalizeSpeech(text, language) {
    if (language === 'ar') {
      return text
        .replace(/EGP/g, 'جنيه')
        .replace(/GPS/g, 'جي بي إس')
        .replace(/km/g, 'كيلومتر')
        .replace(/min/g, 'دقيقة')
        .replace(/\s+/g, ' ')
        .replace(/،/g, '، ')
        .trim();
    }
    return text
      .replace(/\bEGP\b/g, 'Egyptian pounds')
      .replace(/\bGPS\b/g, 'GPS')
      .replace(/\bkm\b/g, 'kilometers')
      .replace(/\bmin\b/g, 'minutes')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function drainSpeechQueue() {
    if (speechRunning || !speechQueue.length) return;
    speechRunning = true;
    const item = speechQueue.shift();
    try {
      const spokenLanguage = item.lang;
      const u = new SpeechSynthesisUtterance(naturalizeSpeech(item.text, spokenLanguage));
      u.lang = spokenLanguage === 'ar' ? 'ar-EG' : 'en-US';
      u.rate = spokenLanguage === 'ar' ? 0.92 : 0.96;
      u.pitch = 1.02;
      u.volume = 1.0;
      const voice = chooseVoice(spokenLanguage);
      if (voice) u.voice = voice;
      u.onend = () => {
        speechRunning = false;
        drainSpeechQueue();
      };
      u.onerror = () => {
        speechRunning = false;
        drainSpeechQueue();
      };
      window.speechSynthesis.speak(u);
    } catch (_) {
      speechRunning = false;
      drainSpeechQueue();
    }
  }

  function vibrate(pattern = [40]) {
    try {
      if (navigator && typeof navigator.vibrate === 'function') {
        navigator.vibrate(pattern);
      }
    } catch (_) {}
  }

  function init() {
    applyLanguage(lang);
    applyContrast(highContrast);
    applyVoice(voiceEnabled);
    if ('speechSynthesis' in window && typeof window.speechSynthesis.getVoices === 'function') {
      window.speechSynthesis.getVoices();
      if (typeof window.speechSynthesis.addEventListener === 'function') {
        window.speechSynthesis.addEventListener('voiceschanged', () => window.speechSynthesis.getVoices());
      }
    }
  }

  window.MisrUX = {
    init,
    t,
    getLang: () => lang,
    isVoiceEnabled: () => voiceEnabled,
    isHighContrast: () => highContrast,
    toggleLanguage,
    toggleContrast,
    toggleVoice,
    speak,
    vibrate,
  };
})();
