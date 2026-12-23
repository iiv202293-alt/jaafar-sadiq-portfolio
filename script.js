/* ==========================================================================
   Jaafar Sadiq — «الكَرّاسة» Interactive Spine, Specimen Ledger & Lightbox
   ========================================================================== */

(function () {
  'use strict';

  const PLATES = [
    {
      id: 'awaresy',
      num: '٠١',
      tag: 'لوحة ٠١ / ٠٤',
      titleAr: 'هوية أويرسي',
      titleEn: 'Awaresy Identity System',
      category: 'هوية بصرية',
      year: '2026',
      deliverables: 'العلامة، القرطاسية، نظام الألوان',
      location: 'بغداد',
      image: 'assets/awaresy_identity.jpg',
      alt: 'نظام الهوية البصرية والمطبوعات لعلامة أويرسي على ورق قطني كريمي وبطاقات صدئة',
      description:
        'نظام هوية بصرية هادئ يجمع بين الورق القطني غير اللامع وطباعة دقيقة بدرجات الكريمي والأرضي الداكن والصدأ، مع رمز هندسي بسيط يعمل بسلاسة على المطبوعات والمنصات الرقمية.'
    },
    {
      id: 'ministry',
      num: '٠٢',
      tag: 'لوحة ٠٢ / ٠٤',
      titleAr: 'شعار وزارة البيئة',
      titleEn: 'Ministry of Environment Logo',
      category: 'شعار مؤسّسي',
      year: '2025',
      deliverables: 'الشعار الرسمي، شبكة البناء، دليل التطبيق',
      location: 'العراق',
      image: 'assets/ministry_env_logo.jpg',
      alt: 'شعار وزارة البيئة مطبوعاً بالحبر الكريمي على ورق أخضر غابي غير لامع',
      description:
        'علامة مؤسّسية متوازنة تستلهم حركة الأنهار العراقية وحيوية الطبيعة داخل تكوين دائري هندسي واضح، صُمّم ليحافظ على وضوحه وقوته في المطبوعات الرسمية والأختام واللوحات الميدانية.'
    },
    {
      id: 'ownership',
      num: '٠٣',
      tag: 'لوحة ٠٣ / ٠٤',
      titleAr: 'ملصق OWNERSHIP',
      titleEn: 'OWNERSHIP Screenprint Poster',
      category: 'ملصق فني',
      year: '2025',
      deliverables: 'طباعة سلك سكرين محدودة، مقاس A2',
      location: 'بغداد',
      image: 'assets/ownership_poster.jpg',
      alt: 'ملصق مطبوع بتقنية السلك سكرين بعنوان OWNERSHIP بأشكال معمارية هندسية ودائرة صدئة',
      description:
        'عمل مطبوع بتقنية السلك سكرين يناقش علاقة الإنسان بالمكان والملكية عبر كتل معمارية متدرّجة باللون الأسود الزيتوني تتوسّطها دائرة صدئة واحدة على ورق كريمي ذي ملمس واضح.'
    },
    {
      id: 'medusa',
      num: '٠٤',
      tag: 'لوحة ٠٤ / ٠٤',
      titleAr: 'ملصق MEDUSA',
      titleEn: 'MEDUSA Exhibition Poster',
      category: 'ملصق معرض',
      year: '2026',
      deliverables: 'ملصق معرض، معالجة بصرية تجريدية',
      location: 'بغداد',
      image: 'assets/medusa_poster.jpg',
      alt: 'ملصق معرض فني بعنوان MEDUSA بأقواس هندسية تجريدية على خلفية خضراء غابية',
      description:
        'معالجة تجريدية لأسطورة ميدوسا عبر أقواس وشرائط هندسية متداخلة بأسلوب القصّ المسطّح، مطبوعة بثلاثة أحبار متقشّفة على خلفية خضراء غابية عميقة تمنح الشكل حضوراً هادئاً.'
    }
  ];

  const SERVICES = [
    {
      num: '٠١',
      title: 'الهوية البصرية',
      en: 'Brand Identity',
      tone: 'rust',
      desc: 'بناء أنظمة بصرية متكاملة تشمل العلامة، الخطوط، الألوان، وأدلة الاستخدام للمؤسسات والمشاريع الناشئة.',
      deliverables: 'العلامة · الخطوط · القرطاسية · الدليل',
      refLabel: 'شاهد اللوحة ٠١ ←',
      refHref: '#plate-1'
    },
    {
      num: '٠٢',
      title: 'تصميم الشعارات',
      en: 'Logo Design',
      tone: 'forest',
      desc: 'علامات هندسية واضحة وقابلة للطباعة على مختلف المقاسات دون أن تفقد اتزانها أو طابعها المميّز.',
      deliverables: 'الرمز · شبكة البناء · النسخ الرسمية',
      refLabel: 'شاهد اللوحة ٠٢ ←',
      refHref: '#plate-2'
    },
    {
      num: '٠٣',
      title: 'الملصقات والمطبوعات',
      en: 'Posters & Print',
      tone: 'cream',
      desc: 'ملصقات معارض ثقافية وفنية وإخراج مطبعي يحترم ملمس الورق وهدوء التكوين والتباين الحاد.',
      deliverables: 'ملصقات معارض · سلك سكرين · مطبوعات ثقافية',
      refLabel: 'شاهد اللوحة ٠٣ ←',
      refHref: '#plate-3'
    },
    {
      num: '٠٤',
      title: 'الإخراج الفني',
      en: 'Art Direction',
      tone: 'rust',
      desc: 'توجيه بصري متماسك للحملات الثقافية والمشاريع الإبداعية من صياغة الفكرة حتى الإشراف على الطباعة.',
      deliverables: 'المفهوم البصري · تنسيق الطباعة · الإشراف',
      refLabel: 'تواصل حول مشروع ←',
      refHref: '#contact'
    }
  ];

  // 1. Live Binding Spine Scroll Tracker + Progress Stitch
  const spineLinks = document.querySelectorAll('.spine-link[data-section]');
  const spineProgress = document.getElementById('spine-progress');
  const sections = ['cover', 'plate-1', 'plate-2', 'plate-3', 'plate-4', 'services', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function updateSpine() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100)) : 0;

    if (spineProgress) {
      if (window.innerWidth >= 900) {
        spineProgress.style.height = pct + '%';
        spineProgress.style.width = '3px';
      } else {
        spineProgress.style.width = pct + '%';
        spineProgress.style.height = '2px';
      }
    }

    const triggerLine = scrollTop + window.innerHeight * 0.35;
    let currentId = 'cover';
    for (const sec of sections) {
      if (sec.offsetTop <= triggerLine) {
        currentId = sec.id;
      }
    }
    spineLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('data-section') === currentId);
    });
  }

  window.addEventListener('scroll', updateSpine, { passive: true });
  window.addEventListener('resize', updateSpine, { passive: true });
  updateSpine();

  // 2. Services Interactive Specimen Ledger
  const ledgerBtns = document.querySelectorAll('.ledger-btn');
  const mobilePanels = document.querySelectorAll('.ledger-mobile-body');
  const specimenBox = document.getElementById('ledger-specimen');
  const specNum = document.getElementById('specimen-num');
  const specEn = document.getElementById('specimen-en');
  const specHeading = document.getElementById('specimen-heading');
  const specDesc = document.getElementById('specimen-desc');
  const specDeliv = document.getElementById('specimen-deliverables');
  const specRef = document.getElementById('specimen-ref');

  function activateService(idx) {
    const s = SERVICES[idx];
    if (!s) return;

    ledgerBtns.forEach((btn, i) => {
      const active = i === idx;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    mobilePanels.forEach((panel, i) => {
      panel.classList.toggle('is-open', i === idx);
    });

    if (specimenBox) {
      specimenBox.setAttribute('data-tone', s.tone);
      specNum.textContent = s.num;
      specEn.textContent = s.en;
      specHeading.textContent = s.title;
      specDesc.textContent = s.desc;
      specDeliv.textContent = s.deliverables;
      specRef.textContent = s.refLabel;
      specRef.setAttribute('href', s.refHref);
    }
  }

  ledgerBtns.forEach((btn) => {
    const idx = Number(btn.getAttribute('data-service'));
    btn.addEventListener('click', () => activateService(idx));
    btn.addEventListener('mouseenter', () => {
      if (window.innerWidth >= 900) activateService(idx);
    });
  });

  // 3. Full-Plate Specimen Lightbox
  const projectModal = document.getElementById('project-modal');
  const closeProjectBtn = document.getElementById('close-project-modal');
  const prevPlateBtn = document.getElementById('prev-plate-btn');
  const nextPlateBtn = document.getElementById('next-plate-btn');

  const lbTag = document.getElementById('lb-tag');
  const lbImg = document.getElementById('lb-img');
  const lbNum = document.getElementById('lb-num');
  const lbTitle = document.getElementById('lb-title');
  const lbEn = document.getElementById('lb-en');
  const lbDesc = document.getElementById('lb-desc');
  const lbCat = document.getElementById('lb-cat');
  const lbYear = document.getElementById('lb-year');
  const lbDeliv = document.getElementById('lb-deliv');
  const lbLoc = document.getElementById('lb-loc');

  let activePlateIdx = 0;
  let lastFocus = null;

  function renderPlate(idx) {
    const p = PLATES[idx];
    if (!p) return;
    activePlateIdx = idx;
    lbTag.textContent = p.tag;
    lbNum.textContent = p.num;
    lbTitle.textContent = p.titleAr;
    lbEn.textContent = p.titleEn;
    lbDesc.textContent = p.description;
    lbCat.textContent = p.category;
    lbYear.textContent = p.year;
    lbDeliv.textContent = p.deliverables;
    lbLoc.textContent = p.location;
    lbImg.src = p.image;
    lbImg.alt = p.alt;
  }

  function openModal(backdrop, focusEl) {
    lastFocus = document.activeElement;
    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    if (focusEl) setTimeout(() => focusEl.focus(), 60);
  }

  function closeModal(backdrop) {
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  document.querySelectorAll('[data-project]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const id = trigger.getAttribute('data-project');
      const idx = PLATES.findIndex((p) => p.id === id);
      if (idx !== -1) {
        renderPlate(idx);
        openModal(projectModal, closeProjectBtn);
      }
    });
  });

  closeProjectBtn.addEventListener('click', () => closeModal(projectModal));
  projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) closeModal(projectModal);
  });

  prevPlateBtn.addEventListener('click', () => {
    renderPlate((activePlateIdx - 1 + PLATES.length) % PLATES.length);
  });
  nextPlateBtn.addEventListener('click', () => {
    renderPlate((activePlateIdx + 1) % PLATES.length);
  });

  // 4. Cream Contact Inquiry Drawer
  const contactModal = document.getElementById('contact-modal');
  const openContactBtn = document.getElementById('open-contact-btn');
  const closeContactBtn = document.getElementById('close-contact-modal');
  const inquiryForm = document.getElementById('inquiry-form');
  const inquiryDone = document.getElementById('inquiry-done');
  const inquirySummary = document.getElementById('inquiry-summary');

  openContactBtn.addEventListener('click', () => {
    inquiryForm.hidden = false;
    inquiryDone.hidden = true;
    openModal(contactModal, closeContactBtn);
  });

  closeContactBtn.addEventListener('click', () => closeModal(contactModal));
  contactModal.addEventListener('click', (e) => {
    if (e.target === contactModal) closeModal(contactModal);
  });

  inquiryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!inquiryForm.checkValidity()) {
      inquiryForm.reportValidity();
      return;
    }
    const name = document.getElementById('inq-name').value.trim();
    const scope = document.getElementById('inq-service').value;
    inquirySummary.textContent = `شكراً يا ${name}. تم تجهيز بطاقة مراسلتك حول «${scope}».`;
    inquiryForm.hidden = true;
    inquiryDone.hidden = false;
    inquiryForm.reset();
  });

  // 5. One-click email copy stamp
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyBadge = document.getElementById('copy-badge');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = 'hello@jaafarsadiq.design';
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const tmp = document.createElement('textarea');
        tmp.value = email;
        tmp.style.position = 'fixed';
        tmp.style.opacity = '0';
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        document.body.removeChild(tmp);
      }
      copyBadge.classList.add('is-visible');
      setTimeout(() => copyBadge.classList.remove('is-visible'), 2400);
    });
  }

  // 6. Keyboard support (RTL arrows in lightbox + Escape)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (projectModal.classList.contains('is-open')) closeModal(projectModal);
      if (contactModal.classList.contains('is-open')) closeModal(contactModal);
    } else if (projectModal.classList.contains('is-open')) {
      if (e.key === 'ArrowLeft') renderPlate((activePlateIdx + 1) % PLATES.length);
      if (e.key === 'ArrowRight') renderPlate((activePlateIdx - 1 + PLATES.length) % PLATES.length);
    }
  });
})();
