(() => {
  'use strict';

  const STORAGE_LANG_KEY = 'site_lang';
  const STORAGE_DEMO_KEY = 'intro_lead_demo_submissions';

  const config = Object.assign(
    {
      GOOGLE_SCRIPT_URL: '',
      DEFAULT_LANGUAGE: 'en',
      VIDEO_MODE: 'loop',
    },
    window.APP_CONFIG || {}
  );

  const TRANSLATIONS = {
    en: {
      dir: 'ltr',
      name: 'English',
      pageTitle: 'Welcome — Share Your Details',
      header: {
        title: 'Let’s Connect',
        subtitle: 'Share your details below and we’ll reach out on WhatsApp.',
      },
      fields: {
        name: {
          label: 'Name',
          placeholder: 'Enter your full name',
        },
        job: {
          label: 'Job or Education',
          placeholder: 'e.g., Designer, Engineer, Student',
        },
        whatsapp: {
          label: 'WhatsApp',
          placeholder: '+20 100 123 4567',
        },
      },
      form: {
        submit: 'Submit Details',
        submitting: 'Submitting...',
      },
      errors: {
        nameRequired: 'Please enter your name.',
        nameShort: 'Name must be at least 2 characters.',
        jobRequired: 'Please enter your job or education.',
        jobShort: 'Please enter at least 2 characters.',
        whatsappRequired: 'Please enter your WhatsApp number.',
        whatsappInvalid: 'Enter a valid WhatsApp number (7 to 15 digits).',
        submitFailed: 'We could not send your details. Please try again in a moment.',
      },
      success: {
        title: 'Thank you!',
        message: 'Your details have been received. We’ll be in touch with you on WhatsApp soon.',
        reset: 'Submit another response',
      },
      controls: {
        group: 'Background video controls',
        mute: 'Mute background video',
        unmute: 'Unmute background video',
        play: 'Play background video',
        pause: 'Pause background video',
        replay: 'Replay intro video',
      },
      lang: {
        label: 'Choose website language',
      },
      demo: {
        notice: 'Demo mode — saved locally until your Google Sheet URL is added in config.js.',
        export: 'Download Demo CSV',
      },
    },

    ar: {
      dir: 'rtl',
      name: 'العربية',
      pageTitle: 'أهلاً بك — شارك بياناتك',
      header: {
        title: 'تواصل معنا',
        subtitle: 'أدخل بياناتك بالأسفل وسنتواصل معك عبر واتساب.',
      },
      fields: {
        name: {
          label: 'الاسم',
          placeholder: 'أدخل اسمك الكامل',
        },
        job: {
          label: 'الوظيفة أو الدراسة',
          placeholder: 'مثال: مصمم، مهندس، طالب',
        },
        whatsapp: {
          label: 'واتساب',
          placeholder: '+20 100 123 4567',
        },
      },
      form: {
        submit: 'إرسال البيانات',
        submitting: 'جارٍ الإرسال...',
      },
      errors: {
        nameRequired: 'يرجى إدخال اسمك.',
        nameShort: 'يجب أن يتكون الاسم من حرفين على الأقل.',
        jobRequired: 'يرجى إدخال الوظيفة أو الدراسة.',
        jobShort: 'يرجى إدخال حرفين على الأقل.',
        whatsappRequired: 'يرجى إدخال رقم الواتساب.',
        whatsappInvalid: 'أدخل رقم واتساب صحيحاً (من 7 إلى 15 رقماً).',
        submitFailed: 'تعذر إرسال بياناتك. يرجى المحاولة مرة أخرى بعد لحظة.',
      },
      success: {
        title: 'شكراً لك!',
        message: 'تم استلام بياناتك بنجاح. سنتواصل معك قريباً عبر واتساب.',
        reset: 'إرسال رد آخر',
      },
      controls: {
        group: 'التحكم في فيديو الخلفية',
        mute: 'كتم صوت فيديو الخلفية',
        unmute: 'تشغيل صوت فيديو الخلفية',
        play: 'تشغيل فيديو الخلفية',
        pause: 'إيقاف فيديو الخلفية مؤقتاً',
        replay: 'إعادة تشغيل المقدمة',
      },
      lang: {
        label: 'اختر لغة الموقع',
      },
      demo: {
        notice: 'وضع التجربة — تُحفظ البيانات محلياً حتى تضيف رابط Google Sheet في ملف config.js.',
        export: 'تنزيل ملف CSV التجريبي',
      },
    },

    fr: {
      dir: 'ltr',
      name: 'Français',
      pageTitle: 'Bienvenue — Partagez vos coordonnées',
      header: {
        title: 'Restons en contact',
        subtitle: 'Partagez vos informations ci-dessous et nous vous contacterons sur WhatsApp.',
      },
      fields: {
        name: {
          label: 'Nom',
          placeholder: 'Entrez votre nom complet',
        },
        job: {
          label: 'Emploi ou Études',
          placeholder: 'ex. Designer, Ingénieur, Étudiant',
        },
        whatsapp: {
          label: 'WhatsApp',
          placeholder: '+33 6 12 34 56 78',
        },
      },
      form: {
        submit: 'Envoyer',
        submitting: 'Envoi en cours...',
      },
      errors: {
        nameRequired: 'Veuillez entrer votre nom.',
        nameShort: 'Le nom doit contenir au moins 2 caractères.',
        jobRequired: 'Veuillez indiquer votre emploi ou vos études.',
        jobShort: 'Veuillez saisir au moins 2 caractères.',
        whatsappRequired: 'Veuillez entrer votre numéro WhatsApp.',
        whatsappInvalid: 'Entrez un numéro WhatsApp valide (7 à 15 chiffres).',
        submitFailed: 'Impossible d’envoyer vos informations. Veuillez réessayer.',
      },
      success: {
        title: 'Merci !',
        message: 'Vos informations ont bien été reçues. Nous vous contacterons bientôt sur WhatsApp.',
        reset: 'Envoyer une autre réponse',
      },
      controls: {
        group: 'Contrôles de la vidéo d’arrière-plan',
        mute: 'Couper le son de la vidéo',
        unmute: 'Activer le son de la vidéo',
        play: 'Lire la vidéo',
        pause: 'Mettre la vidéo en pause',
        replay: 'Rejouer l’intro',
      },
      lang: {
        label: 'Choisir la langue du site',
      },
      demo: {
        notice: 'Mode démo — enregistré localement jusqu’à l’ajout de votre URL Google Sheet dans config.js.',
        export: 'Télécharger le CSV démo',
      },
    },

    es: {
      dir: 'ltr',
      name: 'Español',
      pageTitle: 'Bienvenido — Comparte tus datos',
      header: {
        title: 'Conectemos',
        subtitle: 'Comparte tus datos abajo y te escribiremos por WhatsApp.',
      },
      fields: {
        name: {
          label: 'Nombre',
          placeholder: 'Escribe tu nombre completo',
        },
        job: {
          label: 'Trabajo o Educación',
          placeholder: 'ej., Diseñador, Ingeniero, Estudiante',
        },
        whatsapp: {
          label: 'WhatsApp',
          placeholder: '+34 612 345 678',
        },
      },
      form: {
        submit: 'Enviar datos',
        submitting: 'Enviando...',
      },
      errors: {
        nameRequired: 'Por favor, ingresa tu nombre.',
        nameShort: 'El nombre debe tener al menos 2 caracteres.',
        jobRequired: 'Por favor, indica tu trabajo o educación.',
        jobShort: 'Ingresa al menos 2 caracteres.',
        whatsappRequired: 'Por favor, ingresa tu número de WhatsApp.',
        whatsappInvalid: 'Ingresa un número de WhatsApp válido (7 a 15 dígitos).',
        submitFailed: 'No pudimos enviar tus datos. Inténtalo de nuevo en un momento.',
      },
      success: {
        title: '¡Gracias!',
        message: 'Recibimos tus datos. Nos pondremos en contacto contigo por WhatsApp pronto.',
        reset: 'Enviar otra respuesta',
      },
      controls: {
        group: 'Controles del video de fondo',
        mute: 'Silenciar video de fondo',
        unmute: 'Activar sonido del video',
        play: 'Reproducir video de fondo',
        pause: 'Pausar video de fondo',
        replay: 'Repetir introducción',
      },
      lang: {
        label: 'Elegir el idioma del sitio',
      },
      demo: {
        notice: 'Modo demo — guardado localmente hasta agregar tu URL de Google Sheet en config.js.',
        export: 'Descargar CSV demo',
      },
    },
  };

  // DOM references
  const video = document.getElementById('bgVideo');
  const ambientVideo = document.getElementById('ambientVideo');
  const btnMute = document.getElementById('btnMute');
  const btnPlayPause = document.getElementById('btnPlayPause');
  const btnReplay = document.getElementById('btnReplay');

  const langSwitcher = document.getElementById('langSwitcher');
  const langBtn = document.getElementById('langBtn');
  const langMenu = document.getElementById('langMenu');
  const langCurrentLabel = document.getElementById('langCurrentLabel');
  const langOptions = Array.from(langMenu.querySelectorAll('li[data-lang]'));

  const formView = document.getElementById('formView');
  const successView = document.getElementById('successView');
  const leadForm = document.getElementById('leadForm');
  const formAlert = document.getElementById('formAlert');
  const submitBtn = document.getElementById('submitBtn');
  const submitLabel = submitBtn.querySelector('.btn-label');
  const btnReset = document.getElementById('btnReset');

  const inputName = document.getElementById('fullName');
  const inputJob = document.getElementById('jobOrEducation');
  const inputWhatsapp = document.getElementById('whatsapp');
  const inputHoneypot = document.getElementById('companyWebsite');

  const demoNotice = document.getElementById('demoNotice');
  const btnExportCsv = document.getElementById('btnExportCsv');
  const demoCount = document.getElementById('demoCount');

  const isDemoMode = !String(config.GOOGLE_SCRIPT_URL || '').trim();
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let currentLang = 'en';
  let isSubmitting = false;

  // Helpers
  function getValue(obj, path) {
    return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
  }

  function t(path) {
    return getValue(TRANSLATIONS[currentLang], path) || getValue(TRANSLATIONS.en, path) || path;
  }

  function detectInitialLanguage() {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = params.get('lang');
    if (fromQuery && TRANSLATIONS[fromQuery]) return fromQuery;

    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY);
      if (saved && TRANSLATIONS[saved]) return saved;
    } catch (_) {
      // Ignore storage access errors
    }

    if (config.DEFAULT_LANGUAGE && TRANSLATIONS[config.DEFAULT_LANGUAGE]) {
      return config.DEFAULT_LANGUAGE;
    }

    return 'en';
  }

  function applyLanguage(code) {
    const langCode = TRANSLATIONS[code] ? code : 'en';
    currentLang = langCode;
    const dict = TRANSLATIONS[langCode];

    document.documentElement.lang = langCode;
    document.documentElement.dir = dict.dir;
    document.title = dict.pageTitle;
    langCurrentLabel.textContent = dict.name;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = getValue(dict, key);
      if (typeof val === 'string') el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      const val = getValue(dict, key);
      if (typeof val === 'string') el.setAttribute('placeholder', val);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      const val = getValue(dict, key);
      if (typeof val === 'string') el.setAttribute('aria-label', val);
    });

    langOptions.forEach((opt) => {
      const isSelected = opt.getAttribute('data-lang') === langCode;
      opt.setAttribute('aria-selected', String(isSelected));
    });

    if (isSubmitting) {
      submitLabel.textContent = t('form.submitting');
    }

    updateControlLabels();
    refreshVisibleValidationMessages();

    try {
      localStorage.setItem(STORAGE_LANG_KEY, langCode);
    } catch (_) {
      // Ignore storage access errors
    }
  }

  function updateControlLabels() {
    btnMute.setAttribute('aria-label', video.muted ? t('controls.unmute') : t('controls.mute'));
    btnMute.setAttribute('aria-pressed', String(video.muted));

    btnPlayPause.setAttribute('aria-label', video.paused ? t('controls.play') : t('controls.pause'));
    btnPlayPause.setAttribute('aria-pressed', String(video.paused));
  }

  // Language menu interaction
  function toggleLangMenu(forceOpen) {
    const isOpen = !langMenu.hidden;
    const nextOpen = forceOpen !== undefined ? forceOpen : !isOpen;
    langMenu.hidden = !nextOpen;
    langBtn.setAttribute('aria-expanded', String(nextOpen));
  }

  langBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleLangMenu();
  });

  langOptions.forEach((opt) => {
    const select = () => {
      applyLanguage(opt.getAttribute('data-lang'));
      toggleLangMenu(false);
      langBtn.focus();
    };
    opt.addEventListener('click', select);
    opt.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        select();
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (!langSwitcher.contains(e.target)) {
      toggleLangMenu(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !langMenu.hidden) {
      toggleLangMenu(false);
      langBtn.focus();
    }
  });

  // Sync ambient backdrop video with the main intro video
  function syncAmbientTime() {
    if (!ambientVideo) return;
    if (Math.abs(ambientVideo.currentTime - video.currentTime) > 0.15) {
      try {
        ambientVideo.currentTime = video.currentTime;
      } catch (_) {
        // Ignore seek errors before metadata is ready
      }
    }
  }

  function playAmbient() {
    if (!ambientVideo || prefersReducedMotion) return;
    syncAmbientTime();
    ambientVideo.play().catch(() => {});
  }

  function pauseAmbient() {
    if (!ambientVideo) return;
    ambientVideo.pause();
  }

  // Video setup & controls
  function initVideo() {
    const shouldLoop = config.VIDEO_MODE !== 'once';
    video.loop = shouldLoop;
    video.muted = true;

    if (ambientVideo) {
      ambientVideo.loop = shouldLoop;
      ambientVideo.muted = true;
      if (prefersReducedMotion) {
        ambientVideo.pause();
      }
    }

    const tryPlay = () => {
      const promise = video.play();
      if (promise && typeof promise.catch === 'function') {
        promise.catch(() => {
          const resume = () => {
            video.play().catch(() => {});
            playAmbient();
            window.removeEventListener('pointerdown', resume);
          };
          window.addEventListener('pointerdown', resume, { once: true });
        });
      }
      playAmbient();
    };

    video.addEventListener('play', () => {
      playAmbient();
      updateControlLabels();
    });
    video.addEventListener('pause', () => {
      pauseAmbient();
      updateControlLabels();
    });
    video.addEventListener('seeked', syncAmbientTime);
    video.addEventListener('volumechange', updateControlLabels);

    tryPlay();
    updateControlLabels();
  }

  btnMute.addEventListener('click', () => {
    video.muted = !video.muted;
    if (!video.muted && video.paused) {
      video.play().catch(() => {});
    }
    updateControlLabels();
  });

  btnPlayPause.addEventListener('click', () => {
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
    updateControlLabels();
  });

  btnReplay.addEventListener('click', () => {
    video.currentTime = 0;
    if (ambientVideo) {
      try {
        ambientVideo.currentTime = 0;
      } catch (_) {
        // Ignore seek errors before metadata is ready
      }
    }
    video.play().catch(() => {});
    playAmbient();
    updateControlLabels();
  });

  // Validation
  const fieldErrorKeys = {
    name: null,
    jobOrEducation: null,
    whatsapp: null,
  };

  function setFieldError(fieldName, errorKey) {
    fieldErrorKeys[fieldName] = errorKey;
    const errorEl = leadForm.querySelector(`[data-error-for="${fieldName}"]`);
    const inputEl = leadForm.elements[fieldName];
    if (errorEl) {
      errorEl.textContent = errorKey ? t(`errors.${errorKey}`) : '';
    }
    if (inputEl) {
      if (errorKey) {
        inputEl.setAttribute('aria-invalid', 'true');
      } else {
        inputEl.removeAttribute('aria-invalid');
      }
    }
  }

  function refreshVisibleValidationMessages() {
    Object.keys(fieldErrorKeys).forEach((fieldName) => {
      if (fieldErrorKeys[fieldName]) {
        setFieldError(fieldName, fieldErrorKeys[fieldName]);
      }
    });
    if (!formAlert.hidden) {
      formAlert.textContent = t('errors.submitFailed');
    }
  }

  function normalizeWhatsapp(raw) {
    const trimmed = raw.trim();
    const hasPlus = trimmed.startsWith('+');
    const digits = trimmed.replace(/\D/g, '');
    return hasPlus ? `+${digits}` : digits;
  }

  function validateForm() {
    let valid = true;

    const nameVal = inputName.value.trim();
    if (!nameVal) {
      setFieldError('name', 'nameRequired');
      valid = false;
    } else if (nameVal.length < 2) {
      setFieldError('name', 'nameShort');
      valid = false;
    } else {
      setFieldError('name', null);
    }

    const jobVal = inputJob.value.trim();
    if (!jobVal) {
      setFieldError('jobOrEducation', 'jobRequired');
      valid = false;
    } else if (jobVal.length < 2) {
      setFieldError('jobOrEducation', 'jobShort');
      valid = false;
    } else {
      setFieldError('jobOrEducation', null);
    }

    const waRaw = inputWhatsapp.value.trim();
    const waAllowedPattern = /^[+\d\s\-()]+$/;
    const waDigits = waRaw.replace(/\D/g, '');
    if (!waRaw) {
      setFieldError('whatsapp', 'whatsappRequired');
      valid = false;
    } else if (!waAllowedPattern.test(waRaw) || waDigits.length < 7 || waDigits.length > 15) {
      setFieldError('whatsapp', 'whatsappInvalid');
      valid = false;
    } else {
      setFieldError('whatsapp', null);
    }

    return valid;
  }

  [
    [inputName, 'name'],
    [inputJob, 'jobOrEducation'],
    [inputWhatsapp, 'whatsapp'],
  ].forEach(([el, key]) => {
    el.addEventListener('input', () => {
      if (fieldErrorKeys[key]) setFieldError(key, null);
      if (!formAlert.hidden) formAlert.hidden = true;
    });
  });

  // Demo mode storage & CSV export
  function getDemoEntries() {
    try {
      const raw = localStorage.getItem(STORAGE_DEMO_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveDemoEntry(entry) {
    const entries = getDemoEntries();
    entries.push(entry);
    try {
      localStorage.setItem(STORAGE_DEMO_KEY, JSON.stringify(entries));
    } catch (_) {
      // Ignore storage quota errors
    }
    updateDemoUi();
  }

  function updateDemoUi() {
    if (!isDemoMode) {
      demoNotice.hidden = true;
      return;
    }
    demoNotice.hidden = false;
    const count = getDemoEntries().length;
    demoCount.textContent = `(${count})`;
    btnExportCsv.hidden = count === 0;
  }

  function csvCell(value) {
    const str = String(value ?? '');
    return `"${str.replace(/"/g, '""')}"`;
  }

  btnExportCsv.addEventListener('click', () => {
    const entries = getDemoEntries();
    if (!entries.length) return;
    const header = ['Timestamp', 'Name', 'Job or Education', 'WhatsApp', 'Language'];
    const rows = entries.map((item) => [
      item.submittedAt,
      item.name,
      item.jobOrEducation,
      item.whatsapp,
      item.language,
    ]);
    const csv = '\uFEFF' + [header, ...rows].map((row) => row.map(csvCell).join(',')).join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'demo-submissions.csv';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  });

  // Form submission
  function setSubmitting(loading) {
    isSubmitting = loading;
    submitBtn.disabled = loading;
    submitBtn.classList.toggle('is-loading', loading);
    submitLabel.textContent = loading ? t('form.submitting') : t('form.submit');
  }

  function showSuccess() {
    formView.hidden = true;
    successView.hidden = false;
  }

  leadForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    formAlert.hidden = true;

    // Bot honeypot check
    if (inputHoneypot.value.trim()) {
      showSuccess();
      return;
    }

    if (!validateForm()) {
      const firstInvalid = leadForm.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const payload = {
      name: inputName.value.trim(),
      jobOrEducation: inputJob.value.trim(),
      whatsapp: normalizeWhatsapp(inputWhatsapp.value),
      language: currentLang,
      submittedAt: new Date().toISOString(),
    };

    setSubmitting(true);

    try {
      if (isDemoMode) {
        await new Promise((resolve) => setTimeout(resolve, 400));
        saveDemoEntry(payload);
        showSuccess();
      } else {
        const res = await fetch(config.GOOGLE_SCRIPT_URL.trim(), {
          method: 'POST',
          // text/plain avoids CORS preflight OPTIONS requests, which Apps Script does not answer
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload),
          redirect: 'follow',
        });

        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }

        const data = await res.json().catch(() => null);
        if (data && data.status && data.status !== 'ok') {
          throw new Error(data.message || 'Submission rejected');
        }

        showSuccess();
      }
    } catch (_) {
      formAlert.textContent = t('errors.submitFailed');
      formAlert.hidden = false;
    } finally {
      setSubmitting(false);
    }
  });

  btnReset.addEventListener('click', () => {
    leadForm.reset();
    formAlert.hidden = true;
    Object.keys(fieldErrorKeys).forEach((key) => setFieldError(key, null));
    successView.hidden = true;
    formView.hidden = false;
    inputName.focus();
  });

  // Initialize
  initVideo();
  updateDemoUi();
  applyLanguage(detectInitialLanguage());
})();
