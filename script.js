/* ==========================================================================
   VELORA STUDIOS — Interactive Features & Form Validation
   ========================================================================== */

const PORTFOLIO_PLATES = [
  {
    src: 'assets/images/portfolio-birthday-01.webp',
    alt: 'Smiling young woman in a shimmering champagne dress posing with gold balloons in a warm dark studio',
    title: 'Gold Balloon Birthday Glam',
    location: 'Studio Session · Sweet 16 & Milestones',
    spec: '2 Outfits · Balloons & Guided Posing',
    graded: false,
  },
  {
    src: 'assets/images/portfolio-prewedding-01.webp',
    alt: 'Engaged couple embracing outdoors in warm golden-hour sunlight wearing white and cream outfits',
    title: 'Golden-Hour Pre-Wedding',
    location: 'Maya & Daniel · Engagement Shoot',
    spec: 'Outdoor Sunset · Natural Light',
    graded: false,
  },
  {
    src: 'assets/images/portfolio-birthday-02.webp',
    alt: 'Young woman blowing out glowing birthday candles on a cake in front of shimmering gold tinsel',
    title: 'Make a Wish — Cake Shoot',
    location: "Talia's 20th · Studio Backdrop",
    spec: 'Cake & Candles · Shimmer Setup',
    graded: true,
  },
  {
    src: 'assets/images/portfolio-wedding-01.webp',
    alt: 'Bride and groom hugging under a sunlit stone archway on their wedding day',
    title: 'First Look Under the Arch',
    location: 'Camille & Thomas · Wedding Day',
    spec: 'Full Day · Couple Portraits',
    graded: false,
  },
  {
    src: 'assets/images/portfolio-wedding-02.webp',
    alt: 'Outdoor wedding ceremony aisle lined with white flowers and wooden chairs beside a calm lake at sunset',
    title: 'Sunset Lakeside Ceremony',
    location: 'Full Wedding Day & Venue Details',
    spec: 'Two Photographers · All Details',
    graded: false,
  },
  {
    src: 'assets/images/portfolio-portrait-01.webp',
    alt: 'Warm natural-light portrait of a woman in a cozy brown turtleneck sweater against a cream wall',
    title: 'Soft Window Portrait',
    location: 'Solo Session · In-Studio',
    spec: '60 Min Sitting · Soft Skin Edits',
    graded: false,
  },
  {
    src: 'assets/images/portfolio-portrait-02.webp',
    alt: 'Warm black-and-white portrait of a man in a wool coat standing beside a bright apartment window',
    title: 'Classic Black & White',
    location: 'Personal Branding & Headshots',
    spec: 'Timeless B&W · Clean Framing',
    graded: false,
  },
  {
    src: 'assets/images/portfolio-commercial-01.webp',
    alt: 'Glass perfume bottle on a stone block with soft sunlight shadows and linen fabric',
    title: 'Fragrance Product Shoot',
    location: 'Beauty & Lifestyle Brands',
    spec: 'Product Styling · Web & Social',
    graded: false,
  },
  {
    src: 'assets/images/portfolio-event-02.webp',
    alt: 'Two champagne bottles and glass coupes styled on a candlelit evening table',
    title: 'Midnight Toast Details',
    location: 'Birthday Dinners & Private Parties',
    spec: 'Evening Lighting · Candid Vibe',
    graded: true,
  },
  {
    src: 'assets/images/portfolio-event-01.webp',
    alt: 'Classic banquet dining hall with crystal chandeliers, candles, and long white dinner tables',
    title: 'Candlelit Dinner Setup',
    location: 'Receptions, Showers & Galas',
    spec: 'Room Decor · Before Guests Arrive',
    graded: true,
  },
  {
    src: 'assets/images/project-maison.webp',
    alt: 'Model in a cream pleated gown standing in a warm sunbeam inside a stone hall',
    title: 'Autumn Fashion Lookbook',
    location: 'Clothing Lines & Creative Brands',
    spec: 'Lookbook · Campaign Stills',
    graded: false,
  },
];

const PROJECTS = [
  {
    kicker: 'Featured Story I',
    title: 'Golden Hour Birthday Glam',
    subtitle: 'Sweet 16 & Milestone Studio Shoot',
    location: 'Main Studio · Warm Espresso Set',
    year: '2026',
    discipline: 'Birthdays',
    medium: '48 hr Sneak Peeks',
    src: 'assets/images/portfolio-birthday-01.webp',
    alt: 'Young woman in a shimmering champagne dress with gold balloons in a warm studio',
    story:
      'Designed to feel fun, elevated, and totally stress-free. We started with a quick moodboard over WhatsApp, prepped metallic gold balloons and a warm backdrop before arrival, played a favorite playlist during the shoot, and walked through every pose step by step. The birthday girl had 2 outfit changes, a cake moment, and 30 glowing edited photos ready for Instagram and prints in less than a week.',
    serviceName: 'Sweet 16 / Birthday Shoot',
    graded: false,
  },
  {
    kicker: 'Featured Story II',
    title: 'Maya & Daniel',
    subtitle: 'Sunset Pre-Wedding Pictures',
    location: 'Outdoor Park · Golden Hour',
    year: '2026',
    discipline: 'Pre-Wedding',
    medium: '5-Day Gallery',
    src: 'assets/images/portfolio-prewedding-01.webp',
    alt: 'Engaged couple holding each other closely in warm sunset light',
    story:
      'Maya and Daniel wanted pre-wedding photos that felt warm, romantic, and relaxed — nothing stiff or overly edited. We met an hour before sunset, coordinated clean ivory and black outfits, and spent 90 minutes laughing, walking, and catching soft backlight. They used the photos for their save-the-dates, digital invites, and a framed welcome print at their reception.',
    serviceName: 'Pre-Wedding / Engagement Shoot',
    graded: false,
  },
  {
    kicker: 'Featured Story III',
    title: 'Chandelier Celebration Night',
    subtitle: 'Private Dinner & Reception Coverage',
    location: 'Historic Banquet Hall',
    year: '2025',
    discipline: 'Events',
    medium: 'Next-Morning Preview',
    src: 'assets/images/project-gala.webp',
    alt: 'Warm ballroom glowing with chandeliers and long dinner tables set for a celebration',
    story:
      'From the table flowers and candlelight before guests arrived to the toasts, speeches, and packed dance floor later that night, our team captured the full story without getting in the way. The host woke up the next morning to 20 ready-to-share highlight photos while we finished editing the full album.',
    serviceName: 'Event or Party Coverage',
    graded: true,
  },
];

const SERVICE_META = {
  birthdays: { label: '01 — Birthday & Sweet 16', note: 'Outfits · Cake · Guided Posing' },
  weddings: { label: '02 — Pre-Wedding & Weddings', note: 'Engagements · Ceremonies · Receptions' },
  portraits: { label: '03 — Portraits & Graduation', note: 'Solo · Friends · Family · Headshots' },
  events: { label: '04 — Events & Brand Shoots', note: 'Parties · Lookbooks · Products' },
};

/* ---------- 1. Header Scroll State ---------- */
const initHeader = () => {
  const header = document.getElementById('site-header');
  if (!header) return;

  const update = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 48);
  };

  update();
  window.addEventListener('scroll', update, { passive: true });
};

/* ---------- 2. Native Dialog Light-Dismiss Fallback ---------- */
const initDialogSupport = () => {
  const dialogs = document.querySelectorAll('dialog');

  document.querySelectorAll('[data-close-dialog]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const dialog = btn.closest('dialog');
      if (dialog?.open) dialog.close();
    });
  });

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    dialogs.forEach((dialog) => {
      dialog.addEventListener('click', (event) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const inside =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (!inside) dialog.close();
      });
    });
  }
};

/* ---------- 3. Mobile Navigation Drawer ---------- */
const initMobileMenu = () => {
  const toggle = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-menu-dialog');
  if (!toggle || !drawer) return;

  toggle.addEventListener('click', () => {
    drawer.showModal();
  });

  drawer.querySelectorAll('[data-close-drawer]').forEach((link) => {
    link.addEventListener('click', () => {
      drawer.close();
    });
  });
};

/* ---------- 4. Scroll Reveal Fallback ---------- */
const initScrollReveals = () => {
  const hasNativeScrollAnim = CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
  const allowsMotion = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;

  if (hasNativeScrollAnim || !allowsMotion) return;

  const targets = document.querySelectorAll('.reveal');
  if (!targets.length) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  targets.forEach((el) => {
    el.classList.add('js-reveal');
    observer.observe(el);
  });
};

/* ---------- 5. Portfolio Filtering ---------- */
const initPortfolioFilter = () => {
  const tabs = document.querySelectorAll('.filter-tab');
  const cards = document.querySelectorAll('.portfolio-card');
  if (!tabs.length || !cards.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;

      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      cards.forEach((card) => {
        const matches = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !matches);
      });
    });
  });
};

/* ---------- 6. Portfolio Lightbox Dialog ---------- */
const initLightbox = () => {
  const dialog = document.getElementById('lightbox-dialog');
  const img = document.getElementById('lightbox-img');
  const title = document.getElementById('lightbox-title');
  const meta = document.getElementById('lightbox-meta');
  const spec = document.getElementById('lightbox-spec');
  const counter = document.getElementById('lightbox-counter');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  if (!dialog || !img || !title) return;

  let currentIndex = 0;

  const render = (index) => {
    currentIndex = (index + PORTFOLIO_PLATES.length) % PORTFOLIO_PLATES.length;
    const item = PORTFOLIO_PLATES[currentIndex];
    img.src = item.src;
    img.alt = item.alt;
    img.classList.toggle('img-editorial-grade', item.graded);
    title.textContent = item.title;
    meta.textContent = item.location;
    spec.textContent = item.spec;
    counter.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(PORTFOLIO_PLATES.length).padStart(2, '0')}`;
  };

  document.querySelectorAll('[data-open-lightbox]').forEach((btn) => {
    btn.addEventListener('click', () => {
      render(Number(btn.dataset.openLightbox));
      dialog.showModal();
    });
  });

  prevBtn?.addEventListener('click', () => render(currentIndex - 1));
  nextBtn?.addEventListener('click', () => render(currentIndex + 1));

  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') render(currentIndex - 1);
    if (e.key === 'ArrowRight') render(currentIndex + 1);
  });
};

/* ---------- 7. Interactive Services Accordion & Sticky Preview ---------- */
const initServices = () => {
  const items = document.querySelectorAll('.service-item');
  const previewImgs = document.querySelectorAll('.services-preview__img');
  const previewLabel = document.getElementById('service-preview-label');
  const previewNote = document.getElementById('service-preview-note');
  if (!items.length) return;

  const activate = (key) => {
    items.forEach((item) => {
      const isMatch = item.dataset.serviceKey === key;
      const btn = item.querySelector('.service-item__trigger');
      const body = item.querySelector('.service-item__body');
      item.classList.toggle('is-active', isMatch);
      btn?.setAttribute('aria-expanded', String(isMatch));
      if (body) body.hidden = !isMatch;
    });

    previewImgs.forEach((img) => {
      img.classList.toggle('is-active', img.dataset.serviceImg === key);
    });

    const meta = SERVICE_META[key];
    if (meta && previewLabel && previewNote) {
      previewLabel.textContent = meta.label;
      previewNote.textContent = meta.note;
    }
  };

  items.forEach((item) => {
    const key = item.dataset.serviceKey;
    const btn = item.querySelector('.service-item__trigger');
    btn?.addEventListener('click', () => activate(key));
  });

  document.querySelectorAll('[data-preselect-service]').forEach((link) => {
    link.addEventListener('click', () => {
      const select = document.getElementById('service-type');
      if (select) {
        select.value = link.dataset.preselectService;
        select.dispatchEvent(new Event('change', { bubbles: true }));
      }
    });
  });
};

/* ---------- 8. Featured Story Dialog ---------- */
const initProjects = () => {
  const dialog = document.getElementById('project-dialog');
  const kicker = document.getElementById('project-modal-kicker');
  const img = document.getElementById('project-modal-img');
  const title = document.getElementById('project-modal-title');
  const subtitle = document.getElementById('project-modal-subtitle');
  const loc = document.getElementById('project-modal-location');
  const year = document.getElementById('project-modal-year');
  const discipline = document.getElementById('project-modal-discipline');
  const medium = document.getElementById('project-modal-medium');
  const story = document.getElementById('project-modal-story');
  const cta = document.getElementById('project-modal-cta');

  if (!dialog) return;

  let activeProject = PROJECTS[0];

  document.querySelectorAll('[data-open-project]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const project = PROJECTS[Number(btn.dataset.openProject)];
      if (!project) return;
      activeProject = project;
      kicker.textContent = project.kicker;
      img.src = project.src;
      img.alt = project.alt;
      img.classList.toggle('img-editorial-grade', project.graded);
      title.textContent = project.title;
      subtitle.textContent = project.subtitle;
      loc.textContent = project.location;
      year.textContent = project.year;
      discipline.textContent = project.discipline;
      medium.textContent = project.medium;
      story.textContent = project.story;
      dialog.showModal();
    });
  });

  cta?.addEventListener('click', () => {
    const select = document.getElementById('service-type');
    if (select) {
      select.value = activeProject.serviceName;
      select.dispatchEvent(new Event('change', { bubbles: true }));
    }
    dialog.close();
  });
};

/* ---------- 9. Testimonials Carousel ---------- */
const initTestimonials = () => {
  const stage = document.getElementById('testimonials-stage');
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.testimonial-dot');
  const counter = document.getElementById('testimonial-counter');
  const prevBtn = document.getElementById('testimonial-prev');
  const nextBtn = document.getElementById('testimonial-next');
  if (!slides.length || !stage) return;

  let index = 0;
  let timer = null;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const show = (nextIndex) => {
    index = (nextIndex + slides.length) % slides.length;
    slides.forEach((s, i) => {
      const active = i === index;
      s.hidden = !active;
      s.classList.toggle('is-active', active);
    });
    dots.forEach((d, i) => {
      const active = i === index;
      d.classList.toggle('is-active', active);
      d.setAttribute('aria-selected', String(active));
    });
    if (counter) {
      counter.textContent = `${String(index + 1).padStart(2, '0')} — ${String(slides.length).padStart(2, '0')}`;
    }
  };

  const stopAuto = () => {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  };

  const startAuto = () => {
    if (reducedMotion) return;
    stopAuto();
    timer = setInterval(() => show(index + 1), 6800);
  };

  prevBtn?.addEventListener('click', () => {
    show(index - 1);
    startAuto();
  });

  nextBtn?.addEventListener('click', () => {
    show(index + 1);
    startAuto();
  });

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      show(Number(dot.dataset.dot));
      startAuto();
    });
  });

  stage.addEventListener('mouseenter', stopAuto);
  stage.addEventListener('mouseleave', startAuto);
  stage.addEventListener('focusin', stopAuto);
  stage.addEventListener('focusout', startAuto);

  startAuto();
};

/* ---------- 10. Accessible Form Validation ---------- */
const initAccessibleForms = () => {
  const linkError = (el, shown) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  const announcer = document.createElement('div');
  announcer.setAttribute('aria-live', 'polite');
  announcer.classList.add('visually-hidden');
  document.body.append(announcer);

  let announceTimer;
  let announcedField;

  const spokenText = (node) => {
    const copy = node.cloneNode(true);
    copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
    copy.querySelectorAll('[role="img"][aria-label]').forEach((n) => {
      n.replaceWith(`${n.getAttribute('aria-label')}: `);
    });
    return copy.textContent.replace(/\s+/g, ' ').trim();
  };

  const announceError = (el) => {
    const error = document.getElementById(el.dataset.error);
    if (!error) return;
    const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : '';
    clearTimeout(announceTimer);
    announcer.textContent = '';
    announcedField = el;
    announceTimer = setTimeout(() => {
      announcer.textContent = label + spokenText(error);
    }, 450);
  };

  const flagged = new WeakSet();
  const announced = new WeakSet();
  const dirtyFallback = new WeakMap();
  const supportsUserInvalid = CSS.supports('selector(:user-invalid)');

  const isFieldInvalid = (el) =>
    supportsUserInvalid ? el.matches(':user-invalid') : el.classList.contains('user-invalid-fallback');

  const syncAria = (el, announce = false) => {
    if (!el?.matches?.('input, select, textarea')) return;
    const invalid = isFieldInvalid(el);

    if (invalid) {
      if (announce && !announced.has(el) && el.dataset.error) {
        announceError(el);
        announced.add(el);
      }
      el.setAttribute('aria-invalid', 'true');
      linkError(el, true);
      flagged.add(el);
    } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
      el.setAttribute('aria-invalid', 'false');
      linkError(el, false);
      flagged.delete(el);
      announced.delete(el);
      if (announcedField === el) {
        clearTimeout(announceTimer);
        announcer.textContent = '';
      }
    }
  };

  document.querySelectorAll('input, select, textarea').forEach((el) => syncAria(el));

  let pendingInvalidFocus = [];
  document.addEventListener(
    'invalid',
    (e) => {
      e.preventDefault();
      const target = e.target;
      if (!supportsUserInvalid && target.checkValidity) {
        dirtyFallback.set(target, { hasInteracted: true, hasBlurred: true });
        target.classList.add('user-invalid-fallback');
      }
      announced.add(target);
      syncAria(target);
      if (pendingInvalidFocus.length === 0) {
        queueMicrotask(() => {
          pendingInvalidFocus[0]?.focus();
          pendingInvalidFocus = [];
        });
      }
      pendingInvalidFocus.push(target);
    },
    true
  );

  document.addEventListener(
    'blur',
    (e) => {
      const target = e.target;
      if (!supportsUserInvalid && target.checkValidity) {
        const state = dirtyFallback.get(target) || { hasInteracted: false, hasBlurred: false };
        state.hasBlurred = true;
        dirtyFallback.set(target, state);
        if (state.hasInteracted) {
          target.classList.toggle('user-invalid-fallback', !target.validity.valid);
        }
      }
      syncAria(target, true);
    },
    true
  );

  document.addEventListener('input', (e) => {
    const target = e.target;
    if (!supportsUserInvalid && target.checkValidity) {
      const state = dirtyFallback.get(target) || { hasInteracted: false, hasBlurred: false };
      state.hasInteracted = true;
      dirtyFallback.set(target, state);
      if (state.hasBlurred) {
        target.classList.toggle('user-invalid-fallback', !target.validity.valid);
      }
    }
    if (target.hasAttribute?.('aria-invalid')) syncAria(target);
  });

  document.addEventListener(
    'change',
    (e) => {
      const target = e.target;
      if (!supportsUserInvalid && target.checkValidity) {
        const state = dirtyFallback.get(target) || { hasInteracted: false, hasBlurred: false };
        state.hasInteracted = true;
        dirtyFallback.set(target, state);
        if (state.hasBlurred) {
          target.classList.toggle('user-invalid-fallback', !target.validity.valid);
        }
      }
      syncAria(target, true);
    },
    true
  );

  // Booking Form Submission
  const bookingForm = document.getElementById('booking-form');
  const confirmation = document.getElementById('booking-confirmation');
  const confirmName = document.getElementById('confirm-name');
  const confirmService = document.getElementById('confirm-service');
  const resetBtn = document.getElementById('reset-booking-btn');

  bookingForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!bookingForm.checkValidity()) {
      const firstInvalid = bookingForm.querySelector(':invalid');
      firstInvalid?.focus();
      return;
    }

    const nameVal = bookingForm.fullName.value.trim().split(' ')[0] || 'friend';
    const serviceVal = bookingForm.serviceType.value || 'a photo session';
    if (confirmName) confirmName.textContent = nameVal;
    if (confirmService) confirmService.textContent = serviceVal;

    bookingForm.hidden = true;
    if (confirmation) confirmation.hidden = false;
  });

  resetBtn?.addEventListener('click', () => {
    bookingForm?.reset();
    bookingForm?.querySelectorAll('input, select, textarea').forEach((el) => {
      el.classList.remove('user-invalid-fallback');
      dirtyFallback.delete(el);
      syncAria(el);
    });
    if (confirmation) confirmation.hidden = true;
    if (bookingForm) bookingForm.hidden = false;
    bookingForm?.fullName?.focus();
  });

  // Updates Signup Submission
  const newsForm = document.getElementById('newsletter-form');
  const newsSuccess = document.getElementById('newsletter-success');

  newsForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!newsForm.checkValidity()) {
      newsForm.querySelector(':invalid')?.focus();
      return;
    }
    newsForm.reset();
    if (newsSuccess) newsSuccess.hidden = false;
    setTimeout(() => {
      newsForm.querySelectorAll('input').forEach((el) => syncAria(el));
    });
  });
};

/* ---------- Initialize All ---------- */
document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initDialogSupport();
  initMobileMenu();
  initScrollReveals();
  initPortfolioFilter();
  initLightbox();
  initServices();
  initProjects();
  initTestimonials();
  initAccessibleForms();
});
