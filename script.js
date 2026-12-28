/* ==========================================================================
   VELORA STUDIOS — Sales-Driven Editorial Interactions & Quote Estimator
   ========================================================================== */

const WHATSAPP_NUMBER = '447700900000'; // Replace with real studio WhatsApp number

const PORTFOLIO_PLATES = [
  {
    src: 'assets/images/portfolio-trad-gele.webp',
    alt: 'Nigerian bride in a gold gele headwrap, champagne sheer veil, beaded gown, and henna hands',
    title: 'Gold Gele Bridal Portrait',
    location: 'Traditional Bridal Preparation',
    spec: 'True-to-Tone Lighting · Full Gallery',
    category: 'weddings',
    graded: false,
  },
  {
    src: 'assets/images/portfolio-prewedding-01.webp',
    alt: 'Engaged Nigerian couple embracing in tailored black attire against a warm bronze studio backdrop',
    title: 'Zainab & Tunde — Pre-Wedding',
    location: 'Warm Bronze Studio Series',
    spec: '2 Looks · 5-Day Delivery',
    category: 'weddings',
    graded: false,
  },
  {
    src: 'assets/images/portfolio-birthday-01.webp',
    alt: 'Poised woman in a wine satin dress seated with glossy balloons in a moody studio',
    title: 'Milestone Birthday Glam',
    location: 'Sweet 16, 21st & Milestone Studios',
    spec: 'Guided Posing · 48h Sneak Peeks',
    category: 'birthdays',
    graded: false,
  },
  {
    src: 'assets/images/portfolio-grad-01.webp',
    alt: 'Smiling university graduate in black academic gown holding her cap outdoors on campus',
    title: 'Convocation & Induction',
    location: 'Campus & Studio Portraits',
    spec: 'Solo & Family · 48h Previews',
    category: 'inductions',
    graded: false,
  },
  {
    src: 'assets/images/portfolio-wedding-02.webp',
    alt: "Groom kneeling in a black tuxedo holding his bride's hands during a white wedding ceremony",
    title: 'The Vows — White Wedding',
    location: 'Ceremony & Reception Coverage',
    spec: 'Two Photographers · Full Story',
    category: 'weddings',
    graded: false,
  },
  {
    src: 'assets/images/portfolio-trad-01.webp',
    alt: 'Traditional Igbo wedding couple in coral beads, embroidered red cap, and sequined gown',
    title: 'Igba Nkwu — Coral & Lace',
    location: 'Chidinma & Emeka · Full Day',
    spec: 'Beads, Dance & Family Formals',
    category: 'weddings',
    graded: false,
  },
  {
    src: 'assets/images/portfolio-portrait-01.webp',
    alt: 'Confident woman in a tailored black blazer against a rich espresso-brown studio backdrop',
    title: 'Executive Brand Portrait',
    location: 'Founders, Press & LinkedIn',
    spec: 'Editorial Studio Lighting',
    category: 'brands',
    graded: false,
  },
  {
    src: 'assets/images/portfolio-commercial-01.webp',
    alt: 'Minimalist glass perfume bottle on travertine stone beside draped ivory linen in afternoon sunlight',
    title: "Maison L'Aube Fragrance",
    location: 'Commercial Product Campaign',
    spec: 'Styling & Web-Ready Masters',
    category: 'brands',
    graded: false,
  },
  {
    src: 'assets/images/portfolio-trad-02.webp',
    alt: 'Couple in coordinated blue lace, gele, and agbada framed beneath a white architectural archway',
    title: 'Aso-Oke & Agbada',
    location: 'Amina & Yusuf · Nikkah',
    spec: 'Traditional & Couple Portraits',
    category: 'weddings',
    graded: false,
  },
  {
    src: 'assets/images/portfolio-venue-01.webp',
    alt: 'Outdoor wedding ceremony aisle lined with white roses overlooking a serene lake at dusk',
    title: 'Villa Lario Ceremony',
    location: 'Destination Wedding · Lake Como',
    spec: 'Architecture & Floral Details',
    category: 'weddings',
    graded: false,
  },
  {
    src: 'assets/images/portfolio-trad-03.webp',
    alt: "Close-up of a bride's diamond ring over gold-and-blue beaded traditional lace fabric",
    title: 'Beadwork & Heirloom Ring',
    location: 'Bridal Detail Editorial',
    spec: 'Macro Craft & Texture',
    category: 'weddings',
    graded: false,
  },
  {
    src: 'assets/images/portfolio-event-01.webp',
    alt: 'Grand neoclassical dining hall with crystal chandeliers, tapers, and white linen tables',
    title: 'The Conservatory Gala',
    location: 'Private Dinners & Receptions',
    spec: 'Next-Morning Press Preview',
    category: 'brands',
    graded: true,
  },
  {
    src: 'assets/images/project-maison.webp',
    alt: 'Fashion model in an ivory pleated couture gown standing in a beam of golden sunlight inside a limestone gallery',
    title: 'Atelier Sorel — Autumn Couture',
    location: 'Milan · Brand Campaign',
    spec: 'Editorial Print & Digital Rights',
    category: 'brands',
    graded: false,
  },
];

const PACKAGE_CATALOG = {
  weddings: {
    label: 'Weddings & Pre-Wedding',
    tiers: {
      essential: {
        name: 'Essential',
        price: 750,
        meta: 'Pre-wedding OR Registry · 3 hrs · 40 edited photos',
        desc: 'Ideal for save-the-date pre-wedding shoots, court registries, or intimate engagement portraits.',
        features: [
          '3 hours studio or outdoor coverage',
          '2 outfit changes & guided posing',
          '40 naturally retouched photos',
          '48-hour sneak peeks + 5-day gallery',
        ],
      },
      signature: {
        name: 'Signature',
        price: 1850,
        featured: true,
        badge: 'Most Booked',
        meta: 'Full day · 2 photographers · 48h previews',
        desc: 'Complete single-day coverage for Traditional (Igba Nkwu / Nikkah) or White Weddings.',
        features: [
          'Up to 10 hours · Lead + second shooter',
          'Getting ready, ceremony & reception',
          '350+ color-calibrated edited photos',
          'Complimentary digital invite preview set',
        ],
      },
      luxury: {
        name: 'Luxury Collection',
        price: 3400,
        meta: 'Pre-wedding + Full Wedding · Heirloom album',
        desc: 'End-to-end coverage uniting your pre-wedding shoot, traditional ceremony, and white wedding.',
        features: [
          'Pre-wedding shoot + 2 wedding days',
          'Lead & second editorial photographers',
          '600+ edited photos + priority 24h sneak peeks',
          'Hand-bound 40-page linen heirloom album',
        ],
      },
    },
  },
  birthdays: {
    label: 'Birthdays & Sweet 16',
    tiers: {
      essential: {
        name: 'Essential',
        price: 280,
        meta: 'Studio · 1 hr · 1 outfit · 15 photos',
        desc: 'Clean, flattering portraits for a crisp birthday post without spending all afternoon in studio.',
        features: [
          '60-minute private studio session',
          '1 outfit + choice of neutral backdrop',
          '15 glowing edited photographs',
          '48-hour sneak peek included',
        ],
      },
      signature: {
        name: 'Signature',
        price: 450,
        featured: true,
        badge: 'Most Booked',
        meta: 'Studio or Outdoor · 2 hrs · 2–3 outfits',
        desc: 'Our signature Sweet 16, 18th, 21st & 30th glam experience with cake, balloons & guided posing.',
        features: [
          '2-hour session · 2–3 outfit changes',
          'Balloons, cake & props welcome',
          '28 edited photos (natural skin tones)',
          'Playlist, styling guidance & 48h previews',
        ],
      },
      luxury: {
        name: 'Luxury Collection',
        price: 890,
        meta: 'Studio shoot + Birthday Dinner · 50+ photos',
        desc: 'Pairs your studio portrait session with candid evening coverage of your birthday dinner or party.',
        features: [
          '2-hour glam studio shoot (3 outfits)',
          '3-hour dinner or party reportage',
          '55+ edited high-resolution photos',
          'Next-morning preview reel of highlights',
        ],
      },
    },
  },
  inductions: {
    label: 'Inductions & Grads',
    tiers: {
      essential: {
        name: 'Essential',
        price: 220,
        meta: 'Solo Studio · 45 mins · 12 edited photos',
        desc: 'Polished gown, wig-and-gown, or white-coat portraits delivered fast for announcements.',
        features: [
          '45-minute studio sitting',
          '1 look (academic robe or white coat)',
          '12 crisp edited portraits',
          '48-hour delivery ready for social & CV',
        ],
      },
      signature: {
        name: 'Signature',
        price: 380,
        featured: true,
        badge: 'Most Booked',
        meta: 'Solo + Family · 90 mins · 2 outfits',
        desc: 'Celebrate with proud parents, siblings, and best friends both in studio and on campus.',
        features: [
          '90-minute studio or campus session',
          '2 looks (robe/white coat + formal attire)',
          'Family & friend group shots included',
          '25 edited photos + 48h sneak peeks',
        ],
      },
      luxury: {
        name: 'Luxury Collection',
        price: 720,
        meta: 'Ceremony Hall + Family Portraits · 60+ photos',
        desc: 'Full coverage from your morning induction portraits through the ceremony and celebration lunch.',
        features: [
          'Pre-ceremony solo & family portraits',
          'Live induction/convocation hall coverage',
          '60+ edited photos + priority highlights',
          'Framed 12×16 archival celebration print',
        ],
      },
    },
  },
  brands: {
    label: 'Portraits, Events & Brands',
    tiers: {
      essential: {
        name: 'Essential',
        price: 320,
        meta: 'Executive Headshots · 1 hr · 15 photos',
        desc: 'Sharp, confident studio portraits for founders, executives, press features, and LinkedIn.',
        features: [
          '60-minute lighting-sculpted session',
          '2 wardrobe looks & pose coaching',
          '15 retouched high-res portraits',
          'Cropped sizes for LinkedIn & web',
        ],
      },
      signature: {
        name: 'Signature',
        price: 950,
        featured: true,
        badge: 'Most Booked',
        meta: 'Half-Day Brand / Event · 4 hrs · 45+ photos',
        desc: 'Tailored product shoots, fashion lookbooks, or intimate dinner & corporate event coverage.',
        features: [
          '4 hours studio or on-location production',
          'Product styling or event reportage',
          '45+ color-graded commercial images',
          'Web, print & social usage license',
        ],
      },
      luxury: {
        name: 'Luxury Collection',
        price: 2200,
        meta: 'Full Campaign / Gala · 8 hrs · Full Rights',
        desc: 'Complete art-directed campaign or gala coverage designed to drive press and sales.',
        features: [
          '8-hour production + pre-shoot planning',
          'Editorial lighting & creative direction',
          '100+ master campaign / event images',
          'Next-morning press preview selection',
        ],
      },
    },
  },
};

const PROJECTS = [
  {
    kicker: 'Case Study I',
    title: 'Atelier Sorel',
    subtitle: 'Autumn Couture Campaign',
    location: 'Palazzo Brera, Milan',
    discipline: 'Brand Campaign',
    delivery: '5-Day Master Delivery',
    outcome: 'Press-Ready Launch Assets',
    src: 'assets/images/project-maison.webp',
    alt: 'Model in ivory pleated couture gown illuminated by golden sunlight inside a limestone gallery',
    story:
      'Atelier Sorel needed cohesive campaign visuals on a tight press schedule before their Milan and Paris showroom week. Shot over two golden mornings in an unassisted limestone gallery, we delivered 24 exhibition-grade frames and a digital lookbook in five days — giving their sales and PR teams immediate assets to drive seasonal buyer orders.',
    serviceKey: 'brands',
    tierKey: 'luxury',
    graded: false,
  },
  {
    kicker: 'Case Study II',
    title: 'Chidinma & Emeka',
    subtitle: 'Igba Nkwu Traditional Wedding',
    location: 'Family Residence & Event Centre',
    discipline: 'Traditional Wedding',
    delivery: '48h Previews · 3-Week Album',
    outcome: '450+ True-Color Photos',
    src: 'assets/images/portfolio-trad-01.webp',
    alt: 'Traditional Igbo wedding couple wearing coral beads and embroidered red cap',
    story:
      'With a packed schedule spanning bead-dressing, traditional blessings, cultural dancers, and 300 reception guests, Chidinma and Emeka needed zero missed moments. Our two-photographer team mapped out every family group ahead of time, calibrated lighting specifically for deep reds, golds, and rich skin tones, and delivered 450 vibrant images plus a linen heirloom album.',
    serviceKey: 'weddings',
    tierKey: 'signature',
    graded: false,
  },
  {
    kicker: 'Case Study III',
    title: 'Zainab & Tunde',
    subtitle: 'Pre-Wedding & Save-the-Date Series',
    location: 'Velora Studio · Bronze Set',
    discipline: 'Pre-Wedding',
    delivery: '5-Day Gallery',
    outcome: 'Invites, Flyers & Prints',
    src: 'assets/images/portfolio-prewedding-01.webp',
    alt: 'Nigerian couple smiling warmly in black attire against a warm bronze backdrop',
    story:
      'Booked online in under two minutes using our Essential Pre-Wedding package. Zainab and Tunde coordinated sleek black lace with warm bronze seamless lighting, then switched into classic cream attire. Every file was exported in both print and social dimensions so their save-the-dates, wedding website, and welcome canvas launched effortlessly.',
    serviceKey: 'weddings',
    tierKey: 'essential',
    graded: false,
  },
];

const fmtMoney = (n) => `$${Number(n).toLocaleString('en-US')}`;

/* ---------- 1. Header Scroll State ---------- */
const initHeader = () => {
  const header = document.getElementById('site-header');
  if (!header) return;
  const update = () => header.classList.toggle('is-scrolled', window.scrollY > 48);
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

/* ---------- 3. Mobile Drawer ---------- */
const initMobileMenu = () => {
  const toggle = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-menu-dialog');
  if (!toggle || !drawer) return;
  toggle.addEventListener('click', () => drawer.showModal());
  drawer.querySelectorAll('[data-close-drawer]').forEach((link) => {
    link.addEventListener('click', () => drawer.close());
  });
};

/* ---------- 4. Scroll Reveal Fallback ---------- */
const initScrollReveals = () => {
  const hasNative = CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
  const allowsMotion = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
  if (hasNative || !allowsMotion) return;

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
    { threshold: 0.1, rootMargin: '0px 0px -32px 0px' }
  );
  targets.forEach((el) => {
    el.classList.add('js-reveal');
    observer.observe(el);
  });
};

/* ---------- 5. Booking State & Live Quote Estimator ---------- */
const createBookingController = () => {
  const serviceSelect = document.getElementById('service-type');
  const tierSelect = document.getElementById('package-tier');
  const addonInputs = document.querySelectorAll('input[name="addons"]');

  const elService = document.getElementById('quote-service-display');
  const elPkg = document.getElementById('quote-pkg-display');
  const elMeta = document.getElementById('quote-meta-display');
  const elBase = document.getElementById('quote-base-price');
  const elAddonCount = document.getElementById('quote-addons-count');
  const elAddonPrice = document.getElementById('quote-addons-price');
  const elTotal = document.getElementById('quote-total-price');
  const elDeposit = document.getElementById('quote-deposit-price');
  const elBalance = document.getElementById('quote-balance-price');

  const getState = () => {
    const sKey = serviceSelect?.value || 'weddings';
    const tKey = tierSelect?.value || 'signature';
    const cat = PACKAGE_CATALOG[sKey] || PACKAGE_CATALOG.weddings;
    const tier = cat.tiers[tKey] || cat.tiers.signature;

    const addons = [];
    let addonsTotal = 0;
    addonInputs.forEach((input) => {
      if (input.checked) {
        const price = Number(input.dataset.price || 0);
        addons.push({ label: input.dataset.label, price });
        addonsTotal += price;
      }
    });

    const total = tier.price + addonsTotal;
    const deposit = Math.round(total * 0.3);
    const balance = total - deposit;
    return { sKey, tKey, cat, tier, addons, addonsTotal, total, deposit, balance };
  };

  const renderQuote = () => {
    const st = getState();
    if (elService) elService.textContent = st.cat.label;
    if (elPkg) elPkg.textContent = `${st.tier.name} Package`;
    if (elMeta) elMeta.textContent = st.tier.meta;
    if (elBase) elBase.textContent = fmtMoney(st.tier.price);
    if (elAddonCount) elAddonCount.textContent = String(st.addons.length);
    if (elAddonPrice) elAddonPrice.textContent = fmtMoney(st.addonsTotal);
    if (elTotal) elTotal.textContent = fmtMoney(st.total);
    if (elDeposit) elDeposit.textContent = fmtMoney(st.deposit);
    if (elBalance) elBalance.textContent = fmtMoney(st.balance);
  };

  const selectPackage = (serviceKey, tierKey = 'signature') => {
    if (serviceSelect && PACKAGE_CATALOG[serviceKey]) {
      serviceSelect.value = serviceKey;
    }
    if (tierSelect && ['essential', 'signature', 'luxury'].includes(tierKey)) {
      tierSelect.value = tierKey;
    }
    renderQuote();

    // If user previously submitted a booking, reveal the form again cleanly
    const form = document.getElementById('booking-form');
    const confirmBox = document.getElementById('booking-confirmation');
    if (form && confirmBox && form.hidden) {
      confirmBox.hidden = true;
      form.hidden = false;
    }
  };

  serviceSelect?.addEventListener('change', renderQuote);
  tierSelect?.addEventListener('change', renderQuote);
  addonInputs.forEach((input) => input.addEventListener('change', renderQuote));

  document.querySelectorAll('[data-quick-select]').forEach((link) => {
    link.addEventListener('click', () => selectPackage(link.dataset.quickSelect, 'signature'));
  });

  renderQuote();
  return { getState, renderQuote, selectPackage };
};

/* ---------- 6. Dynamic 3-Tier Pricing Grid ---------- */
const initPackages = (bookingCtrl) => {
  const grid = document.getElementById('pricing-grid');
  const tabs = document.querySelectorAll('[data-pkg-tab]');
  if (!grid || !tabs.length) return;

  const renderCategory = (catKey) => {
    const cat = PACKAGE_CATALOG[catKey];
    if (!cat) return;

    const tierKeys = ['essential', 'signature', 'luxury'];
    grid.innerHTML = tierKeys
      .map((tKey) => {
        const tier = cat.tiers[tKey];
        const deposit = Math.round(tier.price * 0.3);
        const cls = tier.featured ? 'pricing-card pricing-card--featured' : 'pricing-card';
        const btnCls = tier.featured ? 'btn btn--champagne pricing-card__btn' : 'btn btn--outline pricing-card__btn';
        const badge = tier.badge ? `<span class="pricing-card__badge">${tier.badge}</span>` : '';
        const items = tier.features.map((f) => `<li>${f}</li>`).join('');

        return `
          <article class="${cls}">
            <div>
              ${badge}
              <p class="pricing-card__tier">${tier.name}</p>
              <p class="pricing-card__price">${fmtMoney(tier.price)}</p>
              <p class="pricing-card__deposit">Reserve today with ${fmtMoney(deposit)} (30% deposit)</p>
              <p class="pricing-card__desc">${tier.desc}</p>
              <ul class="pricing-card__list">${items}</ul>
            </div>
            <a href="#booking" class="${btnCls}" data-choose-pkg="${catKey}" data-choose-tier="${tKey}">
              Select ${tier.name} &rarr;
            </a>
          </article>
        `;
      })
      .join('');

    grid.querySelectorAll('[data-choose-pkg]').forEach((btn) => {
      btn.addEventListener('click', () => {
        bookingCtrl.selectPackage(btn.dataset.choosePkg, btn.dataset.chooseTier);
      });
    });
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderCategory(tab.dataset.pkgTab);
    });
  });

  renderCategory('weddings');
};

/* ---------- 7. Portfolio Filtering ---------- */
const initPortfolioFilter = () => {
  const tabs = document.querySelectorAll('.portfolio .filter-tab');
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

/* ---------- 8. Lightbox Dialog (with Direct "Book This Style") ---------- */
const initLightbox = (bookingCtrl) => {
  const dialog = document.getElementById('lightbox-dialog');
  const img = document.getElementById('lightbox-img');
  const title = document.getElementById('lightbox-title');
  const meta = document.getElementById('lightbox-meta');
  const spec = document.getElementById('lightbox-spec');
  const counter = document.getElementById('lightbox-counter');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  const bookBtn = document.getElementById('lightbox-book-btn');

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

  bookBtn?.addEventListener('click', () => {
    const item = PORTFOLIO_PLATES[currentIndex];
    bookingCtrl.selectPackage(item.category, 'signature');
    dialog.close();
  });

  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') render(currentIndex - 1);
    if (e.key === 'ArrowRight') render(currentIndex + 1);
  });
};

/* ---------- 9. Case Study Dialog ---------- */
const initProjects = (bookingCtrl) => {
  const dialog = document.getElementById('project-dialog');
  const kicker = document.getElementById('project-modal-kicker');
  const img = document.getElementById('project-modal-img');
  const title = document.getElementById('project-modal-title');
  const subtitle = document.getElementById('project-modal-subtitle');
  const loc = document.getElementById('project-modal-location');
  const discipline = document.getElementById('project-modal-discipline');
  const delivery = document.getElementById('project-modal-delivery');
  const outcome = document.getElementById('project-modal-outcome');
  const story = document.getElementById('project-modal-story');
  const cta = document.getElementById('project-modal-cta');

  if (!dialog) return;
  let active = PROJECTS[0];

  document.querySelectorAll('[data-open-project]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = PROJECTS[Number(btn.dataset.openProject)];
      if (!p) return;
      active = p;
      kicker.textContent = p.kicker;
      img.src = p.src;
      img.alt = p.alt;
      img.classList.toggle('img-editorial-grade', p.graded);
      title.textContent = p.title;
      subtitle.textContent = p.subtitle;
      loc.textContent = p.location;
      discipline.textContent = p.discipline;
      delivery.textContent = p.delivery;
      outcome.textContent = p.outcome;
      story.textContent = p.story;
      dialog.showModal();
    });
  });

  cta?.addEventListener('click', () => {
    bookingCtrl.selectPackage(active.serviceKey, active.tierKey);
    dialog.close();
  });
};

/* ---------- 10. Testimonials Carousel ---------- */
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

  prevBtn?.addEventListener('click', () => { show(index - 1); startAuto(); });
  nextBtn?.addEventListener('click', () => { show(index + 1); startAuto(); });
  dots.forEach((dot) => dot.addEventListener('click', () => { show(Number(dot.dataset.dot)); startAuto(); }));

  stage.addEventListener('mouseenter', stopAuto);
  stage.addEventListener('mouseleave', startAuto);
  stage.addEventListener('focusin', stopAuto);
  stage.addEventListener('focusout', startAuto);

  startAuto();
};

/* ---------- 11. Accessible Forms & Booking Confirmation Handoff ---------- */
const initAccessibleForms = (bookingCtrl) => {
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
    copy.querySelectorAll('[role="img"][aria-label]').forEach((n) => n.replaceWith(`${n.getAttribute('aria-label')}: `));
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
    if (!el?.matches?.('input:not([type="checkbox"]), select, textarea')) return;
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

  document.querySelectorAll('input:not([type="checkbox"]), select, textarea').forEach((el) => syncAria(el));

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

  document.addEventListener('blur', (e) => {
    const t = e.target;
    if (!supportsUserInvalid && t.checkValidity) {
      const s = dirtyFallback.get(t) || { hasInteracted: false, hasBlurred: false };
      s.hasBlurred = true;
      dirtyFallback.set(t, s);
      if (s.hasInteracted) t.classList.toggle('user-invalid-fallback', !t.validity.valid);
    }
    syncAria(t, true);
  }, true);

  document.addEventListener('input', (e) => {
    const t = e.target;
    if (!supportsUserInvalid && t.checkValidity) {
      const s = dirtyFallback.get(t) || { hasInteracted: false, hasBlurred: false };
      s.hasInteracted = true;
      dirtyFallback.set(t, s);
      if (s.hasBlurred) t.classList.toggle('user-invalid-fallback', !t.validity.valid);
    }
    if (t.hasAttribute?.('aria-invalid')) syncAria(t);
  });

  document.addEventListener('change', (e) => {
    const t = e.target;
    if (!supportsUserInvalid && t.checkValidity) {
      const s = dirtyFallback.get(t) || { hasInteracted: false, hasBlurred: false };
      s.hasInteracted = true;
      dirtyFallback.set(t, s);
      if (s.hasBlurred) t.classList.toggle('user-invalid-fallback', !t.validity.valid);
    }
    syncAria(t, true);
  }, true);

  // Booking submission -> Reference ID + Itemized Summary + WhatsApp Handoff
  const bookingForm = document.getElementById('booking-form');
  const confirmation = document.getElementById('booking-confirmation');
  const confirmName = document.getElementById('confirm-name');
  const confirmRef = document.getElementById('confirm-ref');
  const confirmSummary = document.getElementById('confirm-summary');
  const waBtn = document.getElementById('whatsapp-handoff');
  const copyBtn = document.getElementById('copy-summary-btn');
  const copyFeedback = document.getElementById('copy-feedback');
  const resetBtn = document.getElementById('reset-booking-btn');

  let plainSummaryText = '';

  bookingForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!bookingForm.checkValidity()) {
      bookingForm.querySelector(':invalid')?.focus();
      return;
    }

    const st = bookingCtrl.getState();
    const fullName = bookingForm.fullName.value.trim();
    const firstName = fullName.split(' ')[0] || 'Guest';
    const dateVal = bookingForm.eventDate.value;
    const locVal = bookingForm.location.value.trim() || 'To be confirmed';
    const addonsText = st.addons.length ? st.addons.map((a) => a.label).join(', ') : 'None';
    const refCode = `#VLR-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;

    if (confirmName) confirmName.textContent = firstName;
    if (confirmRef) confirmRef.textContent = refCode;

    if (confirmSummary) {
      confirmSummary.innerHTML = `
        <div><dt>Reference</dt><dd>${refCode}</dd></div>
        <div><dt>Shoot Type</dt><dd>${st.cat.label}</dd></div>
        <div><dt>Package</dt><dd>${st.tier.name} (${fmtMoney(st.tier.price)})</dd></div>
        <div><dt>Add-Ons</dt><dd>${addonsText}</dd></div>
        <div><dt>Preferred Date</dt><dd>${dateVal}</dd></div>
        <div><dt>Location</dt><dd>${locVal}</dd></div>
        <div><dt>Estimated Total</dt><dd>${fmtMoney(st.total)} (${fmtMoney(st.deposit)} deposit)</dd></div>
      `;
    }

    plainSummaryText = [
      `Hello Velora Studios! I'd like to check availability for my booking:`,
      `Ref: ${refCode}`,
      `Name: ${fullName}`,
      `Category: ${st.cat.label}`,
      `Package: ${st.tier.name} (${fmtMoney(st.tier.price)})`,
      `Add-Ons: ${addonsText}`,
      `Preferred Date: ${dateVal}`,
      `Location: ${locVal}`,
      `Estimate: ${fmtMoney(st.total)} (30% deposit: ${fmtMoney(st.deposit)})`,
      `Notes: ${bookingForm.message.value.trim()}`,
    ].join('\n');

    if (waBtn) {
      waBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(plainSummaryText)}`;
    }

    bookingForm.hidden = true;
    if (confirmation) confirmation.hidden = false;
    confirmation?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  copyBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(plainSummaryText);
      if (copyFeedback) {
        copyFeedback.hidden = false;
        copyFeedback.textContent = 'Summary copied to clipboard.';
      }
    } catch {
      if (copyFeedback) {
        copyFeedback.hidden = false;
        copyFeedback.textContent = 'Select and copy the summary above.';
      }
    }
  });

  resetBtn?.addEventListener('click', () => {
    bookingForm?.reset();
    bookingForm?.querySelectorAll('input:not([type="checkbox"]), select, textarea').forEach((el) => {
      el.classList.remove('user-invalid-fallback');
      dirtyFallback.delete(el);
      syncAria(el);
    });
    bookingCtrl.renderQuote();
    if (copyFeedback) copyFeedback.hidden = true;
    if (confirmation) confirmation.hidden = true;
    if (bookingForm) bookingForm.hidden = false;
    bookingForm?.fullName?.focus();
  });

  // Newsletter Signup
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
    setTimeout(() => newsForm.querySelectorAll('input').forEach((el) => syncAria(el)));
  });
};

/* ---------- Initialize All ---------- */
document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initDialogSupport();
  initMobileMenu();
  initScrollReveals();
  const bookingCtrl = createBookingController();
  initPackages(bookingCtrl);
  initPortfolioFilter();
  initLightbox(bookingCtrl);
  initProjects(bookingCtrl);
  initTestimonials();
  initAccessibleForms(bookingCtrl);
});
