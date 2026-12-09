(function () {
  const CFG = STORE_CONFIG;
  const L = CFG.labels || {};
  const CART_KEY = "storefront_cart_" + CFG.business.name.toLowerCase().replace(/\s+/g, "_");

  if (CFG.preset) {
    document.body.dataset.preset = CFG.preset;
  }

  const root = document.documentElement;
  if (CFG.theme) {
    if (CFG.theme.primary) root.style.setProperty("--primary", CFG.theme.primary);
    if (CFG.theme.primaryDark) root.style.setProperty("--primary-dark", CFG.theme.primaryDark);
    if (CFG.theme.accent) root.style.setProperty("--accent", CFG.theme.accent);
    if (CFG.theme.bgMain) root.style.setProperty("--bg-main", CFG.theme.bgMain);
    if (CFG.theme.bgCard) root.style.setProperty("--bg-card", CFG.theme.bgCard);
    if (CFG.theme.textMain) root.style.setProperty("--text-main", CFG.theme.textMain);
    if (CFG.theme.textMuted) root.style.setProperty("--text-muted", CFG.theme.textMuted);
  }

  const fmt = (val) => `${CFG.business.currency}${Number(val).toFixed(2).replace(".", ",")}`;
  const fmtPriceObj = (prod, variantDelta = 0) => {
    const total = Number(prod.price || 0) + Number(variantDelta || 0);
    if (total <= 0) return prod.priceLabel || L.quotePriceLabel || "Info in sede";
    return fmt(total);
  };

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el && val !== undefined) el.textContent = val;
  };

  let cart = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
  let fulfillmentMode = "pickup";

  function saveCart() {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartUI();
  }

  function showToast(msg) {
    let t = document.getElementById("globalToast");
    if (!t) {
      t = document.createElement("div");
      t.id = "globalToast";
      t.className = "toast";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove("show"), 2400);
  }

  function injectSharedChrome() {
    const annMount = document.getElementById("announcementMount");
    if (annMount && CFG.announcements && CFG.announcements.length) {
      let annIdx = 0;
      annMount.innerHTML = `
        <div class="announcement-bar">
          <button class="ann-btn" id="annPrev" aria-label="Precedente">‹</button>
          <a id="annLink" href="${CFG.announcements[0].link}">${CFG.announcements[0].text}</a>
          <button class="ann-btn" id="annNext" aria-label="Successivo">›</button>
        </div>
      `;
      const updateAnn = () => {
        const item = CFG.announcements[annIdx];
        const link = document.getElementById("annLink");
        link.textContent = item.text;
        link.href = item.link;
      };
      document.getElementById("annPrev").onclick = () => {
        annIdx = (annIdx - 1 + CFG.announcements.length) % CFG.announcements.length;
        updateAnn();
      };
      document.getElementById("annNext").onclick = () => {
        annIdx = (annIdx + 1) % CFG.announcements.length;
        updateAnn();
      };
      setInterval(() => {
        annIdx = (annIdx + 1) % CFG.announcements.length;
        updateAnn();
      }, 5000);
    }

    const headerMount = document.getElementById("headerMount");
    if (headerMount) {
      const megaCols = CFG.categories.map(cat => `
        <div class="mega-col">
          <h4><a href="catalogo.html?cat=${cat.id}">${cat.name}</a></h4>
          <p>${cat.description}</p>
          <ul class="mega-sublist">
            ${cat.subcategories.map(sub => `<li><a href="catalogo.html?cat=${cat.id}&sub=${encodeURIComponent(sub)}">→ ${sub}</a></li>`).join("")}
          </ul>
        </div>
      `).join("");

      headerMount.innerHTML = `
        <header class="site-header">
          <div class="header-main">
            <a href="index.html" class="brand">
              <span class="brand-title">${CFG.business.logoText}</span>
              <span class="brand-sub">${CFG.business.logoSub}</span>
            </a>

            <div class="search-wrapper">
              <div class="search-input-box">
                <span>🔍</span>
                <input type="search" id="liveSearchInput" placeholder="${L.searchPlaceholder || 'Cerca nel catalogo...'}" autocomplete="off">
              </div>
              <div class="live-search-results" id="liveSearchResults"></div>
            </div>

            <div class="header-actions">
              <a href="tel:${CFG.business.phoneDisplay.replace(/\s+/g, '')}" class="icon-btn" title="Chiama ora">
                📞 <span>${CFG.business.phoneDisplay}</span>
              </a>
              <button class="icon-btn cart-trigger" id="openCartBtn">
                🛍️ <span>${L.cartButtonLabel || 'Lista'}</span>
                <span class="cart-badge" id="headerCartCount">0</span>
              </button>
            </div>
          </div>

          <nav class="main-nav">
            <ul class="nav-list">
              <li><a href="index.html" class="nav-link">${L.navHome || 'Home'}</a></li>
              <li class="has-mega">
                <a href="catalogo.html" class="nav-link">${L.navCatalog || 'Catalogo'} ▾</a>
                <div class="mega-menu">
                  <div class="mega-grid">${megaCols}</div>
                </div>
              </li>
              <li><a href="catalogo.html?tag=offerta" class="nav-link">${L.navOffers || 'In Evidenza'}</a></li>
              <li><a href="info.html" class="nav-link">${L.navInfo || 'Orari & Dove Siamo'}</a></li>
            </ul>
          </nav>
        </header>
      `;

      initLiveSearch();
    }

    const drawerMount = document.getElementById("drawerMount");
    if (drawerMount) {
      const hasDelivery = Boolean(CFG.business.enableDelivery);
      drawerMount.innerHTML = `
        <div class="drawer-backdrop" id="drawerBackdrop"></div>
        <aside class="cart-drawer" id="cartDrawer" aria-label="Riepilogo">
          <div class="drawer-header">
            <h3>${L.drawerTitle || 'La tua Lista'}</h3>
            <button class="close-drawer" id="closeCartBtn">✕</button>
          </div>
          <div class="drawer-body" id="cartItemsContainer"></div>
          <div class="drawer-footer">
            ${hasDelivery ? `
              <div class="delivery-toggle">
                <button type="button" class="delivery-option active" data-mode="pickup">🏃 ${L.pickupLabel || 'Ritiro in sede'} (${CFG.business.pickupTimeEstimate})</button>
                <button type="button" class="delivery-option" data-mode="delivery">🛵 ${L.deliveryLabel || 'Consegna'} (${CFG.business.deliveryTimeEstimate})</button>
              </div>
            ` : `
              <div style="background:#FFF;border:1px solid var(--border);border-radius:10px;padding:9px 12px;font-size:0.82rem;font-weight:600;margin-bottom:10px;">
                📍 ${L.pickupBannerText || 'Ritiro / Appuntamento in sede'} — ${CFG.business.pickupTimeEstimate}
              </div>
            `}
            <input type="text" id="orderCustomerName" class="drawer-input" placeholder="${L.customerNamePlaceholder || 'Il tuo Nome (es. Marco)'}">
            <input type="text" id="orderAddressField" class="drawer-input" placeholder="${L.addressPlaceholder || 'Indirizzo di consegna'}" style="display:none;">
            <input type="text" id="orderNotesField" class="drawer-input" placeholder="${L.notesPlaceholder || 'Note, taglia, modello o giorno preferito...'}">

            <div class="summary-row" id="subtotalRow"><span>Subtotale articoli</span><span id="cartSubtotal">€0,00</span></div>
            <div class="summary-row" id="deliveryFeeRow" style="display:none;">
              <span>Consegna (gratis da ${fmt(CFG.business.freeDeliveryThreshold || 0)})</span>
              <span id="cartDeliveryFee">€0,00</span>
            </div>
            <div class="summary-total" id="grandTotalRow"><span>Totale stimato</span><span id="cartGrandTotal">€0,00</span></div>

            <button type="button" class="btn-whatsapp" id="sendWhatsappOrderBtn">
              📲 ${L.whatsappBtnText || 'Invia Richiesta su WhatsApp'}
            </button>
          </div>
        </aside>
      `;

      document.getElementById("openCartBtn").onclick = openCart;
      document.getElementById("closeCartBtn").onclick = closeCart;
      document.getElementById("drawerBackdrop").onclick = closeCart;

      document.querySelectorAll(".delivery-option").forEach(btn => {
        btn.onclick = () => {
          document.querySelectorAll(".delivery-option").forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
          fulfillmentMode = btn.dataset.mode;
          document.getElementById("orderAddressField").style.display = fulfillmentMode === "delivery" ? "block" : "none";
          document.getElementById("deliveryFeeRow").style.display = fulfillmentMode === "delivery" ? "flex" : "none";
          updateCartUI();
        };
      });

      document.getElementById("sendWhatsappOrderBtn").onclick = sendWhatsAppOrder;
    }

    const footerMount = document.getElementById("footerMount");
    if (footerMount) {
      footerMount.innerHTML = `
        <footer class="site-footer">
          <div class="container">
            <div class="footer-grid">
              <div>
                <h4 style="font-family:var(--font-display);font-size:1.35rem;">${CFG.business.name}</h4>
                <p style="font-size:0.9rem;margin-bottom:12px;">${CFG.business.tagline}</p>
                <p style="font-size:0.86rem;">📍 ${CFG.business.address}</p>
                <p style="font-size:0.86rem;">📞 ${CFG.business.phoneDisplay}</p>
              </div>
              <div>
                <h4>Categorie</h4>
                <ul class="footer-links">
                  ${CFG.categories.map(c => `<li><a href="catalogo.html?cat=${c.id}">${c.name}</a></li>`).join("")}
                </ul>
              </div>
              <div>
                <h4>Informazioni</h4>
                <ul class="footer-links">
                  <li><a href="info.html">Orari di apertura</a></li>
                  <li><a href="info.html#consegne">${L.footerServiceLink || 'Modalità di acquisto & assistenza'}</a></li>
                  <li><a href="catalogo.html">Sfoglia tutto il catalogo</a></li>
                </ul>
              </div>
            </div>
            <div class="footer-bottom">
              <span>© ${new Date().getFullYear()} ${CFG.business.name} — Tutti i diritti riservati.</span>
              <span>${L.footerNote || 'Contatto diretto senza intermediari.'}</span>
            </div>
          </div>
        </footer>
      `;
    }
  }

  function initLiveSearch() {
    const input = document.getElementById("liveSearchInput");
    const box = document.getElementById("liveSearchResults");
    if (!input || !box) return;

    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      if (!q) {
        box.classList.remove("open");
        return;
      }

      const matchedCats = CFG.categories.filter(c =>
        c.name.toLowerCase().includes(q) || c.subcategories.some(s => s.toLowerCase().includes(q))
      );

      const matchedProds = CFG.products.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q)
      );

      if (!matchedCats.length && !matchedProds.length) {
        box.innerHTML = `<div style="padding:16px;text-align:center;color:var(--text-muted);font-size:0.88rem;">Nessun risultato trovato per "<strong>${input.value}</strong>"</div>`;
        box.classList.add("open");
        return;
      }

      let html = "";
      if (matchedCats.length) {
        html += `<div class="search-group-title">Categorie</div>`;
        html += matchedCats.map(c => `
          <a href="catalogo.html?cat=${c.id}" class="search-item">
            <div class="search-item-info">
              <div class="search-item-title">📂 ${c.name}</div>
              <div class="search-item-meta">${c.subcategories.join(" · ")}</div>
            </div>
          </a>
        `).join("");
      }

      if (matchedProds.length) {
        html += `<div class="search-group-title">Articoli (${matchedProds.length})</div>`;
        html += matchedProds.slice(0, 6).map(p => `
          <a href="prodotto.html?id=${p.id}" class="search-item">
            <img src="${p.images[0]}" alt="${p.name}">
            <div class="search-item-info">
              <div class="search-item-title">${p.name}</div>
              <div class="search-item-meta">${p.subcategory}</div>
            </div>
            <div class="search-item-price">${fmtPriceObj(p)}</div>
          </a>
        `).join("");
      }

      box.innerHTML = html;
      box.classList.add("open");
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-wrapper")) box.classList.remove("open");
    });
  }

  window.addToCart = function (productId, variantIndex = 0, qty = 1) {
    const prod = CFG.products.find(p => p.id === productId);
    if (!prod) return;

    const variant = prod.variants && prod.variants[variantIndex]
      ? prod.variants[variantIndex]
      : { name: "Standard", priceDelta: 0 };

    const unitPrice = Number(prod.price || 0) + Number(variant.priceDelta || 0);
    const key = `${prod.id}__${variant.name}`;

    const existing = cart.find(item => item.key === key);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        key,
        id: prod.id,
        name: prod.name,
        variant: variant.name,
        unitPrice,
        priceLabel: prod.priceLabel || "",
        image: prod.images[0],
        qty
      });
    }

    saveCart();
    showToast(`✓ Aggiunto: ${prod.name}`);
  };

  window.updateCartQty = function (key, delta) {
    const idx = cart.findIndex(i => i.key === key);
    if (idx === -1) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
    saveCart();
  };

  function openCart() {
    document.getElementById("cartDrawer").classList.add("open");
    document.getElementById("drawerBackdrop").classList.add("open");
  }

  function closeCart() {
    document.getElementById("cartDrawer").classList.remove("open");
    document.getElementById("drawerBackdrop").classList.remove("open");
  }

  function updateCartUI() {
    const totalCount = cart.reduce((acc, i) => acc + i.qty, 0);
    const badge = document.getElementById("headerCartCount");
    if (badge) badge.textContent = totalCount;

    const container = document.getElementById("cartItemsContainer");
    if (!container) return;

    if (!cart.length) {
      container.innerHTML = `
        <div style="text-align:center;padding:48px 16px;color:var(--text-muted);">
          <div style="font-size:2.4rem;margin-bottom:10px;">🛍️</div>
          <p style="font-weight:600;color:var(--text-main);margin-bottom:6px;">${L.emptyCartTitle || 'La tua lista è vuota'}</p>
          <p style="font-size:0.86rem;">${L.emptyCartSub || 'Seleziona articoli o servizi dal catalogo per preparare la richiesta.'}</p>
        </div>
      `;
    } else {
      container.innerHTML = cart.map(item => `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}">
          <div class="cart-item-details">
            <div class="cart-item-title">${item.name}</div>
            <div class="cart-item-variant">${item.variant}${item.unitPrice > 0 ? ` · ${fmt(item.unitPrice)} cad.` : (item.priceLabel ? ` · ${item.priceLabel}` : '')}</div>
            <div class="cart-item-controls">
              <div class="mini-qty">
                <button onclick="updateCartQty('${item.key}', -1)">−</button>
                <span>${item.qty}</span>
                <button onclick="updateCartQty('${item.key}', 1)">+</button>
              </div>
              <strong>${item.unitPrice > 0 ? fmt(item.unitPrice * item.qty) : 'Su richiesta'}</strong>
            </div>
          </div>
        </div>
      `).join("");
    }

    const subtotal = cart.reduce((acc, i) => acc + i.unitPrice * i.qty, 0);
    const subRow = document.getElementById("subtotalRow");
    const totRow = document.getElementById("grandTotalRow");

    if (subtotal <= 0) {
      if (subRow) subRow.style.display = "none";
      if (totRow) totRow.style.display = "none";
    } else {
      if (subRow) subRow.style.display = "flex";
      if (totRow) totRow.style.display = "flex";
      let deliveryFee = 0;
      if (fulfillmentMode === "delivery" && subtotal > 0) {
        deliveryFee = subtotal >= CFG.business.freeDeliveryThreshold ? 0 : CFG.business.deliveryFee;
      }
      const grandTotal = subtotal + deliveryFee;
      document.getElementById("cartSubtotal").textContent = fmt(subtotal);
      document.getElementById("cartDeliveryFee").textContent = deliveryFee === 0 ? "GRATIS" : fmt(deliveryFee);
      document.getElementById("cartGrandTotal").textContent = fmt(grandTotal);
    }
  }

  function sendWhatsAppOrder() {
    if (!cart.length) {
      showToast("Aggiungi almeno un articolo prima di inviare!");
      return;
    }

    const name = document.getElementById("orderCustomerName").value.trim() || "Cliente";
    const address = document.getElementById("orderAddressField").value.trim();
    const notes = document.getElementById("orderNotesField").value.trim();

    const subtotal = cart.reduce((acc, i) => acc + i.unitPrice * i.qty, 0);
    if (CFG.business.enableDelivery && fulfillmentMode === "delivery" && subtotal < CFG.business.minOrderDelivery) {
      showToast(`Ordine minimo per consegna: ${fmt(CFG.business.minOrderDelivery)}`);
      return;
    }
    if (CFG.business.enableDelivery && fulfillmentMode === "delivery" && !address) {
      showToast("Inserisci l'indirizzo di consegna!");
      document.getElementById("orderAddressField").focus();
      return;
    }

    let lines = [
      `Ciao *${CFG.business.name}*! Ti contatto dal sito web:`,
      ``,
      `*Nome:* ${name}`
    ];
    if (CFG.business.enableDelivery) {
      lines.push(`*Modalità:* ${fulfillmentMode === "delivery" ? "🛵 Consegna a domicilio" : "🏃 Ritiro in sede"}`);
      if (fulfillmentMode === "delivery") lines.push(`*Indirizzo:* ${address}`);
    }
    lines.push(``, `*ARTICOLI / SERVIZI SELEZIONATI:*`);

    cart.forEach(item => {
      const priceStr = item.unitPrice > 0 ? ` — ${fmt(item.unitPrice * item.qty)}` : (item.priceLabel ? ` (${item.priceLabel})` : "");
      lines.push(`• ${item.qty}x *${item.name}* [${item.variant}]${priceStr}`);
    });

    if (subtotal > 0) {
      const deliveryFee = (CFG.business.enableDelivery && fulfillmentMode === "delivery" && subtotal < CFG.business.freeDeliveryThreshold)
        ? CFG.business.deliveryFee
        : 0;
      const grandTotal = subtotal + deliveryFee;
      lines.push(``);
      if (CFG.business.enableDelivery && fulfillmentMode === "delivery") {
        lines.push(`Consegna: ${deliveryFee === 0 ? "Gratuita" : fmt(deliveryFee)}`);
      }
      lines.push(`*TOTALE STIMATO: ${fmt(grandTotal)}*`);
    }
    if (notes) lines.push(``, `*Dettagli / Note:* ${notes}`);

    const url = `https://wa.me/${CFG.business.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank");
  }

  window.renderProductCard = function (p) {
    const catObj = CFG.categories.find(c => c.id === p.category);
    const isOffer = Boolean(p.oldPrice);
    const cardId = "card_" + p.id + "_" + Math.random().toString(36).slice(2, 6);

    return `
      <article class="product-card" id="${cardId}">
        <a href="prodotto.html?id=${p.id}" class="product-media">
          <img src="${p.images[0]}" alt="${p.name}" loading="lazy">
          ${p.badge ? `<span class="product-badge ${isOffer ? 'offer' : ''}">${p.badge}</span>` : ""}
        </a>
        <div class="product-body">
          <div class="product-cat">${catObj ? catObj.name : p.category} · ${p.subcategory}</div>
          <h3 class="product-title"><a href="prodotto.html?id=${p.id}">${p.name}</a></h3>
          <p class="product-desc">${p.shortDesc}</p>

          ${p.variants && p.variants.length ? `
            <select class="variant-select" onchange="updateCardPrice('${cardId}', '${p.id}', this.value)">
              ${p.variants.map((v, idx) => `
                <option value="${idx}">${v.name}${v.priceDelta ? ` (+${fmt(v.priceDelta)})` : ""}</option>
              `).join("")}
            </select>
          ` : ""}

          <div class="product-footer">
            <div class="price-box">
              <span class="price-current" data-price>${fmtPriceObj(p)}</span>
              ${p.oldPrice ? `<span class="price-old">${fmt(p.oldPrice)}</span>` : ""}
            </div>
            <button class="add-btn" onclick="handleCardAdd('${cardId}', '${p.id}')">${L.addBtnText || '+ Aggiungi'}</button>
          </div>
        </div>
      </article>
    `;
  };

  window.updateCardPrice = function (cardId, prodId, variantIdx) {
    const prod = CFG.products.find(p => p.id === prodId);
    const card = document.getElementById(cardId);
    if (!prod || !card) return;
    const delta = prod.variants[variantIdx]?.priceDelta || 0;
    card.querySelector("[data-price]").textContent = fmtPriceObj(prod, delta);
  };

  window.handleCardAdd = function (cardId, prodId) {
    const card = document.getElementById(cardId);
    const select = card ? card.querySelector("select") : null;
    const vIdx = select ? Number(select.value) : 0;
    addToCart(prodId, vIdx, 1);
  };

  document.addEventListener("DOMContentLoaded", () => {
    injectSharedChrome();
    updateCartUI();

    const page = document.body.dataset.page;

    if (page === "home") {
      document.title = `${CFG.business.name} — ${CFG.business.tagline}`;

      const sliderMount = document.getElementById("heroSliderMount");
      if (sliderMount && CFG.heroSlides && CFG.heroSlides.length) {
        sliderMount.innerHTML = `
          <section class="hero-section">
            ${CFG.heroSlides.map((s, i) => `
              <div class="hero-slide ${i === 0 ? "active" : ""}">
                <img src="${s.image}" alt="${s.title}" class="hero-bg">
                <div class="hero-overlay"></div>
                <div class="hero-content">
                  <div class="hero-inner">
                    <span class="hero-badge">${s.badge}</span>
                    <h1 class="hero-title">${s.title}</h1>
                    <p class="hero-subtitle">${s.subtitle}</p>
                    <div class="hero-cta-group">
                      <a href="${s.ctaLink}" class="btn btn-primary">${s.ctaText}</a>
                      <a href="${s.secondaryLink}" class="btn btn-outline-light">${s.secondaryText}</a>
                    </div>
                  </div>
                </div>
              </div>
            `).join("")}
            ${CFG.heroSlides.length > 1 ? `
              <div class="hero-controls">
                ${CFG.heroSlides.map((_, i) => `<button class="hero-dot ${i === 0 ? "active" : ""}" data-slide="${i}"></button>`).join("")}
              </div>
            ` : ""}
          </section>
        `;

        if (CFG.heroSlides.length > 1) {
          let currentSlide = 0;
          const slides = sliderMount.querySelectorAll(".hero-slide");
          const dots = sliderMount.querySelectorAll(".hero-dot");
          const goSlide = (idx) => {
            slides[currentSlide].classList.remove("active");
            dots[currentSlide].classList.remove("active");
            currentSlide = idx;
            slides[currentSlide].classList.add("active");
            dots[currentSlide].classList.add("active");
          };
          dots.forEach(d => d.onclick = () => goSlide(Number(d.dataset.slide)));
          setInterval(() => goSlide((currentSlide + 1) % slides.length), 6000);
        }
      }

      const catStrip = document.getElementById("homeCategoriesStrip");
      if (catStrip) {
        catStrip.innerHTML = CFG.categories.map(c => `
          <a href="catalogo.html?cat=${c.id}" class="cat-pill-card">
            <div>
              <h3>${c.name}</h3>
              <p>${c.description}</p>
            </div>
            <span class="cat-pill-link">Esplora (${CFG.products.filter(p => p.category === c.id).length}) →</span>
          </a>
        `).join("");
      }

      const S = CFG.homeSections || {};
      setText("secBestKicker", S.bestKicker || "In evidenza");
      setText("secBestTitle", S.bestTitle || "I più richiesti");
      setText("secBestCta", S.bestCta || "Vedi tutto →");

      setText("secNovKicker", S.novKicker || "Novità");
      setText("secNovTitle", S.novTitle || "Ultimi arrivi & Servizi");
      setText("secNovCta", S.novCta || "Tutte le novità →");

      setText("secOffKicker", S.offKicker || "Opportunità");
      setText("secOffTitle", S.offTitle || "Offerte & Pacchetti");
      setText("secOffCta", S.offCta || "Tutte le offerte →");

      const fillSection = (elId, secId, secName) => {
        const el = document.getElementById(elId);
        const sec = document.getElementById(secId);
        if (!el) return;
        const items = CFG.products.filter(p => p.section === secName);
        if (!items.length && sec) {
          sec.style.display = "none";
          return;
        }
        el.innerHTML = items.map(renderProductCard).join("");
      };
      fillSection("bestsellersGrid", "bestsellersSection", "bestseller");
      fillSection("noveltyGrid", "noveltySection", "novelty");
      fillSection("offersGrid", "offersSection", "offer");
    }

    if (page === "catalog") {
      document.title = `${L.navCatalog || 'Catalogo'} — ${CFG.business.name}`;
      setText("catBannerKicker", L.catalogKicker || "Sfoglia e aggiungi alla lista");
      setText("catBannerTitle", L.catalogTitle || "Catalogo Completo");

      const params = new URLSearchParams(window.location.search);
      let activeCat = params.get("cat") || "all";
      let activeSub = params.get("sub") || "all";
      let activeTag = params.get("tag") || "all";
      let sortBy = "default";

      const sidebar = document.getElementById("catalogFilters");
      const grid = document.getElementById("catalogProductsGrid");
      const countLabel = document.getElementById("catalogCountLabel");

      function renderFilters() {
        sidebar.innerHTML = `
          <div class="filter-group">
            <h4>Categorie</h4>
            <button class="filter-chip ${activeCat === 'all' ? 'active' : ''}" data-cat="all">Tutto il catalogo</button>
            ${CFG.categories.map(c => `
              <button class="filter-chip ${activeCat === c.id ? 'active' : ''}" data-cat="${c.id}">${c.name}</button>
            `).join("")}
          </div>
          <div class="filter-group">
            <h4>Evidenza</h4>
            <button class="filter-chip ${activeTag === 'all' ? 'active' : ''}" data-tag="all">Tutti gli articoli</button>
            <button class="filter-chip ${activeTag === 'offerta' ? 'active' : ''}" data-tag="offerta">🔥 ${L.navOffers || 'Offerte & Pacchetti'}</button>
            <button class="filter-chip ${activeTag === 'novelty' ? 'active' : ''}" data-tag="novelty">✨ Novità</button>
          </div>
        `;

        sidebar.querySelectorAll("[data-cat]").forEach(btn => {
          btn.onclick = () => { activeCat = btn.dataset.cat; activeSub = "all"; renderFilters(); renderCatalog(); };
        });
        sidebar.querySelectorAll("[data-tag]").forEach(btn => {
          btn.onclick = () => { activeTag = btn.dataset.tag; renderFilters(); renderCatalog(); };
        });
      }

      function renderCatalog() {
        let list = [...CFG.products];
        if (activeCat !== "all") list = list.filter(p => p.category === activeCat);
        if (activeSub !== "all") list = list.filter(p => p.subcategory === activeSub);
        if (activeTag === "offerta") list = list.filter(p => Boolean(p.oldPrice) || p.section === "offer");
        if (activeTag === "novelty") list = list.filter(p => p.section === "novelty");

        if (sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
        if (sortBy === "price-desc") list.sort((a, b) => b.price - a.price);

        countLabel.textContent = `${list.length} voci disponibili`;
        grid.innerHTML = list.length
          ? list.map(renderProductCard).join("")
          : `<p style="color:var(--text-muted);">Nessuna voce corrisponde ai filtri selezionati.</p>`;
      }

      const sortSelect = document.getElementById("catalogSortSelect");
      if (sortSelect) {
        sortSelect.onchange = (e) => { sortBy = e.target.value; renderCatalog(); };
      }

      renderFilters();
      renderCatalog();
    }

    if (page === "product") {
      const params = new URLSearchParams(window.location.search);
      const id = params.get("id");
      const prod = CFG.products.find(p => p.id === id) || CFG.products[0];
      const mount = document.getElementById("productDetailMount");

      document.title = `${prod.name} — ${CFG.business.name}`;
      setText("relKicker", L.relatedKicker || "Potrebbe interessarti anche");
      setText("relTitle", L.relatedTitle || "Correlati");

      let selectedVariant = 0;
      let qty = 1;

      const calcUnitLabel = () => fmtPriceObj(prod, prod.variants[selectedVariant]?.priceDelta || 0);

      mount.innerHTML = `
        <div class="product-detail-grid">
          <div>
            <div class="gallery-main"><img id="mainProdImg" src="${prod.images[0]}" alt="${prod.name}"></div>
            ${prod.images.length > 1 ? `
              <div class="gallery-thumbs">
                ${prod.images.map((img, idx) => `
                  <button class="thumb-btn ${idx === 0 ? 'active' : ''}" data-img="${img}">
                    <img src="${img}" alt="Vista ${idx + 1}">
                  </button>
                `).join("")}
              </div>
            ` : ""}
          </div>

          <div>
            <div class="product-cat" style="margin-bottom:8px;">${prod.subcategory}</div>
            <h1 class="section-title" style="margin-bottom:12px;">${prod.name}</h1>
            <div class="price-box" style="margin-bottom:18px;">
              <span class="price-current" id="detailPrice" style="font-size:1.65rem;">${calcUnitLabel()}</span>
              ${prod.oldPrice ? `<span class="price-old" style="font-size:1.05rem;">${fmt(prod.oldPrice)}</span>` : ""}
            </div>
            <p style="color:var(--text-muted);margin-bottom:24px;font-size:0.98rem;">${prod.fullDesc}</p>

            ${prod.variants && prod.variants.length ? `
              <div style="margin-bottom:20px;">
                <label style="display:block;font-weight:700;font-size:0.86rem;margin-bottom:6px;">${prod.variantsLabel || 'Opzione'}</label>
                <select id="detailVariantSelect" class="variant-select" style="max-width:340px;padding:11px 14px;font-size:0.94rem;">
                  ${prod.variants.map((v, i) => `
                    <option value="${i}">${v.name}${v.priceDelta ? ` (+${fmt(v.priceDelta)})` : ""}</option>
                  `).join("")}
                </select>
              </div>
            ` : ""}

            <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:26px;">
              <div class="qty-stepper">
                <button type="button" id="qtyMinus">−</button>
                <span id="qtyValue">1</span>
                <button type="button" id="qtyPlus">+</button>
              </div>
              <button type="button" class="btn btn-primary" id="detailAddBtn" style="padding:13px 28px;">
                🛍️ ${L.detailAddBtnText || 'Aggiungi alla Lista'}
              </button>
            </div>

            <div style="background:var(--bg-subtle);padding:16px 18px;border-radius:var(--radius-md);font-size:0.86rem;">
              <p style="margin-bottom:6px;">✅ <strong>${L.detailPoint1Title || 'Disponibilità & Ritiro'}:</strong> ${CFG.business.pickupTimeEstimate}</p>
              <p>📞 <strong>${L.detailPoint2Title || 'Contatto diretto'}:</strong> ${CFG.business.phoneDisplay} (${CFG.business.address})</p>
            </div>
          </div>
        </div>
      `;

      mount.querySelectorAll(".thumb-btn").forEach(btn => {
        btn.onclick = () => {
          mount.querySelectorAll(".thumb-btn").forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
          document.getElementById("mainProdImg").src = btn.dataset.img;
        };
      });

      const vSel = document.getElementById("detailVariantSelect");
      if (vSel) {
        vSel.onchange = () => {
          selectedVariant = Number(vSel.value);
          document.getElementById("detailPrice").textContent = calcUnitLabel();
        };
      }

      document.getElementById("qtyMinus").onclick = () => {
        if (qty > 1) { qty--; document.getElementById("qtyValue").textContent = qty; }
      };
      document.getElementById("qtyPlus").onclick = () => {
        qty++; document.getElementById("qtyValue").textContent = qty;
      };
      document.getElementById("detailAddBtn").onclick = () => {
        addToCart(prod.id, selectedVariant, qty);
      };

      const relatedMount = document.getElementById("relatedProductsGrid");
      if (relatedMount) {
        const related = CFG.products.filter(p => p.id !== prod.id && p.category === prod.category).slice(0, 4);
        const fallback = related.length ? related : CFG.products.filter(p => p.id !== prod.id).slice(0, 4);
        relatedMount.innerHTML = fallback.map(renderProductCard).join("");
      }
    }

    if (page === "info") {
      document.title = `${L.navInfo || 'Orari & Dove Siamo'} — ${CFG.business.name}`;
      setText("infoBannerKicker", L.infoKicker || "Informazioni utili");
      setText("infoBannerTitle", L.infoTitle || "Orari & Dove Siamo");
      setText("infoServiceBoxTitle", L.infoServiceBoxTitle || "📍 Ritiro, Consulenza & Assistenza");

      const hoursMount = document.getElementById("infoHoursTable");
      if (hoursMount) {
        hoursMount.innerHTML = CFG.hours.map(h => `
          <div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--border);">
            <strong>${h.day}</strong>
            <span style="color:${h.time === 'Chiuso' ? 'var(--primary)' : 'var(--text-main)'};font-weight:600;">${h.time}</span>
          </div>
        `).join("");
      }
      const mapFrame = document.getElementById("infoMapFrame");
      if (mapFrame) mapFrame.src = CFG.business.mapsEmbedUrl;
      const addrText = document.getElementById("infoAddressText");
      if (addrText) addrText.textContent = `${CFG.business.address} — Tel: ${CFG.business.phoneDisplay}`;
      const delivInfo = document.getElementById("infoDeliveryText");
      if (delivInfo) {
        if (CFG.business.enableDelivery) {
          delivInfo.textContent = `Ordine minimo per consegna: ${fmt(CFG.business.minOrderDelivery)}. Contributo consegna: ${fmt(CFG.business.deliveryFee)} (gratuita per ordini pari o superiori a ${fmt(CFG.business.freeDeliveryThreshold)}).`;
        } else {
          delivInfo.textContent = CFG.business.serviceInfoText || `Vieni a trovarci in ${CFG.business.address} oppure contattaci al ${CFG.business.phoneDisplay}.`;
        }
      }
    }
  });
})();