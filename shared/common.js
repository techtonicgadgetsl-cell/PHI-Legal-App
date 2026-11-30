/* =========================================================
   PHI Legal Case Generator — Shared Core Engine (common.js)
   Used by index.html and all act modules in /acts/
   ========================================================= */

window.PHICommon = (function () {
    const DEFAULT_EMBLEM_URL = 'https://upload.wikimedia.org/wikipedia/commons/5/5f/Emblem_of_Sri_Lanka.svg';

    const FALLBACK_EMBLEM_SVG = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 145" fill="none" stroke="#111" stroke-width="2.5">
            <circle cx="60" cy="20" r="13"/>
            <circle cx="60" cy="20" r="4"/>
            <path d="M60 7v26M47 20h26M51 11l18 18M69 11L51 29"/>
            <circle cx="60" cy="72" r="36" stroke-width="3"/>
            <circle cx="60" cy="72" r="28" stroke-dasharray="5 3"/>
            <path d="M48 80c3-14 14-18 24-12-2 10-8 16-20 16z" fill="#111"/>
            <path d="M44 58l4 18" stroke-width="3"/>
            <circle cx="28" cy="118" r="10"/>
            <circle cx="92" cy="118" r="10"/>
            <path d="M44 108h32l-4 20H48z"/>
            <rect x="22" y="132" width="76" height="8" rx="2"/>
        </svg>`
    );

    const STORAGE_KEYS = {
        LANG: 'phi_legal_lang_v3',
        DEFAULTS_SI: 'phi_legal_defaults_si_v3',
        DEFAULTS_TA: 'phi_legal_defaults_ta_v3',
        CASES: 'phi_legal_saved_cases_v3',
        EMBLEM_CUSTOM: 'phi_legal_custom_emblem_v3',
        EMBLEM_MODE: 'phi_legal_emblem_mode_v3'
    };

    const MONTHS = {
        si: ['ජනවාරි', 'පෙබරවාරි', 'මාර්තු', 'අප්‍රේල්', 'මැයි', 'ජූනි', 'ජූලි', 'අගෝස්තු', 'සැප්තැම්බර්', 'ඔක්තෝබර්', 'නොවැම්බර්', 'දෙසැම්බර්'],
        ta: ['ஜனவரி', 'பெப்ரவரி', 'மார்ச்', 'ஏப்ரல்', 'மே', 'ஜூன்', 'ஜூலை', 'ஆகஸ்ட்', 'செப்டெம்பர்', 'ஒக்டோபர்', 'நவம்பர்', 'டிசம்பர்']
    };

    // Modular Registry of All Legal Acts (Easy to expand)
    const ACTS_REGISTRY = [
        {
            id: 'quarantine_mosquito',
            file: 'acts/quarantine_mosquito.html',
            active: true,
            icon: 'bug',
            badge: 'Quarantine Act',
            si: {
                title: 'නිරෝධායන පනත — මදුරු / ඩෙංගු',
                sub: 'Cap. 222 | ගැසට් 9570 (1946.06.21)',
                desc: 'මදුරුවන් මගින් බෝවන රෝග වැළැක්වීමේ රෙගුලාසි (2(i)-2(xii)). තනි/බහු චෝදනා සහ A4 පිටු 4.'
            },
            ta: {
                title: 'நோய் தனிமைப்படுத்தல் சட்டம் — நுளம்பு / டெங்கு',
                sub: 'அத். 222 | வர்த்தமானி 9570 (1946.06.21)',
                desc: 'நுளம்புகளால் பரவும் நோய்கள் தடுப்பு ஒழுங்குவிதிகள் (2(i)-2(xii)). தனி/பல குற்றச்சாட்டுகள் மற்றும் 4 A4 பக்கங்கள்.'
            }
        },
        {
            id: 'western_province',
            file: 'acts/western_province.html',
            active: true,
            icon: 'building-2',
            badge: 'WP Statute 03/2012',
            si: {
                title: 'බස්නාහිර පළාත් පීඩා ප්‍රඥප්තිය',
                sub: '2012 අංක 03 | ගැසට් 1764/14 (2012.06.27)',
                desc: 'මහජන සෞඛ්‍ය පීඩා (2 වගන්තිය), මදුරු බෝවීම වැළැක්වීම (5 වගන්තිය) සහ ස්ථානීය දඩ / අධිකරණ නඩු.'
            },
            ta: {
                title: 'மேல் மாகாண பொதுச் சுகாதாரத் தொல்லை நியதிச்சட்டம்',
                sub: '2012 இல. 03 | வர்த்தமானி 1764/14 (2012.06.27)',
                desc: 'பொதுச் சுகாதாரத் தொல்லைகள் (பிரிவு 2), நுளம்பு தடுப்பு (பிரிவு 5) மற்றும் உடனடி அபராதம் / நீதிமன்ற வழக்குகள்.'
            }
        },
        {
            id: 'quarantine_hookworm',
            file: 'acts/quarantine_hookworm.html',
            active: false,
            icon: 'shield-alert',
            badge: 'Quarantine Act',
            si: {
                title: 'නිරෝධායන පනත — කොකුපණු (Hookworm)',
                sub: 'Cap. 222 | වැසිකිළි හා සනීපාරක්ෂක රෙගුලාසි',
                desc: 'කොකුපණු රෝග වැළැක්වීමේ රෙගුලාසි සහ වැසිකිළි පහසුකම් නොමැති වීම සම්බන්ධ නඩු පැවරීම්.'
            },
            ta: {
                title: 'நோய் தனிமைப்படுத்தல் சட்டம் — கொக்கிப்புழு',
                sub: 'அத். 222 | மலசலகூட மற்றும் சுகாதார ஒழுங்குவிதிகள்',
                desc: 'கொக்கிப்புழு நோய் தடுப்பு ஒழுங்குவிதிகள் மற்றும் சுகாதார வசதிகள் தொடர்பான வழக்குகள்.'
            }
        },
        {
            id: 'food_act',
            file: 'acts/food_act.html',
            active: false,
            icon: 'utensils',
            badge: 'Food Act',
            si: {
                title: 'ආහාර පනත',
                sub: '1980 අංක 26 දරන ආහාර පනත',
                desc: 'ආහාර සනීපාරක්ෂක රෙගුලාසි, කල් ඉකුත් වූ ආහාර, අපිරිසිදු ආහාර සහ ලේබල් කිරීමේ වැරදි.'
            },
            ta: {
                title: 'உணவுச் சட்டம்',
                sub: '1980 ஆம் ஆண்டின் 26 ஆம் இலக்க உணவுச் சட்டம்',
                desc: 'உணவு சுகாதார ஒழுங்குவிதிகள், காலாவதியான உணவுகள் மற்றும் பெயரிடல் குற்றங்களுக்கான வழக்குகள்.'
            }
        },
        {
            id: 'nuisance_act',
            file: 'acts/nuisance.html',
            active: false,
            icon: 'alert-triangle',
            badge: 'Nuisance Ord.',
            si: {
                title: 'මහජන පීඩා ආඥා පනත',
                sub: 'Nuisance Ordinance (Cap. 230)',
                desc: 'අපජලය මුදා හැරීම, කසළ බැහැර කිරීම සහ මහජන සෞඛ්‍යයට අහිතකර පීඩාකාරී තත්ත්වයන්.'
            },
            ta: {
                title: 'பொதுத் தொல்லைக் கட்டளைச் சட்டம்',
                sub: 'Nuisance Ordinance (அத். 230)',
                desc: 'கழிவுநீர் வெளியேற்றம், குப்பை கொட்டுதல் மற்றும் பொதுச் சுகாதாரத்திற்குப் பாதிப்பான தொல்லைகள்.'
            }
        },
        {
            id: 'nata_act',
            file: 'acts/nata.html',
            active: false,
            icon: 'cigarette-off',
            badge: 'NATA Act',
            si: {
                title: 'දුම්කොළ හා මද්‍යසාර පනත (NATA)',
                sub: '2006 අංක 27 දරන NATA පනත',
                desc: 'පොදු ස්ථානවල දුම්පානය, බාලවයස්කරුවන්ට අලෙවිය සහ තහනම් දුම්කොළ නිෂ්පාදන.'
            },
            ta: {
                title: 'புகையிலை மற்றும் மதுசாரச் சட்டம் (NATA)',
                sub: '2006 ஆம் ஆண்டின் 27 ஆம் இலக்க NATA சட்டம்',
                desc: 'பொது இடங்களில் புகைபிடித்தல், சிறுவர்களுக்கு விற்பனை செய்தல் மற்றும் தடை செய்யப்பட்ட புகையிலை.'
            }
        }
    ];

    // 100% Fictional Officer Defaults per Language
    const OFFICER_FALLBACKS = {
        si: {
            court: 'මහනුවර',
            courtNo: 'III',
            localAuthority: 'යටිනුවර ප්‍රාදේශීය සභා',
            phiName: 'කේ. එම්. ජයසිංහ',
            phiArea: 'පේරාදෙණිය',
            witnesses: [
                'ආර්. පී. බණ්ඩාර, මහජන සෞඛ්‍ය පරීක්ෂක, ගන්නෝරුව',
                'කේ. එම්. ජයසිංහ, මහජන සෞඛ්‍ය පරීක්ෂක, පේරාදෙණිය'
            ]
        },
        ta: {
            court: 'கண்டி',
            courtNo: 'III',
            localAuthority: 'யட்டிநுவர பிரதேச சபை',
            phiName: 'க. சுரேஷ் குமார்',
            phiArea: 'பேராதனை',
            witnesses: [
                'இ. பிரபாகரன், பொதுச் சுகாதார பரிசோதகர், கன்னோருவ',
                'க. சுரேஷ் குமார், பொதுச் சுகாதார பரிசோதகர், பேராதனை'
            ]
        }
    };

    // Language helpers
    function getLang() {
        return localStorage.getItem(STORAGE_KEYS.LANG) || 'si';
    }

    function saveLang(lang) {
        if (lang !== 'si' && lang !== 'ta') return 'si';
        localStorage.setItem(STORAGE_KEYS.LANG, lang);
        document.documentElement.lang = lang;
        document.body.classList.remove('lang-si', 'lang-ta');
        document.body.classList.add('lang-' + lang);
        return lang;
    }

    // Emblem helpers
    function getEmblemMode() {
        return localStorage.getItem(STORAGE_KEYS.EMBLEM_MODE) || 'bw';
    }

    function setEmblemMode(mode) {
        localStorage.setItem(STORAGE_KEYS.EMBLEM_MODE, mode);
        return mode;
    }

    function getCustomEmblem() {
        return localStorage.getItem(STORAGE_KEYS.EMBLEM_CUSTOM) || null;
    }

    function setCustomEmblem(dataUrl) {
        try {
            if (dataUrl) localStorage.setItem(STORAGE_KEYS.EMBLEM_CUSTOM, dataUrl);
            else localStorage.removeItem(STORAGE_KEYS.EMBLEM_CUSTOM);
        } catch (e) {}
    }

    function getActiveEmblemSrc() {
        return getCustomEmblem() || DEFAULT_EMBLEM_URL;
    }

    function getEmblemImgHtml(extraClass = 'w-12 h-14 mx-auto object-contain mb-1') {
        const cls = getEmblemMode() === 'bw' ? 'emblem-bw' : 'emblem-color';
        return `<img src="${getActiveEmblemSrc()}" alt="Sri Lanka State Emblem" class="${extraClass} ${cls}" onerror="this.onerror=null; this.src=PHICommon.FALLBACK_EMBLEM_SVG;">`;
    }

    // Officer defaults per language
    function getOfficerDefaults(lang) {
        const key = lang === 'ta' ? STORAGE_KEYS.DEFAULTS_TA : STORAGE_KEYS.DEFAULTS_SI;
        let saved = null;
        try { saved = JSON.parse(localStorage.getItem(key)); } catch (e) {}
        const fb = OFFICER_FALLBACKS[lang] || OFFICER_FALLBACKS.si;
        return saved ? {
            court: saved.court || fb.court,
            courtNo: saved.courtNo || fb.courtNo,
            localAuthority: saved.localAuthority !== undefined ? saved.localAuthority : fb.localAuthority,
            phiName: saved.phiName || fb.phiName,
            phiArea: saved.phiArea || fb.phiArea,
            witnesses: Array.isArray(saved.witnesses) && saved.witnesses.length > 0 ? [...saved.witnesses] : [...fb.witnesses]
        } : { ...fb, witnesses: [...fb.witnesses] };
    }

    function saveOfficerDefaults(lang, settings) {
        const key = lang === 'ta' ? STORAGE_KEYS.DEFAULTS_TA : STORAGE_KEYS.DEFAULTS_SI;
        localStorage.setItem(key, JSON.stringify(settings));
    }

    // Unified Saved Cases Storage across ALL Acts
    function getSavedCases() {
        try {
            const list = JSON.parse(localStorage.getItem(STORAGE_KEYS.CASES)) || [];
            // Backward compatibility: older cases without actType belong to quarantine_mosquito
            return list.map(c => ({ ...c, actType: c.actType || 'quarantine_mosquito' }));
        } catch (e) {
            return [];
        }
    }

    function getCaseById(id) {
        return getSavedCases().find(c => c.id === id) || null;
    }

    function upsertCase(record) {
        const cases = getSavedCases();
        const idx = cases.findIndex(c => c.id === record.id);
        if (idx >= 0) cases[idx] = record;
        else cases.unshift(record);
        localStorage.setItem(STORAGE_KEYS.CASES, JSON.stringify(cases));
        return record;
    }

    function deleteCase(id) {
        const cases = getSavedCases().filter(c => c.id !== id);
        localStorage.setItem(STORAGE_KEYS.CASES, JSON.stringify(cases));
    }

    function getActMeta(actId) {
        return ACTS_REGISTRY.find(a => a.id === actId) || ACTS_REGISTRY[0];
    }

    // Formatting Helpers
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text || '';
        return div.innerHTML;
    }

    function formatFormalDate(isoDate, lang) {
        if (!isoDate) {
            return lang === 'ta'
                ? '2026 ஆம் ஆண்டு ................. மாதம் ..... ஆம் திகதி'
                : 'වර්ෂ 2026 ක් වූ ................. මස ..... වන දින';
        }
        const parts = isoDate.split('-');
        if (parts.length !== 3) return isoDate;
        const year = parts[0];
        const month = (MONTHS[lang] || MONTHS.si)[parseInt(parts[1], 10) - 1] || '';
        const day = parseInt(parts[2], 10);
        if (lang === 'ta') {
            return `${year} ஆம் ஆண்டு ${month} மாதம் ${day} ஆம் திகதி`;
        }
        return `වර්ෂ ${year} ක් වූ ${month} මස ${day} වන දින`;
    }

    function formatFullCourtName(rawCourt, lang) {
        const c = (rawCourt || '').trim();
        if (lang === 'ta') {
            const base = c || OFFICER_FALLBACKS.ta.court;
            return base.includes('நீதிமன்ற') ? base : `${base} நீதவான் நீதிமன்றம்`;
        }
        const base = c || OFFICER_FALLBACKS.si.court;
        return base.includes('අධිකරණ') ? base : `${base} මහේස්ත්‍රාත් අධිකරණය`;
    }

    // Shared Toast Notification
    let toastTimer = null;
    function showToast(msg, isError = false) {
        const toast = document.getElementById('toast');
        const msgEl = document.getElementById('toast-msg');
        if (!toast || !msgEl) return;
        msgEl.textContent = msg;
        toast.className = `no-print fixed bottom-5 right-5 z-50 transition-all duration-300 px-4 py-3 rounded-xl shadow-xl flex items-center gap-2.5 text-sm font-medium ${isError ? 'bg-red-700 text-white' : 'bg-slate-900 text-white'}`;
        toast.classList.remove('translate-y-20', 'opacity-0');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toast.classList.add('translate-y-20', 'opacity-0');
        }, 3000);
    }

    // Register Service Worker (from root or subfolder)
    function registerSW(swPath = './sw.js') {
        if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register(swPath).catch(() => {});
            });
        }
    }

    return {
        DEFAULT_EMBLEM_URL,
        FALLBACK_EMBLEM_SVG,
        STORAGE_KEYS,
        MONTHS,
        ACTS_REGISTRY,
        OFFICER_FALLBACKS,
        getLang,
        saveLang,
        getEmblemMode,
        setEmblemMode,
        getCustomEmblem,
        setCustomEmblem,
        getActiveEmblemSrc,
        getEmblemImgHtml,
        getOfficerDefaults,
        saveOfficerDefaults,
        getSavedCases,
        getCaseById,
        upsertCase,
        deleteCase,
        getActMeta,
        escapeHtml,
        formatFormalDate,
        formatFullCourtName,
        showToast,
        registerSW
    };
})();
