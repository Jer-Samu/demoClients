document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page || 'home';
  const root = document.documentElement;

  // 0A. Attiva il Preset Visivo (A1, A2, A3, A4, A5, A6)
  if (SITE_DATA.preset) {
    document.body.dataset.preset = SITE_DATA.preset;
  }

  // 0B. Applica eventuali override colori personalizzati dal config
  if (SITE_DATA.theme) {
    Object.entries(SITE_DATA.theme).forEach(([key, val]) => {
      root.style.setProperty(`--${key}`, val);
    });
  }

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el && value !== undefined) el.textContent = value;
  };

  const pageTitles = {
    home: `${SITE_DATA.plainName} — ${SITE_DATA.tagline}`,
    servizi: `${SITE_DATA.nav.servizi} — ${SITE_DATA.plainName}`,
    galleria: `${SITE_DATA.nav.galleria} — ${SITE_DATA.plainName}`,
    contatti: `${SITE_DATA.nav.contatti} — ${SITE_DATA.plainName}`
  };
  document.title = pageTitles[page] || SITE_DATA.plainName;

  // 1. Header & Footer Universali
  const headerMount = document.getElementById('site-header');
  if (headerMount) {
    headerMount.innerHTML = `
      <header class="navbar">
        <div class="container nav-inner">
          <a href="index.html" class="brand">${SITE_DATA.brandHTML}</a>
          <nav class="nav-links" id="nav-links">
            <a href="index.html" class="${page === 'home' ? 'active' : ''}">${SITE_DATA.nav.home}</a>
            <a href="servizi.html" class="${page === 'servizi' ? 'active' : ''}">${SITE_DATA.nav.servizi}</a>
            <a href="galleria.html" class="${page === 'galleria' ? 'active' : ''}">${SITE_DATA.nav.galleria}</a>
            <a href="contatti.html" class="${page === 'contatti' ? 'active' : ''}">${SITE_DATA.nav.contatti}</a>
          </nav>
          <div class="nav-right">
            <a href="contatti.html" class="btn btn-primary btn-sm">${SITE_DATA.nav.ctaButton}</a>
            <button class="burger" id="burger-btn" aria-label="Menu">☰</button>
          </div>
        </div>
      </header>
    `;
    document.getElementById('burger-btn').addEventListener('click', () => {
      document.getElementById('nav-links').classList.toggle('open');
    });
  }

  const footerMount = document.getElementById('site-footer');
  if (footerMount) {
    footerMount.innerHTML = `
      <footer class="footer">
        <div class="container footer-inner">
          <span>© ${new Date().getFullYear()} ${SITE_DATA.plainName} — ${SITE_DATA.address}</span>
          <div class="footer-links">
            <a href="index.html">${SITE_DATA.nav.home}</a>
            <a href="servizi.html">${SITE_DATA.nav.servizi}</a>
            <a href="galleria.html">${SITE_DATA.nav.galleria}</a>
            <a href="contatti.html">${SITE_DATA.nav.contatti}</a>
          </div>
        </div>
      </footer>
    `;
  }

  // 2. Stato Aperto / Chiuso in tempo reale
  const statusPill = document.getElementById('live-status');
  if (statusPill) {
    const now = new Date();
    const isOpen = SITE_DATA.openDays.includes(now.getDay()) &&
                   now.getHours() >= SITE_DATA.openHour &&
                   now.getHours() < SITE_DATA.closeHour;
    const statusText = document.getElementById('status-text');
    if (isOpen) {
      statusText.textContent = SITE_DATA.statusOpenText || 'Aperto ora • Disponibili';
    } else {
      statusPill.classList.add('closed');
      statusText.textContent = SITE_DATA.statusClosedText || 'Attualmente chiuso • Richiedi online 24/7';
    }
  }

  // 3. Popolamento Testi Home Page
  if (page === 'home' && SITE_DATA.home) {
    const H = SITE_DATA.home;
    setText('hero-title', H.heroTitle);
    setText('hero-sub', H.heroSub);
    setText('hero-cta-primary', H.heroCtaPrimary);
    setText('hero-cta-secondary', H.heroCtaSecondary);

    const heroImg = document.getElementById('hero-image');
    if (heroImg) {
      heroImg.src = H.heroImage;
      heroImg.alt = SITE_DATA.plainName;
    }
    setText('fc-label', H.floatingCard.label);
    setText('fc-title', H.floatingCard.title);
    setText('fc-cta', H.floatingCard.cta);

    const statsMount = document.getElementById('hero-stats');
    if (statsMount && H.stats) {
      statsMount.innerHTML = H.stats.map(st => `
        <div class="stat-item">
          <strong ${st.counter ? `data-counter="${st.counter}"` : ''}>${st.value}</strong>
          <span>${st.label}</span>
        </div>
      `).join('');
    }

    setText('sec-services-eyebrow', H.servicesSection.eyebrow);
    setText('sec-services-title', H.servicesSection.title);
    setText('sec-services-sub', H.servicesSection.sub);
    setText('sec-services-cta', H.servicesSection.cta);

    setText('sec-team-eyebrow', H.teamSection.eyebrow);
    setText('sec-team-title', H.teamSection.title);
    setText('sec-team-sub', H.teamSection.sub);

    setText('sec-reviews-eyebrow', H.reviewsSection.eyebrow);
    setText('sec-reviews-title', H.reviewsSection.title);
  }

  document.querySelectorAll('[data-counter]').forEach(el => {
    const target = Number(SITE_DATA[el.dataset.counter] || 0);
    if (!target) return;
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 45));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        el.textContent = target + '+';
        clearInterval(timer);
      } else {
        el.textContent = current;
      }
    }, 24);
  });

  // 4. Render Servizi
  const servicesContainer = document.getElementById('services-list');
  if (servicesContainer) {
    if (page === 'servizi' && SITE_DATA.servicesPage) {
      setText('sub-services-eyebrow', SITE_DATA.servicesPage.eyebrow);
      setText('sub-services-title', SITE_DATA.servicesPage.title);
      setText('sub-services-sub', SITE_DATA.servicesPage.sub);
      setText('sub-faq-eyebrow', SITE_DATA.servicesPage.faqEyebrow);
      setText('sub-faq-title', SITE_DATA.servicesPage.faqTitle);
    }

    const tabsMount = document.getElementById('services-filter-tabs');
    if (tabsMount && SITE_DATA.serviceCategories) {
      tabsMount.innerHTML = SITE_DATA.serviceCategories.map((cat, i) => `
        <button class="tab ${i === 0 ? 'active' : ''}" data-filter="${cat.id}">${cat.label}</button>
      `).join('');
    }

    const onlyFeatured = servicesContainer.dataset.featured === 'true';
    function renderServices(filter = 'all') {
      let list = onlyFeatured ? SITE_DATA.services.filter(s => s.featured) : SITE_DATA.services;
      if (!onlyFeatured && filter !== 'all') {
        list = list.filter(s => s.category === filter);
      }
      servicesContainer.innerHTML = list.map(s => `
        <article class="service-card">
          <div>
            <div class="service-top">
              <h3>${s.name}</h3>
              <span class="price">${s.price}</span>
            </div>
            <p class="service-desc">${s.desc}</p>
          </div>
          <div class="service-meta">
            <span>${SITE_DATA.durationLabel || 'Tempi'}: ${s.duration}</span>
            <a href="contatti.html?service=${encodeURIComponent(s.id)}" class="btn btn-ghost btn-sm">${SITE_DATA.serviceSelectCta || 'Prenota →'}</a>
          </div>
        </article>
      `).join('');
    }
    renderServices();

    document.querySelectorAll('.tab[data-filter]').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.tab[data-filter]').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        renderServices(tab.dataset.filter);
      });
    });
  }

  // 5. Render Team / Reparti
  const teamContainer = document.getElementById('team-list');
  if (teamContainer) {
    teamContainer.innerHTML = SITE_DATA.team.map(m => `
      <article class="team-card">
        <img src="${m.img}" alt="${m.name}" loading="lazy" />
        <div class="team-body">
          <span class="team-role">${m.role}</span>
          <h3>${m.name}</h3>
          <p>${m.bio}</p>
        </div>
      </article>
    `).join('');
  }

  // 6. Render Recensioni
  const reviewsContainer = document.getElementById('reviews-list');
  if (reviewsContainer) {
    reviewsContainer.innerHTML = SITE_DATA.reviews.map(r => `
      <article class="review-card">
        <div class="stars">★★★★★</div>
        <p>"${r.text}"</p>
        <strong>${r.author}</strong> <span style="color:var(--muted);font-size:0.84rem;">— ${r.role}</span>
      </article>
    `).join('');
  }

  // 7. Render FAQ Accordion
  const faqContainer = document.getElementById('faq-list');
  if (faqContainer) {
    faqContainer.innerHTML = SITE_DATA.faqs.map(f => `
      <div class="faq-item">
        <button class="faq-q" type="button"><span>${f.q}</span><span class="faq-icon">+</span></button>
        <div class="faq-a">${f.a}</div>
      </div>
    `).join('');
    faqContainer.querySelectorAll('.faq-q').forEach(btn => {
      btn.addEventListener('click', () => btn.parentElement.classList.toggle('open'));
    });
  }

  // 8. Render Galleria + Lightbox
  const galleryContainer = document.getElementById('gallery-list');
  if (galleryContainer) {
    if (SITE_DATA.galleryPage) {
      setText('sub-gallery-eyebrow', SITE_DATA.galleryPage.eyebrow);
      setText('sub-gallery-title', SITE_DATA.galleryPage.title);
      setText('sub-gallery-sub', SITE_DATA.galleryPage.sub);
    }

    const gTabsMount = document.getElementById('gallery-filter-tabs');
    if (gTabsMount && SITE_DATA.galleryCategories) {
      gTabsMount.innerHTML = SITE_DATA.galleryCategories.map((cat, i) => `
        <button class="tab ${i === 0 ? 'active' : ''}" data-gcat="${cat.id}">${cat.label}</button>
      `).join('');
    }

    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');

    function renderGallery(cat = 'all') {
      const items = cat === 'all' ? SITE_DATA.gallery : SITE_DATA.gallery.filter(g => g.cat === cat);
      galleryContainer.innerHTML = items.map(g => `
        <figure class="gallery-item" data-full="${g.img}">
          <img src="${g.img}" alt="${g.title}" loading="lazy" />
          <figcaption class="gallery-caption">${g.title}</figcaption>
        </figure>
      `).join('');

      galleryContainer.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', () => {
          lightboxImg.src = item.dataset.full;
          lightbox.classList.add('open');
        });
      });
    }
    renderGallery();

    document.querySelectorAll('.tab[data-gcat]').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.tab[data-gcat]').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        renderGallery(tab.dataset.gcat);
      });
    });

    if (lightbox) {
      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox || e.target.id === 'lightbox-close') lightbox.classList.remove('open');
      });
    }
  }

  // 9. Pagina Contatti & Prenotazione WhatsApp
  const bookingForm = document.getElementById('booking-form');
  if (bookingForm) {
    const B = SITE_DATA.booking || {};
    setText('sub-booking-eyebrow', B.eyebrow);
    setText('sub-booking-title', B.title);
    setText('sub-booking-sub', B.sub);
    setText('operator-label', B.operatorLabel);
    setText('service-label', B.serviceLabel);
    setText('notes-label', B.notesLabel);
    setText('booking-submit-btn', B.submitText || 'Invia Richiesta su WhatsApp →');

    const notesEl = document.getElementById('client-notes');
    if (notesEl && B.notesPlaceholder) notesEl.placeholder = B.notesPlaceholder;

    const serviceSelect = document.getElementById('service-select');
    const operatorSelect = document.getElementById('operator-select');
    const timeSelect = document.getElementById('booking-time');

    serviceSelect.innerHTML = SITE_DATA.services.map(s =>
      `<option value="${s.id}">${s.name} — ${s.price} (${s.duration})</option>`
    ).join('');

    if (B.operatorOptions && B.operatorOptions.length) {
      operatorSelect.innerHTML = B.operatorOptions.map(opt => `<option value="${opt}">${opt}</option>`).join('');
    } else {
      operatorSelect.innerHTML = `<option value="Primo disponibile">Primo disponibile</option>` +
        SITE_DATA.team.map(t => `<option value="${t.name}">${t.name}</option>`).join('');
    }

    const slots = B.timeSlots || ['Mattina (08:30 - 12:30)', 'Pomeriggio (14:30 - 18:30)'];
    timeSelect.innerHTML = slots.map(sl => `<option value="${sl}">${sl}</option>`).join('');

    const params = new URLSearchParams(window.location.search);
    if (params.get('service')) serviceSelect.value = params.get('service');
    document.getElementById('booking-day').valueAsDate = new Date();

    document.getElementById('shop-address').textContent = SITE_DATA.address;
    document.getElementById('shop-phone').textContent = SITE_DATA.phoneDisplay;
    document.getElementById('map-embed').src = SITE_DATA.mapEmbedUrl;
    document.getElementById('hours-list').innerHTML = SITE_DATA.hoursSchedule.map(h =>
      `<div class="hour-row"><span>${h.day}</span><strong>${h.time}</strong></div>`
    ).join('');

    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('client-name').value.trim();
      const chosenService = serviceSelect.options[serviceSelect.selectedIndex].text;
      const operator = operatorSelect.value;
      const day = document.getElementById('booking-day').value;
      const slot = timeSelect.value;
      const notes = document.getElementById('client-notes').value.trim();

      const opFieldLabel = B.operatorWhatsappLabel || 'Dettaglio';
      let msg = `Ciao *${SITE_DATA.plainName}*! Sono ${name}, vorrei richiedere un appuntamento:\n• *Servizio:* ${chosenService}\n• *${opFieldLabel}:* ${operator}\n• *Giorno:* ${day}\n• *Fascia oraria:* ${slot}`;
      if (notes) msg += `\n• *Dettagli:* ${notes}`;
      window.open(`https://wa.me/${SITE_DATA.whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    });
  }

  // 10. Scroll Reveal
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        entry.target.style.transitionDelay = `${Math.min(idx * 70, 280)}ms`;
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
});