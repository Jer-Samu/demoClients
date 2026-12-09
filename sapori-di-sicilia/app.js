(function () {
  "use strict";

  function renderFatalError(err) {
    console.error(err);
    document.body.innerHTML =
      '<div style="padding:28px;margin:24px;font-family:sans-serif;background:#fff1f2;color:#881337;border:2px solid #e11d48;border-radius:10px;">' +
      "<h2>Errore di esecuzione in app.js</h2>" +
      "<p>Controlla la configurazione in <code>config.js</code> o la console del browser.</p>" +
      '<pre style="white-space:pre-wrap;margin-top:12px;background:#ffffff;padding:14px;border-radius:8px;color:#111827;">' +
      String(err && (err.stack || err.message || err)) +
      "</pre></div>";
  }

  try {
    if (typeof STORE_CONFIG === "undefined") {
      throw new Error("STORE_CONFIG non definito: assicurati che config.js venga caricato prima di app.js.");
    }

    var CFG = STORE_CONFIG;
    var B = CFG.business || {};
    var L = CFG.labels || {};
    var HS = CFG.homeSections || {};
    var PRESET = String(CFG.preset || "B1").trim().toUpperCase();

    var VALID_PRESETS = ["B1", "B2", "B3", "B4", "B5", "B6", "B7"];
    if (VALID_PRESETS.indexOf(PRESET) === -1) {
      PRESET = "B1";
    }

    document.body.setAttribute("data-preset", PRESET);
    document.body.setAttribute("data-page", getCurrentPageName());

    if (B.name) {
      var pageTitleMap = {
        "index.html": B.name + " — Sito Ufficiale & Catalogo",
        "catalogo.html": "Catalogo — " + B.name,
        "prodotto.html": "Dettaglio — " + B.name,
        "info.html": "Orari & Informazioni — " + B.name
      };
      document.title = pageTitleMap[getCurrentPageName()] || B.name;
    }

    var slugBase = String(B.name || "store")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "_")
      .replace(/^_|_$/g, "");
    var CART_STORAGE_KEY = "b_template_cart_" + PRESET.toLowerCase() + "_" + slugBase;
    var META_STORAGE_KEY = "b_template_meta_" + PRESET.toLowerCase() + "_" + slugBase;

    var cart = loadCartFromStorage();
    var orderMeta = loadOrderMetaFromStorage();
    var deliveryMode = orderMeta.deliveryMode === "delivery" && B.enableDelivery ? "delivery" : "pickup";
    var slideIndex = 0;
    var slideTimer = null;
    var annIndex = 0;
    var annTimer = null;

    function getCurrentPageName() {
      var parts = String(location.pathname || "").split("/");
      var last = parts[parts.length - 1];
      return last && last.indexOf(".html") !== -1 ? last : "index.html";
    }

    function getParam(key) {
      try {
        return new URLSearchParams(window.location.search).get(key);
      } catch (e) {
        return null;
      }
    }

    function escapeHTML(str) {
      return String(str == null ? "" : str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    }

    function formatCurrency(amount) {
      var num = Number(amount);
      if (isNaN(num)) num = 0;
      var symbol = B.currency || "€";
      return symbol + " " + num.toFixed(2).replace(".", ",");
    }

    function loadCartFromStorage() {
      try {
        var raw = localStorage.getItem(CART_STORAGE_KEY);
        var parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
      } catch (e) {
        return [];
      }
    }

    function saveCartToStorage() {
      try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
      } catch (e) {}
    }

    function loadOrderMetaFromStorage() {
      try {
        var raw = localStorage.getItem(META_STORAGE_KEY);
        var parsed = raw ? JSON.parse(raw) : {};
        return parsed && typeof parsed === "object" ? parsed : {};
      } catch (e) {
        return {};
      }
    }

    function saveOrderMetaToStorage() {
      try {
        orderMeta.deliveryMode = deliveryMode;
        localStorage.setItem(META_STORAGE_KEY, JSON.stringify(orderMeta));
      } catch (e) {}
    }

    function getCategories() {
      return Array.isArray(CFG.categories) ? CFG.categories : [];
    }

    function getProducts() {
      return Array.isArray(CFG.products) ? CFG.products : [];
    }

    function getAnnouncements() {
      return Array.isArray(CFG.announcements) ? CFG.announcements : [];
    }

    function getHeroSlides() {
      return Array.isArray(CFG.heroSlides) ? CFG.heroSlides : [];
    }

    function getHours() {
      return Array.isArray(CFG.hours) ? CFG.hours : [];
    }

    function findCategoryById(catId) {
      var cats = getCategories();
      for (var i = 0; i < cats.length; i++) {
        if (cats[i].id === catId) return cats[i];
      }
      return null;
    }

    function findProductById(prodId) {
      var prods = getProducts();
      for (var i = 0; i < prods.length; i++) {
        if (prods[i].id === prodId) return prods[i];
      }
      return null;
    }

    function getUnitPrice(prod, variant) {
      var basePrice = Number(prod && prod.price ? prod.price : 0);
      var delta = Number(variant && variant.priceDelta ? variant.priceDelta : 0);
      return Math.max(0, basePrice + delta);
    }

    function getCartItemCount() {
      return cart.reduce(function (sum, item) {
        return sum + Number(item.qty || 0);
      }, 0);
    }

    function getCartSubtotal() {
      return cart.reduce(function (sum, item) {
        return sum + Number(item.price || 0) * Number(item.qty || 0);
      }, 0);
    }

    function getDeliveryFee(subtotal) {
      if (!B.enableDelivery || deliveryMode !== "delivery") return 0;
      var threshold = Number(B.freeDeliveryThreshold || 0);
      var fee = Number(B.deliveryFee || 0);
      if (threshold > 0 && subtotal >= threshold) return 0;
      return Math.max(0, fee);
    }

    function showToast(message) {
      var toast = document.querySelector(".toast");
      if (!toast) {
        toast = document.createElement("div");
        toast.className = "toast";
        toast.setAttribute("role", "status");
        toast.setAttribute("aria-live", "polite");
        document.body.appendChild(toast);
      }
      toast.textContent = message;
      toast.classList.add("show");
      if (toast._hideTimer) clearTimeout(toast._hideTimer);
      toast._hideTimer = setTimeout(function () {
        toast.classList.remove("show");
      }, 2600);
    }

    // =========================================================================
    // 1. BARRA ANNUNCI / FASCIA INFORMATIVA SUPERIORE
    // =========================================================================
    function renderAnnouncementBar() {
      var bar = document.getElementById("announcement-bar");
      if (!bar) return;

      var list = getAnnouncements();
      if (!list.length) {
        bar.style.display = "none";
        return;
      }

      if (annTimer) {
        clearInterval(annTimer);
        annTimer = null;
      }

      if (PRESET === "B2" || PRESET === "B7") {
        bar.innerHTML =
          '<div class="container top-strip-flex">' +
          '<span class="top-strip-addr">' + escapeHTML(B.address || "") + "</span>" +
          '<span class="top-strip-contact">Tel: <a href="tel:' +
          escapeHTML(String(B.phoneDisplay || "").replace(/\s+/g, "")) +
          '"><strong>' +
          escapeHTML(B.phoneDisplay || "") +
          "</strong></a></span>" +
          "</div>";
        return;
      }

      function drawAnnouncement() {
        var current = list[annIndex % list.length] || {};
        var href = current.link ? escapeHTML(current.link) : "info.html";
        var text = escapeHTML(current.text || "");
        bar.innerHTML =
          '<button type="button" class="ann-btn" id="ann-prev" aria-label="Annuncio precedente">&lsaquo;</button>' +
          '<a href="' + href + '" class="ann-link">' + text + "</a>" +
          '<button type="button" class="ann-btn" id="ann-next" aria-label="Annuncio successivo">&rsaquo;</button>';

        var prevBtn = document.getElementById("ann-prev");
        var nextBtn = document.getElementById("ann-next");
        if (prevBtn) {
          prevBtn.onclick = function () {
            annIndex = (annIndex - 1 + list.length) % list.length;
            drawAnnouncement();
          };
        }
        if (nextBtn) {
          nextBtn.onclick = function () {
            annIndex = (annIndex + 1) % list.length;
            drawAnnouncement();
          };
        }
      }

      drawAnnouncement();
      if (list.length > 1) {
        annTimer = setInterval(function () {
          annIndex = (annIndex + 1) % list.length;
          drawAnnouncement();
        }, 5200);
      }
    }

    // =========================================================================
    // 2. HEADER & NAVIGAZIONE (ADATTATA PER PRESET)
    // =========================================================================
    function buildNavItemsHTML(activePage) {
      var items = [
        { href: "index.html", label: L.navHome || "Home", match: activePage === "index.html" },
        { href: "catalogo.html", label: L.navCatalog || "Catalogo", match: activePage === "catalogo.html" && !getParam("section") },
        { href: "catalogo.html?section=offer", label: L.navOffers || "Specialità", match: activePage === "catalogo.html" && getParam("section") === "offer" },
        { href: "info.html", label: L.navInfo || "Orari & Contatti", match: activePage === "info.html" }
      ];

      return items
        .map(function (it) {
          var cls = "nav-link" + (it.match ? " active" : "");
          return '<li><a href="' + it.href + '" class="' + cls + '">' + escapeHTML(it.label) + "</a></li>";
        })
        .join("");
    }

    function buildSearchBoxHTML() {
      return (
        '<div class="search-wrapper">' +
        '<div class="search-input-box">' +
        '<span class="search-icon" aria-hidden="true">&#128269;</span>' +
        '<input type="search" id="live-search-input" placeholder="' +
        escapeHTML(L.searchPlaceholder || "Cerca nel catalogo...") +
        '" autocomplete="off" aria-label="Cerca nel catalogo" />' +
        "</div>" +
        '<div class="live-search-results" id="live-search-results"></div>' +
        "</div>"
      );
    }

    function buildCartButtonHTML() {
      return (
        '<button type="button" class="icon-btn cart-trigger" id="open-cart-btn" aria-label="Apri carrello o prenotazione">' +
        '<span class="cart-btn-label">' + escapeHTML(L.cartButtonLabel || "Ordina") + "</span>" +
        '<span class="cart-badge" id="cart-count-badge">' + getCartItemCount() + "</span>" +
        "</button>"
      );
    }

    function buildBrandHTML(extraClass) {
      var cls = "brand" + (extraClass ? " " + extraClass : "");
      return (
        '<a href="index.html" class="' + cls + '">' +
        '<span class="brand-title">' + escapeHTML(B.logoText || B.name || "STORE") + "</span>" +
        '<span class="brand-sub">' + escapeHTML(B.logoSub || "") + "</span>" +
        "</a>"
      );
    }

    function renderHeader() {
      var header = document.getElementById("site-header");
      if (!header) return;

      var activePage = getCurrentPageName();
      var navHTML = buildNavItemsHTML(activePage);
      var cartBtn = buildCartButtonHTML();

      if (PRESET === "B1" || PRESET === "B4" || PRESET === "B5") {
        header.innerHTML =
          '<div class="header-editorial">' +
          '<div class="header-ed-left"><a href="info.html" class="ed-mini-link">' + escapeHTML(B.phoneDisplay || L.navInfo || "Contatti") + "</a></div>" +
          buildBrandHTML("brand-centered") +
          '<div class="header-ed-right">' + cartBtn + "</div>" +
          "</div>" +
          '<nav class="main-nav" aria-label="Navigazione principale"><ul class="nav-list nav-centered">' + navHTML + "</ul></nav>";
      } else if (PRESET === "B2" || PRESET === "B7") {
        header.innerHTML =
          '<div class="header-inline">' +
          buildBrandHTML("") +
          '<ul class="nav-list-inline">' + navHTML + "</ul>" +
          '<div class="header-actions">' + cartBtn + "</div>" +
          "</div>";
      } else {
        header.innerHTML =
          '<div class="header-main">' +
          buildBrandHTML("") +
          buildSearchBoxHTML() +
          '<div class="header-actions">' +
          '<a href="info.html" class="icon-btn"><span>' + escapeHTML(L.navInfo || "Info") + "</span></a>" +
          cartBtn +
          "</div></div>" +
          '<nav class="main-nav" aria-label="Navigazione principale"><ul class="nav-list">' + navHTML + "</ul></nav>";
      }

      var openBtn = document.getElementById("open-cart-btn");
      if (openBtn) {
        openBtn.onclick = openCartDrawer;
      }

      initLiveSearch();
      updateCartBadge();
    }

    // =========================================================================
    // 3. RICERCA LIVE CON FILTRO TESTUALE E CATEGORIE
    // =========================================================================
    function initLiveSearch() {
      var input = document.getElementById("live-search-input");
      var box = document.getElementById("live-search-results");
      if (!input || !box) return;

      var prods = getProducts();

      input.addEventListener("input", function () {
        var query = String(input.value || "").trim().toLowerCase();
        if (!query) {
          box.classList.remove("open");
          box.innerHTML = "";
          return;
        }

        var matches = prods
          .filter(function (p) {
            var haystack = [
              p.name || "",
              p.shortDesc || "",
              p.fullDesc || "",
              p.category || "",
              p.subcategory || ""
            ]
              .join(" ")
              .toLowerCase();
            return haystack.indexOf(query) !== -1;
          })
          .slice(0, 6);

        if (!matches.length) {
          box.innerHTML =
            '<div class="search-group-title">Nessun risultato per "' + escapeHTML(query) + '"</div>' +
            '<div class="search-empty">Prova con un altro termine o apri <a href="catalogo.html">il catalogo completo</a>.</div>';
        } else {
          box.innerHTML =
            '<div class="search-group-title">Risultati trovati (' + matches.length + ")</div>" +
            matches
              .map(function (p) {
                var img = Array.isArray(p.images) && p.images[0] ? p.images[0] : "";
                return (
                  '<a href="prodotto.html?id=' +
                  encodeURIComponent(p.id) +
                  '" class="search-item">' +
                  '<img src="' + escapeHTML(img) + '" alt="' + escapeHTML(p.name) + '">' +
                  '<div class="search-item-info">' +
                  '<div class="search-item-title">' + escapeHTML(p.name) + "</div>" +
                  '<div class="search-item-meta">' + escapeHTML(p.subcategory || p.category || "") + "</div>" +
                  "</div>" +
                  '<div class="search-item-price">' + formatCurrency(p.price) + "</div>" +
                  "</a>"
                );
              })
              .join("");
        }

        box.classList.add("open");
      });

      document.addEventListener("click", function (ev) {
        if (!ev.target || !ev.target.closest || !ev.target.closest(".search-wrapper")) {
          box.classList.remove("open");
        }
      });
    }

    // =========================================================================
    // 4. COSTRUZIONE SCHEDE / RIGHE PRODOTTO
    // =========================================================================
    function buildVariantSelectHTML(prod) {
      var variants = Array.isArray(prod.variants) ? prod.variants : [];
      if (!variants.length) return "";

      return (
        '<select class="variant-select" data-pid="' +
        escapeHTML(prod.id) +
        '" aria-label="Seleziona variante per ' +
        escapeHTML(prod.name) +
        '">' +
        variants
          .map(function (v, idx) {
            var delta = Number(v.priceDelta || 0);
            var deltaSuffix = delta !== 0 ? " (" + (delta > 0 ? "+" : "") + formatCurrency(delta) + ")" : "";
            return '<option value="' + idx + '">' + escapeHTML(v.name) + deltaSuffix + "</option>";
          })
          .join("") +
        "</select>"
      );
    }

    function createProductCard(prod) {
      var catObj = findCategoryById(prod.category);
      var catLabel = catObj ? catObj.name : prod.category || "";
      var img = Array.isArray(prod.images) && prod.images[0] ? prod.images[0] : "";
      var addLabel = L.addBtnText || "+ Aggiungi";
      var selectHTML = buildVariantSelectHTML(prod);

      if (PRESET === "B5") {
        return (
          '<article class="wine-row-card" data-prod-id="' + escapeHTML(prod.id) + '">' +
          '<a href="prodotto.html?id=' + encodeURIComponent(prod.id) + '" class="wine-row-img">' +
          '<img src="' + escapeHTML(img) + '" alt="' + escapeHTML(prod.name) + '" loading="lazy">' +
          "</a>" +
          '<div class="wine-row-info">' +
          '<div class="wine-row-meta">' +
          escapeHTML(prod.subcategory || catLabel) +
          (prod.badge ? ' · <span class="wine-badge-inline">' + escapeHTML(prod.badge) + "</span>" : "") +
          "</div>" +
          '<h3><a href="prodotto.html?id=' + encodeURIComponent(prod.id) + '">' + escapeHTML(prod.name) + "</a></h3>" +
          "<p>" + escapeHTML(prod.shortDesc || "") + "</p>" +
          "</div>" +
          '<div class="wine-row-actions">' +
          selectHTML +
          '<div class="wine-row-price" data-price-pid="' + escapeHTML(prod.id) + '">' + formatCurrency(prod.price) + "</div>" +
          '<button type="button" class="add-btn" data-add-pid="' + escapeHTML(prod.id) + '">' + escapeHTML(addLabel) + "</button>" +
          "</div>" +
          "</article>"
        );
      }

      if (PRESET === "B7") {
        return (
          '<article class="b2b-row" data-prod-id="' + escapeHTML(prod.id) + '">' +
          '<img src="' + escapeHTML(img) + '" alt="' + escapeHTML(prod.name) + '" class="b2b-thumb" loading="lazy">' +
          '<div class="b2b-main">' +
          '<span class="b2b-code">' + escapeHTML(prod.subcategory || catLabel || "ARTICOLO") + "</span>" +
          '<h3><a href="prodotto.html?id=' + encodeURIComponent(prod.id) + '">' + escapeHTML(prod.name) + "</a></h3>" +
          "<p>" + escapeHTML(prod.shortDesc || "") + "</p>" +
          "</div>" +
          '<div class="b2b-controls">' +
          selectHTML +
          '<strong class="b2b-price" data-price-pid="' + escapeHTML(prod.id) + '">' + formatCurrency(prod.price) + "</strong>" +
          '<button type="button" class="add-btn" data-add-pid="' + escapeHTML(prod.id) + '">' + escapeHTML(addLabel) + "</button>" +
          "</div>" +
          "</article>"
        );
      }

      return (
        '<article class="product-card" data-prod-id="' + escapeHTML(prod.id) + '">' +
        '<a href="prodotto.html?id=' + encodeURIComponent(prod.id) + '" class="product-media">' +
        (prod.badge
          ? '<span class="product-badge ' + (prod.section === "offer" ? "offer" : "") + '">' + escapeHTML(prod.badge) + "</span>"
          : "") +
        '<img src="' + escapeHTML(img) + '" alt="' + escapeHTML(prod.name) + '" loading="lazy">' +
        "</a>" +
        '<div class="product-body">' +
        '<div class="product-cat">' + escapeHTML(catLabel) + "</div>" +
        '<h3 class="product-title"><a href="prodotto.html?id=' + encodeURIComponent(prod.id) + '">' + escapeHTML(prod.name) + "</a></h3>" +
        '<p class="product-desc">' + escapeHTML(prod.shortDesc || "") + "</p>" +
        selectHTML +
        '<div class="product-footer">' +
        '<div class="price-box">' +
        '<span class="price-current" data-price-pid="' + escapeHTML(prod.id) + '">' + formatCurrency(prod.price) + "</span>" +
        (prod.oldPrice ? '<span class="price-old">' + formatCurrency(prod.oldPrice) + "</span>" : "") +
        "</div>" +
        '<button type="button" class="add-btn" data-add-pid="' + escapeHTML(prod.id) + '">' + escapeHTML(addLabel) + "</button>" +
        "</div>" +
        "</div>" +
        "</article>"
      );
    }

    function bindProductCards(containerScope) {
      var scope = containerScope || document;

      scope.querySelectorAll(".variant-select").forEach(function (selectEl) {
        selectEl.addEventListener("change", function () {
          var pid = selectEl.getAttribute("data-pid");
          var prod = findProductById(pid);
          if (!prod || !Array.isArray(prod.variants)) return;
          var chosenIdx = Number(selectEl.value || 0);
          var variant = prod.variants[chosenIdx] || { priceDelta: 0 };
          var priceEl = scope.querySelector('[data-price-pid="' + pid + '"]');
          if (priceEl) {
            priceEl.textContent = formatCurrency(getUnitPrice(prod, variant));
          }
        });
      });

      scope.querySelectorAll("[data-add-pid]").forEach(function (btnEl) {
        btnEl.addEventListener("click", function () {
          var pid = btnEl.getAttribute("data-add-pid");
          var prod = findProductById(pid);
          if (!prod) return;
          var selectEl = scope.querySelector('.variant-select[data-pid="' + pid + '"]');
          var chosenIdx = selectEl ? Number(selectEl.value || 0) : 0;
          var variant = Array.isArray(prod.variants) && prod.variants[chosenIdx] ? prod.variants[chosenIdx] : null;
          addToCart(prod, variant, 1);
        });
      });
    }

    // =========================================================================
    // 5. RENDER HOME PAGE (ARCHITETTURE DISTINTE PER PRESET)
    // =========================================================================
    function renderHome() {
      var mainEl = document.getElementById("home-main");
      if (!mainEl) return;

      var slides = getHeroSlides();
      var cats = getCategories();
      var prods = getProducts();
      var firstSlide = slides[0] || {};

      if (PRESET === "B1") {
        mainEl.innerHTML =
          '<section class="b1-hero">' +
          '<div class="container b1-hero-grid">' +
          '<div class="b1-hero-text">' +
          '<span class="b1-kicker">' + escapeHTML(firstSlide.badge || B.logoSub || "PASTICCERIA ARTIGIANALE") + "</span>" +
          "<h1>" + escapeHTML(firstSlide.title || B.name || "") + "</h1>" +
          "<p>" + escapeHTML(firstSlide.subtitle || B.tagline || "") + "</p>" +
          '<div class="hero-cta-group">' +
          '<a href="' + escapeHTML(firstSlide.ctaLink || "catalogo.html") + '" class="btn btn-primary">' + escapeHTML(firstSlide.ctaText || "Sfoglia il Catalogo") + "</a>" +
          '<a href="' + escapeHTML(firstSlide.secondaryLink || "info.html") + '" class="btn btn-outline">' + escapeHTML(firstSlide.secondaryText || "Orari & Negozio") + "</a>" +
          "</div>" +
          "</div>" +
          '<div class="b1-hero-img-wrap"><img src="' + escapeHTML(firstSlide.image || "") + '" alt="' + escapeHTML(B.name || "") + '"></div>' +
          "</div>" +
          "</section>" +
          '<section class="b1-cats-bar"><div class="container b1-cats-flex">' +
          cats
            .map(function (c) {
              return '<a href="catalogo.html?cat=' + encodeURIComponent(c.id) + '" class="b1-cat-pill">' + escapeHTML(c.name) + "</a>";
            })
            .join("") +
          "</div></section>" +
          '<section class="section-block"><div class="container">' +
          '<div class="section-header centered-header"><div>' +
          '<div class="section-kicker">' + escapeHTML(HS.bestKicker || "In Vetrina") + "</div>" +
          '<h2 class="section-title">' + escapeHTML(HS.bestTitle || "Le Nostre Proposte") + "</h2>" +
          "</div></div>" +
          '<div class="products-grid">' + prods.map(createProductCard).join("") + "</div>" +
          "</div></section>" +
          '<section class="b1-atelier-banner"><div class="container b1-atelier-box">' +
          "<div><h3>" + escapeHTML(L.infoServiceBoxTitle || "Prenotazioni & Ricorrenze") + "</h3><p>" + escapeHTML(B.serviceInfoText || "") + "</p></div>" +
          '<a href="info.html" class="btn btn-primary">Orari &amp; Dove Siamo</a>' +
          "</div></section>";
        bindProductCards(mainEl);
        return;
      }

      if (PRESET === "B2") {
        mainEl.innerHTML =
          '<section class="b2-banner"><div class="container b2-banner-inner">' +
          '<span class="b2-badge">' + escapeHTML(firstSlide.badge || "BOTTEGA & BANCO") + "</span>" +
          "<h1>" + escapeHTML(firstSlide.title || B.name || "") + "</h1>" +
          "<p>" + escapeHTML(firstSlide.subtitle || B.tagline || "") + "</p>" +
          "</div></section>" +
          '<section class="section-block"><div class="container">' +
          cats
            .map(function (c) {
              var deptItems = prods.filter(function (p) {
                return p.category === c.id;
              });
              if (!deptItems.length) return "";
              return (
                '<div class="b2-dept-block">' +
                '<div class="b2-dept-head"><h2>' + escapeHTML(c.name) + "</h2><span>" + escapeHTML(c.description || "") + "</span></div>" +
                '<div class="products-grid">' + deptItems.map(createProductCard).join("") + "</div>" +
                "</div>"
              );
            })
            .join("") +
          "</div></section>";
        bindProductCards(mainEl);
        return;
      }

      if (PRESET === "B3") {
        mainEl.innerHTML =
          '<section class="b3-top-hero" style="background-image:url(\'' + escapeHTML(firstSlide.image || "") + "')\">" +
          '<div class="b3-top-overlay"><div class="container">' +
          '<span class="hero-badge">' + escapeHTML(firstSlide.badge || "ORDINE RAPIDO") + "</span>" +
          "<h1>" + escapeHTML(firstSlide.title || B.name || "") + "</h1>" +
          "<p>" + escapeHTML(firstSlide.subtitle || B.tagline || "") + "</p>" +
          "</div></div></section>" +
          '<div class="container b3-delivery-layout">' +
          '<div class="b3-menu-col">' +
          '<div class="b3-cat-tabs">' +
          cats
            .map(function (c) {
              return '<a href="#b3-cat-' + encodeURIComponent(c.id) + '" class="b3-tab">' + escapeHTML(c.name) + "</a>";
            })
            .join("") +
          "</div>" +
          cats
            .map(function (c) {
              var catProds = prods.filter(function (p) {
                return p.category === c.id;
              });
              if (!catProds.length) return "";
              return (
                '<div id="b3-cat-' + encodeURIComponent(c.id) + '" class="b3-cat-section">' +
                "<h2>" + escapeHTML(c.name) + "</h2>" +
                '<div class="products-grid">' + catProds.map(createProductCard).join("") + "</div>" +
                "</div>"
              );
            })
            .join("") +
          "</div>" +
          '<aside class="b3-live-order-box">' +
          "<h3>" + escapeHTML(L.drawerTitle || "Riepilogo Ordine") + "</h3>" +
          '<p class="b3-order-sub">' + escapeHTML(B.pickupTimeEstimate || B.address || "") + "</p>" +
          '<div id="b3-inline-cart-items"></div>' +
          '<button type="button" class="btn btn-primary" style="width:100%;margin-top:14px;" id="b3-checkout-btn">' +
          escapeHTML(L.whatsappBtnText || "Completa Ordine") +
          "</button>" +
          "</aside>" +
          "</div>";

        bindProductCards(mainEl);
        renderB3InlineCart();
        var checkoutBtn = document.getElementById("b3-checkout-btn");
        if (checkoutBtn) {
          checkoutBtn.onclick = openCartDrawer;
        }
        return;
      }

      if (PRESET === "B5") {
        mainEl.innerHTML =
          '<section class="b5-hero" style="background-image:url(\'' + escapeHTML(firstSlide.image || "") + "')\">" +
          '<div class="b5-hero-veil"><div class="container b5-hero-inner">' +
          '<span class="b5-kicker">' + escapeHTML(firstSlide.badge || "SELEZIONE CANTINA") + "</span>" +
          "<h1>" + escapeHTML(firstSlide.title || B.name || "") + "</h1>" +
          '<div class="b5-gold-line"></div>' +
          "<p>" + escapeHTML(firstSlide.subtitle || B.tagline || "") + "</p>" +
          '<div class="hero-cta-group" style="justify-content:center;">' +
          '<a href="' + escapeHTML(firstSlide.ctaLink || "catalogo.html") + '" class="btn btn-primary">' + escapeHTML(firstSlide.ctaText || "Sfoglia la Cantina") + "</a>" +
          '<a href="' + escapeHTML(firstSlide.secondaryLink || "info.html") + '" class="btn btn-outline-light">' + escapeHTML(firstSlide.secondaryText || "Dove Siamo") + "</a>" +
          "</div>" +
          "</div></div></section>" +
          '<section class="b5-reparti"><div class="container b5-reparti-grid">' +
          cats
            .map(function (c) {
              return (
                '<a href="catalogo.html?cat=' + encodeURIComponent(c.id) + '" class="b5-reparto-card">' +
                "<h3>" + escapeHTML(c.name) + "</h3>" +
                "<p>" + escapeHTML(c.description || "") + "</p>" +
                "<span>Esplora &rarr;</span>" +
                "</a>"
              );
            })
            .join("") +
          "</div></section>" +
          '<section class="section-block"><div class="container">' +
          '<div class="section-header centered-header"><div>' +
          '<div class="section-kicker">' + escapeHTML(HS.bestKicker || "Carta dei Vini") + "</div>" +
          '<h2 class="section-title">' + escapeHTML(HS.bestTitle || "Etichette Selezionate") + "</h2>" +
          "</div></div>" +
          '<div class="wine-list-stack">' + prods.map(createProductCard).join("") + "</div>" +
          "</div></section>";
        bindProductCards(mainEl);
        return;
      }

      if (PRESET === "B7") {
        mainEl.innerHTML =
          '<section class="b7-head-strip"><div class="container b7-head-grid">' +
          "<div>" +
          '<span class="b7-tag">' + escapeHTML(firstSlide.badge || "FORNITURE & SERVIZI") + "</span>" +
          "<h1>" + escapeHTML(firstSlide.title || B.name || "") + "</h1>" +
          "<p>" + escapeHTML(firstSlide.subtitle || B.tagline || "") + "</p>" +
          "</div>" +
          '<div class="b7-contact-card">' +
          "<strong>Contatto Diretto</strong>" +
          '<div class="b7-phone">' + escapeHTML(B.phoneDisplay || "") + "</div>" +
          '<a href="info.html" class="btn btn-primary">Sede &amp; Orari</a>' +
          "</div>" +
          "</div></section>" +
          '<section class="section-block"><div class="container">' +
          '<div class="b7-table-list">' + prods.map(createProductCard).join("") + "</div>" +
          "</div></section>";
        bindProductCards(mainEl);
        return;
      }

      // Preset B4 (Fioristi / Vivaisti) & B6 (Retail Tech / Sport / Pet)
      var heroContainer = document.getElementById("hero-section");
      if (heroContainer && slides.length) {
        if (slideTimer) {
          clearInterval(slideTimer);
          slideTimer = null;
        }

        heroContainer.innerHTML =
          slides
            .map(function (s, idx) {
              return (
                '<div class="hero-slide ' + (idx === 0 ? "active" : "") + '">' +
                '<img class="hero-bg" src="' + escapeHTML(s.image || "") + '" alt="' + escapeHTML(s.title || "") + '">' +
                '<div class="hero-overlay"></div>' +
                '<div class="hero-content"><div class="hero-inner">' +
                (s.badge ? '<span class="hero-badge">' + escapeHTML(s.badge) + "</span>" : "") +
                '<h1 class="hero-title">' + escapeHTML(s.title || "") + "</h1>" +
                '<p class="hero-subtitle">' + escapeHTML(s.subtitle || "") + "</p>" +
                '<div class="hero-cta-group">' +
                (s.ctaText ? '<a href="' + escapeHTML(s.ctaLink || "catalogo.html") + '" class="btn btn-primary">' + escapeHTML(s.ctaText) + "</a>" : "") +
                (s.secondaryText ? '<a href="' + escapeHTML(s.secondaryLink || "info.html") + '" class="btn btn-outline-light">' + escapeHTML(s.secondaryText) + "</a>" : "") +
                "</div>" +
                "</div></div>" +
                "</div>"
              );
            })
            .join("") +
          (slides.length > 1
            ? '<div class="hero-controls">' +
              slides
                .map(function (_, idx) {
                  return '<button type="button" class="hero-dot ' + (idx === 0 ? "active" : "") + '" data-slide="' + idx + '" aria-label="Slide ' + (idx + 1) + '"></button>';
                })
                .join("") +
              "</div>"
            : "");

        var slideEls = heroContainer.querySelectorAll(".hero-slide");
        var dotEls = heroContainer.querySelectorAll(".hero-dot");

        function switchSlide(targetIdx) {
          slideIndex = (targetIdx + slideEls.length) % slideEls.length;
          slideEls.forEach(function (el, k) {
            el.classList.toggle("active", k === slideIndex);
          });
          dotEls.forEach(function (el, k) {
            el.classList.toggle("active", k === slideIndex);
          });
        }

        dotEls.forEach(function (dot) {
          dot.onclick = function () {
            switchSlide(Number(dot.getAttribute("data-slide") || 0));
          };
        });

        if (slideEls.length > 1) {
          slideTimer = setInterval(function () {
            switchSlide(slideIndex + 1);
          }, 6200);
        }
      }

      var catStrip = document.getElementById("categories-strip");
      if (catStrip && cats.length) {
        catStrip.innerHTML = cats
          .map(function (c) {
            return (
              '<a href="catalogo.html?cat=' +
              encodeURIComponent(c.id) +
              '" class="cat-pill-card">' +
              "<div><h3>" + escapeHTML(c.name) + "</h3><p>" + escapeHTML(c.description || "") + "</p></div>" +
              '<span class="cat-pill-link">Scopri &rarr;</span>' +
              "</a>"
            );
          })
          .join("");
      }

      function populateHomeSection(secId, kicker, title, cta, ctaLink, predicate) {
        var box = document.getElementById(secId);
        if (!box) return;
        var list = prods.filter(predicate).slice(0, PRESET === "B6" ? 8 : 4);
        if (!list.length) {
          box.style.display = "none";
          return;
        }
        box.style.display = "";
        box.innerHTML =
          '<div class="container">' +
          '<div class="section-header">' +
          "<div>" +
          '<div class="section-kicker">' + escapeHTML(kicker || "") + "</div>" +
          '<h2 class="section-title">' + escapeHTML(title || "") + "</h2>" +
          "</div>" +
          '<a href="' + escapeHTML(ctaLink || "catalogo.html") + '" class="btn btn-outline">' + escapeHTML(cta || "Vedi tutto") + "</a>" +
          "</div>" +
          '<div class="products-grid">' + list.map(createProductCard).join("") + "</div>" +
          "</div>";
        bindProductCards(box);
      }

      populateHomeSection("section-bestsellers", HS.bestKicker, HS.bestTitle, HS.bestCta, "catalogo.html", function (p) {
        return p.section === "bestseller";
      });
      populateHomeSection("section-novelty", HS.novKicker, HS.novTitle, HS.novCta, "catalogo.html", function (p) {
        return p.section === "novelty";
      });
      populateHomeSection("section-offers", HS.offKicker, HS.offTitle, HS.offCta, "catalogo.html?section=offer", function (p) {
        return p.section === "offer";
      });
    }

    function renderB3InlineCart() {
      var box = document.getElementById("b3-inline-cart-items");
      if (!box) return;

      if (!cart.length) {
        box.innerHTML = '<p class="b3-empty-msg">Nessun articolo selezionato. Aggiungi dal menù per comporre l\'ordine.</p>';
        return;
      }

      var rows = cart
        .map(function (item) {
          return (
            '<div class="b3-inline-row">' +
            "<span>" + escapeHTML(item.qty) + "x " + escapeHTML(item.name) + (item.variant ? " (" + escapeHTML(item.variant) + ")" : "") + "</span>" +
            "<strong>" + formatCurrency(item.price * item.qty) + "</strong>" +
            "</div>"
          );
        })
        .join("");

      box.innerHTML =
        rows +
        '<div class="b3-inline-tot"><span>Totale stimato</span><strong>' +
        formatCurrency(getCartSubtotal()) +
        "</strong></div>";
    }

    // =========================================================================
    // 6. PAGINA CATALOGO CON FILTRI E ORDINAMENTO
    // =========================================================================
    function renderCatalog() {
      var grid = document.getElementById("catalog-grid");
      var sidebar = document.getElementById("catalog-sidebar");
      if (!grid || !sidebar) return;

      var titleEl = document.getElementById("catalog-page-title");
      var kickerEl = document.getElementById("catalog-page-kicker");
      if (titleEl && L.catalogTitle) titleEl.textContent = L.catalogTitle;
      if (kickerEl && L.catalogKicker) kickerEl.textContent = L.catalogKicker;

      var activeCat = getParam("cat") || "all";
      var activeSub = getParam("sub") || "all";
      var activeSection = getParam("section") || "all";
      var sortMode = "default";

      var cats = getCategories();
      var prods = getProducts();

      function redrawCatalog() {
        var currentCatObj = activeCat !== "all" ? findCategoryById(activeCat) : null;
        var subs = currentCatObj && Array.isArray(currentCatObj.subcategories) ? currentCatObj.subcategories : [];

        var subFilterHTML = subs.length
          ? '<div class="filter-group"><h4>Sottocategorie</h4>' +
            '<button type="button" class="filter-chip ' + (activeSub === "all" ? "active" : "") + '" data-sub="all">Tutte</button>' +
            subs
              .map(function (subName) {
                return (
                  '<button type="button" class="filter-chip ' +
                  (activeSub === subName ? "active" : "") +
                  '" data-sub="' +
                  escapeHTML(subName) +
                  '">' +
                  escapeHTML(subName) +
                  "</button>"
                );
              })
              .join("") +
            "</div>"
          : "";

        sidebar.innerHTML =
          '<div class="filter-group"><h4>Categorie</h4>' +
          '<button type="button" class="filter-chip ' + (activeCat === "all" ? "active" : "") + '" data-cat="all">Tutti i prodotti</button>' +
          cats
            .map(function (c) {
              return (
                '<button type="button" class="filter-chip ' +
                (activeCat === c.id ? "active" : "") +
                '" data-cat="' +
                escapeHTML(c.id) +
                '">' +
                escapeHTML(c.name) +
                "</button>"
              );
            })
            .join("") +
          "</div>" +
          subFilterHTML +
          '<div class="filter-group"><h4>Selezione</h4>' +
          '<button type="button" class="filter-chip ' + (activeSection === "all" ? "active" : "") + '" data-sec="all">Tutto il catalogo</button>' +
          '<button type="button" class="filter-chip ' + (activeSection === "offer" ? "active" : "") + '" data-sec="offer">' + escapeHTML(L.navOffers || "Offerte") + "</button>" +
          "</div>" +
          '<div class="filter-group"><h4>Ordina per</h4>' +
          '<select class="variant-select" id="catalog-sort-select" aria-label="Ordina prodotti">' +
          '<option value="default"' + (sortMode === "default" ? " selected" : "") + ">In evidenza</option>" +
          '<option value="price-asc"' + (sortMode === "price-asc" ? " selected" : "") + ">Prezzo: dal più basso</option>" +
          '<option value="price-desc"' + (sortMode === "price-desc" ? " selected" : "") + ">Prezzo: dal più alto</option>" +
          "</select></div>";

        sidebar.querySelectorAll("[data-cat]").forEach(function (btn) {
          btn.onclick = function () {
            activeCat = btn.getAttribute("data-cat");
            activeSub = "all";
            redrawCatalog();
          };
        });

        sidebar.querySelectorAll("[data-sub]").forEach(function (btn) {
          btn.onclick = function () {
            activeSub = btn.getAttribute("data-sub");
            redrawCatalog();
          };
        });

        sidebar.querySelectorAll("[data-sec]").forEach(function (btn) {
          btn.onclick = function () {
            activeSection = btn.getAttribute("data-sec");
            redrawCatalog();
          };
        });

        var sortSel = document.getElementById("catalog-sort-select");
        if (sortSel) {
          sortSel.onchange = function () {
            sortMode = sortSel.value;
            redrawCatalog();
          };
        }

        var filtered = prods.filter(function (p) {
          var matchCat = activeCat === "all" || p.category === activeCat;
          var matchSub = activeSub === "all" || p.subcategory === activeSub;
          var matchSec = activeSection === "all" || p.section === activeSection;
          return matchCat && matchSub && matchSec;
        });

        if (sortMode === "price-asc") {
          filtered = filtered.slice().sort(function (a, b) {
            return Number(a.price || 0) - Number(b.price || 0);
          });
        } else if (sortMode === "price-desc") {
          filtered = filtered.slice().sort(function (a, b) {
            return Number(b.price || 0) - Number(a.price || 0);
          });
        }

        if (PRESET === "B5" || PRESET === "B7") {
          grid.style.gridTemplateColumns = "1fr";
        }

        grid.innerHTML = filtered.length
          ? filtered.map(createProductCard).join("")
          : '<div class="empty-catalog-box"><h3>Nessun elemento trovato</h3><p>Prova a cambiare categoria o filtro.</p></div>';

        bindProductCards(grid);
      }

      redrawCatalog();
    }

    // =========================================================================
    // 7. PAGINA DETTAGLIO PRODOTTO
    // =========================================================================
    function renderProductDetail() {
      var container = document.getElementById("product-detail-container");
      var prods = getProducts();
      if (!container || !prods.length) return;

      var requestedId = getParam("id");
      var prod = findProductById(requestedId) || prods[0];
      var qty = 1;
      var variantIdx = 0;
      var imgs = Array.isArray(prod.images) ? prod.images : [];
      var variants = Array.isArray(prod.variants) ? prod.variants : [];
      var catObj = findCategoryById(prod.category);

      function computeCurrentPrice() {
        var chosenVariant = variants[variantIdx] || null;
        return getUnitPrice(prod, chosenVariant);
      }

      var thumbsHTML =
        imgs.length > 1
          ? '<div class="gallery-thumbs">' +
            imgs
              .map(function (src, idx) {
                return (
                  '<button type="button" class="thumb-btn ' +
                  (idx === 0 ? "active" : "") +
                  '" data-img="' +
                  escapeHTML(src) +
                  '" aria-label="Anteprima ' +
                  (idx + 1) +
                  '"><img src="' +
                  escapeHTML(src) +
                  '" alt="' +
                  escapeHTML(prod.name) +
                  '"></button>'
                );
              })
              .join("") +
            "</div>"
          : "";

      var variantsBlockHTML = variants.length
        ? '<div class="detail-variants">' +
          '<label for="detail-variant-select">' +
          escapeHTML(prod.variantsLabel || "Seleziona opzione") +
          "</label>" +
          '<select class="variant-select" id="detail-variant-select">' +
          variants
            .map(function (v, idx) {
              var delta = Number(v.priceDelta || 0);
              var suffix = delta !== 0 ? " (" + (delta > 0 ? "+" : "") + formatCurrency(delta) + ")" : "";
              return '<option value="' + idx + '">' + escapeHTML(v.name) + suffix + "</option>";
            })
            .join("") +
          "</select></div>"
        : "";

      container.innerHTML =
        '<div class="product-detail-grid">' +
        '<div class="detail-gallery">' +
        '<div class="gallery-main"><img id="detail-main-img" src="' + escapeHTML(imgs[0] || "") + '" alt="' + escapeHTML(prod.name) + '"></div>' +
        thumbsHTML +
        "</div>" +
        '<div class="detail-info">' +
        '<div class="section-kicker">' + escapeHTML(prod.subcategory || (catObj && catObj.name) || prod.category || "") + "</div>" +
        '<h1 class="section-title detail-title">' + escapeHTML(prod.name) + "</h1>" +
        (prod.badge ? '<div class="detail-badge-tag">' + escapeHTML(prod.badge) + "</div>" : "") +
        '<div class="price-box detail-price-box">' +
        '<span class="price-current" id="detail-price">' + formatCurrency(computeCurrentPrice()) + "</span>" +
        (prod.oldPrice ? '<span class="price-old">' + formatCurrency(prod.oldPrice) + "</span>" : "") +
        "</div>" +
        '<p class="detail-desc">' + escapeHTML(prod.fullDesc || prod.shortDesc || "") + "</p>" +
        variantsBlockHTML +
        '<div class="detail-actions-row">' +
        '<div class="qty-stepper">' +
        '<button type="button" id="qty-minus" aria-label="Diminuisci quantità">&minus;</button>' +
        '<span id="qty-val">1</span>' +
        '<button type="button" id="qty-plus" aria-label="Aumenta quantità">+</button>' +
        "</div>" +
        '<button type="button" class="btn btn-primary" id="detail-add-btn">' +
        escapeHTML(L.detailAddBtnText || "Aggiungi al Carrello") +
        "</button>" +
        '<a href="catalogo.html" class="btn btn-outline">&larr; Torna al Catalogo</a>' +
        "</div>" +
        "</div>" +
        "</div>";

      container.querySelectorAll(".thumb-btn").forEach(function (thumbBtn) {
        thumbBtn.onclick = function () {
          var mainImg = document.getElementById("detail-main-img");
          if (mainImg) mainImg.src = thumbBtn.getAttribute("data-img");
          container.querySelectorAll(".thumb-btn").forEach(function (x) {
            x.classList.remove("active");
          });
          thumbBtn.classList.add("active");
        };
      });

      var vSelect = document.getElementById("detail-variant-select");
      if (vSelect) {
        vSelect.onchange = function () {
          variantIdx = Number(vSelect.value || 0);
          var priceEl = document.getElementById("detail-price");
          if (priceEl) priceEl.textContent = formatCurrency(computeCurrentPrice());
        };
      }

      var minusBtn = document.getElementById("qty-minus");
      var plusBtn = document.getElementById("qty-plus");
      var qtySpan = document.getElementById("qty-val");
      var addBtn = document.getElementById("detail-add-btn");

      if (minusBtn) {
        minusBtn.onclick = function () {
          if (qty > 1) {
            qty--;
            if (qtySpan) qtySpan.textContent = String(qty);
          }
        };
      }

      if (plusBtn) {
        plusBtn.onclick = function () {
          qty++;
          if (qtySpan) qtySpan.textContent = String(qty);
        };
      }

      if (addBtn) {
        addBtn.onclick = function () {
          var chosenVar = variants[variantIdx] || null;
          addToCart(prod, chosenVar, qty);
        };
      }
    }

    // =========================================================================
    // 8. PAGINA INFORMAZIONI, ORARI & MAPPA
    // =========================================================================
    function renderInfoPage() {
      var wrap = document.getElementById("info-page-content");
      if (!wrap) return;

      var hoursList = getHours();
      var cleanPhone = String(B.phoneDisplay || "").replace(/\s+/g, "");

      wrap.innerHTML =
        '<div class="page-banner"><div class="container">' +
        '<div class="section-kicker">' + escapeHTML(L.infoKicker || "Informazioni") + "</div>" +
        '<h1 class="section-title">' + escapeHTML(L.infoTitle || "Orari & Dove Siamo") + "</h1>" +
        "</div></div>" +
        '<div class="container info-page-grid">' +
        '<div class="info-card">' +
        "<h2>" + escapeHTML(B.name || "") + "</h2>" +
        (B.tagline ? '<p class="info-tagline">' + escapeHTML(B.tagline) + "</p>" : "") +
        '<div class="info-meta-block">' +
        "<p><strong>Indirizzo:</strong> " + escapeHTML(B.address || "") + "</p>" +
        (B.phoneDisplay
          ? '<p><strong>Telefono:</strong> <a href="tel:' + escapeHTML(cleanPhone) + '">' + escapeHTML(B.phoneDisplay) + "</a></p>"
          : "") +
        "</div>" +
        (B.serviceInfoText || L.infoServiceBoxTitle
          ? '<div class="info-service-box">' +
            "<strong>" + escapeHTML(L.infoServiceBoxTitle || "Servizio Clienti") + "</strong>" +
            "<p>" + escapeHTML(B.serviceInfoText || "") + "</p>" +
            "</div>"
          : "") +
        '<h3 class="info-hours-heading">Orari di Apertura</h3>' +
        '<ul class="info-hours-list">' +
        hoursList
          .map(function (h) {
            return (
              "<li>" +
              "<span>" + escapeHTML(h.day || "") + "</span>" +
              "<strong>" + escapeHTML(h.time || "") + "</strong>" +
              "</li>"
            );
          })
          .join("") +
        "</ul>" +
        "</div>" +
        '<div class="info-map-box">' +
        (B.mapsEmbedUrl
          ? '<iframe src="' +
            escapeHTML(B.mapsEmbedUrl) +
            '" width="100%" height="100%" style="border:0;min-height:400px;" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Mappa ' +
            escapeHTML(B.name || "Sede") +
            '"></iframe>'
          : '<div class="info-map-fallback">' + escapeHTML(B.address || "") + "</div>") +
        "</div>" +
        "</div>";
    }

    // =========================================================================
    // 9. CARRELLO LATERALE & INVIO ORDINE WHATSAPP
    // =========================================================================
    function addToCart(prod, variant, qty) {
      if (!prod) return;
      var unitPrice = getUnitPrice(prod, variant);
      var variantName = variant && variant.name ? String(variant.name) : "";
      var key = String(prod.id) + "::" + (variantName || "default");
      var quantityToAdd = Math.max(1, Number(qty || 1));

      var found = null;
      for (var i = 0; i < cart.length; i++) {
        if (cart[i].key === key) {
          found = cart[i];
          break;
        }
      }

      if (found) {
        found.qty = Number(found.qty || 0) + quantityToAdd;
      } else {
        cart.push({
          key: key,
          id: prod.id,
          name: prod.name,
          variant: variantName,
          price: unitPrice,
          image: Array.isArray(prod.images) && prod.images[0] ? prod.images[0] : "",
          qty: quantityToAdd
        });
      }

      saveCartToStorage();
      updateCartBadge();
      renderCartDrawer();
      renderB3InlineCart();
      showToast("Aggiunto: " + prod.name);
    }

    function updateCartBadge() {
      var badge = document.getElementById("cart-count-badge");
      if (badge) {
        badge.textContent = String(getCartItemCount());
      }
    }

    function ensureDrawerDOM() {
      if (document.getElementById("cart-drawer")) return;
      document.body.insertAdjacentHTML(
        "beforeend",
        '<div class="drawer-backdrop" id="drawer-backdrop"></div>' +
          '<aside class="cart-drawer" id="cart-drawer" aria-label="Riepilogo ordine">' +
          '<div class="drawer-header">' +
          "<strong>" + escapeHTML(L.drawerTitle || "La tua Selezione") + "</strong>" +
          '<button type="button" class="close-drawer" id="close-cart-btn" aria-label="Chiudi">&times;</button>' +
          "</div>" +
          '<div class="drawer-body" id="cart-drawer-body"></div>' +
          '<div class="drawer-footer" id="cart-drawer-footer"></div>' +
          "</aside>"
      );

      var backdrop = document.getElementById("drawer-backdrop");
      var closeBtn = document.getElementById("close-cart-btn");
      if (backdrop) backdrop.onclick = closeCartDrawer;
      if (closeBtn) closeBtn.onclick = closeCartDrawer;

      document.addEventListener("keydown", function (ev) {
        if (ev.key === "Escape") closeCartDrawer();
      });
    }

    function openCartDrawer() {
      ensureDrawerDOM();
      renderCartDrawer();
      var backdrop = document.getElementById("drawer-backdrop");
      var drawer = document.getElementById("cart-drawer");
      if (backdrop) backdrop.classList.add("open");
      if (drawer) drawer.classList.add("open");
    }

    function closeCartDrawer() {
      var backdrop = document.getElementById("drawer-backdrop");
      var drawer = document.getElementById("cart-drawer");
      if (backdrop) backdrop.classList.remove("open");
      if (drawer) drawer.classList.remove("open");
    }

    function renderCartDrawer() {
      ensureDrawerDOM();
      var body = document.getElementById("cart-drawer-body");
      var footer = document.getElementById("cart-drawer-footer");
      if (!body || !footer) return;

      if (!cart.length) {
        body.innerHTML =
          '<div class="drawer-empty">' +
          "<h3>" + escapeHTML(L.emptyCartTitle || "Nessun elemento") + "</h3>" +
          "<p>" + escapeHTML(L.emptyCartSub || "Aggiungi prodotti dal catalogo per inviare una richiesta.") + "</p>" +
          "</div>";
        footer.innerHTML = "";
        return;
      }

      body.innerHTML = cart
        .map(function (item, idx) {
          return (
            '<div class="cart-item">' +
            '<img src="' + escapeHTML(item.image || "") + '" alt="' + escapeHTML(item.name || "") + '">' +
            '<div class="cart-item-details">' +
            '<div class="cart-item-title">' + escapeHTML(item.name || "") + "</div>" +
            (item.variant ? '<div class="cart-item-variant">' + escapeHTML(item.variant) + "</div>" : "") +
            '<div class="cart-item-controls">' +
            '<div class="mini-qty">' +
            '<button type="button" data-dec="' + idx + '" aria-label="Riduci quantità">&minus;</button>' +
            "<span>" + escapeHTML(item.qty) + "</span>" +
            '<button type="button" data-inc="' + idx + '" aria-label="Aumenta quantità">+</button>' +
            "</div>" +
            '<strong class="cart-item-subtotal">' + formatCurrency(Number(item.price || 0) * Number(item.qty || 0)) + "</strong>" +
            "</div>" +
            "</div>" +
            "</div>"
          );
        })
        .join("");

      body.querySelectorAll("[data-dec]").forEach(function (decBtn) {
        decBtn.onclick = function () {
          var idx = Number(decBtn.getAttribute("data-dec"));
          if (!cart[idx]) return;
          if (cart[idx].qty > 1) {
            cart[idx].qty--;
          } else {
            cart.splice(idx, 1);
          }
          saveCartToStorage();
          updateCartBadge();
          renderCartDrawer();
          renderB3InlineCart();
        };
      });

      body.querySelectorAll("[data-inc]").forEach(function (incBtn) {
        incBtn.onclick = function () {
          var idx = Number(incBtn.getAttribute("data-inc"));
          if (!cart[idx]) return;
          cart[idx].qty++;
          saveCartToStorage();
          updateCartBadge();
          renderCartDrawer();
          renderB3InlineCart();
        };
      });

      var subtotal = getCartSubtotal();
      var fee = getDeliveryFee(subtotal);
      var total = subtotal + fee;

      var modeSelectorHTML = B.enableDelivery
        ? '<div class="delivery-toggle">' +
          '<button type="button" class="delivery-option ' + (deliveryMode === "pickup" ? "active" : "") + '" id="mode-pickup">' +
          escapeHTML(L.pickupLabel || "Ritiro") +
          "</button>" +
          '<button type="button" class="delivery-option ' + (deliveryMode === "delivery" ? "active" : "") + '" id="mode-delivery">' +
          escapeHTML(L.deliveryLabel || "Consegna") +
          "</button>" +
          "</div>"
        : '<div class="pickup-banner">' +
          escapeHTML(L.pickupBannerText || "Ritiro in Sede") +
          (B.pickupTimeEstimate ? " — " + escapeHTML(B.pickupTimeEstimate) : "") +
          "</div>";

      var addressInputHTML =
        B.enableDelivery && deliveryMode === "delivery"
          ? '<input type="text" class="drawer-input" id="ord-address" placeholder="' +
            escapeHTML(L.addressPlaceholder || "Indirizzo di consegna") +
            '" value="' +
            escapeHTML(orderMeta.address || "") +
            '">'
          : "";

      footer.innerHTML =
        modeSelectorHTML +
        '<input type="text" class="drawer-input" id="ord-name" placeholder="' +
        escapeHTML(L.customerNamePlaceholder || "Nome e Cognome") +
        '" value="' +
        escapeHTML(orderMeta.customerName || "") +
        '">' +
        addressInputHTML +
        '<input type="text" class="drawer-input" id="ord-notes" placeholder="' +
        escapeHTML(L.notesPlaceholder || "Note o preferenze...") +
        '" value="' +
        escapeHTML(orderMeta.notes || "") +
        '">' +
        '<div class="summary-row"><span>Subtotale</span><span>' + formatCurrency(subtotal) + "</span></div>" +
        (B.enableDelivery && deliveryMode === "delivery"
          ? '<div class="summary-row"><span>Consegna</span><span>' + (fee === 0 ? "Gratuita" : formatCurrency(fee)) + "</span></div>"
          : "") +
        '<div class="summary-total"><span>Totale stimato</span><span>' + formatCurrency(total) + "</span></div>" +
        '<button type="button" class="btn-whatsapp" id="send-wa-order">' +
        escapeHTML(L.whatsappBtnText || "Invia su WhatsApp") +
        "</button>";

      var nameInp = document.getElementById("ord-name");
      var addrInp = document.getElementById("ord-address");
      var notesInp = document.getElementById("ord-notes");

      if (nameInp) {
        nameInp.oninput = function () {
          orderMeta.customerName = nameInp.value;
          saveOrderMetaToStorage();
        };
      }
      if (addrInp) {
        addrInp.oninput = function () {
          orderMeta.address = addrInp.value;
          saveOrderMetaToStorage();
        };
      }
      if (notesInp) {
        notesInp.oninput = function () {
          orderMeta.notes = notesInp.value;
          saveOrderMetaToStorage();
        };
      }

      if (B.enableDelivery) {
        var pickupBtn = document.getElementById("mode-pickup");
        var deliveryBtn = document.getElementById("mode-delivery");
        if (pickupBtn) {
          pickupBtn.onclick = function () {
            deliveryMode = "pickup";
            saveOrderMetaToStorage();
            renderCartDrawer();
          };
        }
        if (deliveryBtn) {
          deliveryBtn.onclick = function () {
            deliveryMode = "delivery";
            saveOrderMetaToStorage();
            renderCartDrawer();
          };
        }
      }

      var sendBtn = document.getElementById("send-wa-order");
      if (sendBtn) {
        sendBtn.onclick = function () {
          var custName = (nameInp && nameInp.value ? nameInp.value : "").trim() || "Cliente";
          var custAddr = (addrInp && addrInp.value ? addrInp.value : "").trim();
          var custNotes = (notesInp && notesInp.value ? notesInp.value : "").trim();

          var lines = cart
            .map(function (it) {
              var lineTotal = Number(it.price || 0) * Number(it.qty || 0);
              return "• " + it.qty + "x " + it.name + (it.variant ? " (" + it.variant + ")" : "") + " — " + formatCurrency(lineTotal);
            })
            .join("\n");

          var modeLabel =
            B.enableDelivery && deliveryMode === "delivery"
              ? "Consegna (" + (custAddr || "indirizzo da concordare") + ")"
              : "Ritiro in sede";

          var message =
            "Ciao " +
            (B.name || "") +
            "!\nVorrei inviare questa richiesta dal sito:\n\n" +
            lines +
            "\n\nModalità: " +
            modeLabel +
            "\nNome: " +
            custName +
            (custNotes ? "\nNote: " + custNotes : "") +
            "\nTotale stimato: " +
            formatCurrency(total);

          var phoneDigits = String(B.whatsappNumber || "").replace(/\D+/g, "");
          var waUrl = "https://wa.me/" + encodeURIComponent(phoneDigits) + "?text=" + encodeURIComponent(message);
          window.open(waUrl, "_blank", "noopener,noreferrer");
        };
      }
    }

    // =========================================================================
    // 10. FOOTER
    // =========================================================================
    function renderFooter() {
      var footerEl = document.getElementById("site-footer");
      if (!footerEl) return;

      var hoursList = getHours();

      footerEl.innerHTML =
        '<div class="container">' +
        '<div class="footer-grid">' +
        '<div class="footer-brand-col">' +
        "<h4>" + escapeHTML(B.name || "") + "</h4>" +
        (B.tagline ? '<p class="footer-tagline">' + escapeHTML(B.tagline) + "</p>" : "") +
        '<p class="footer-contact">' +
        (B.address ? escapeHTML(B.address) + "<br>" : "") +
        (B.phoneDisplay ? "Tel: " + escapeHTML(B.phoneDisplay) : "") +
        "</p>" +
        "</div>" +
        '<div class="footer-nav-col">' +
        "<h4>Navigazione</h4>" +
        '<ul class="footer-links">' +
        '<li><a href="index.html">' + escapeHTML(L.navHome || "Home") + "</a></li>" +
        '<li><a href="catalogo.html">' + escapeHTML(L.navCatalog || "Catalogo") + "</a></li>" +
        '<li><a href="catalogo.html?section=offer">' + escapeHTML(L.navOffers || "Specialità") + "</a></li>" +
        '<li><a href="info.html">' + escapeHTML(L.navInfo || "Orari & Contatti") + "</a></li>" +
        "</ul>" +
        "</div>" +
        '<div class="footer-hours-col">' +
        "<h4>Orari</h4>" +
        '<ul class="footer-links footer-hours-list">' +
        hoursList
          .map(function (h) {
            return "<li><span>" + escapeHTML(h.day || "") + ":</span> <strong>" + escapeHTML(h.time || "") + "</strong></li>";
          })
          .join("") +
        "</ul>" +
        "</div>" +
        "</div>" +
        '<div class="footer-bottom">' +
        "<span>" + escapeHTML(L.footerNote || B.name || "") + "</span>" +
        "<span>Preset " + escapeHTML(PRESET) + "</span>" +
        "</div>" +
        "</div>";
    }

    // =========================================================================
    // 11. AVVIO APPLICAZIONE
    // =========================================================================
    function bootApp() {
      renderAnnouncementBar();
      renderHeader();
      renderHome();
      renderCatalog();
      renderProductDetail();
      renderInfoPage();
      renderFooter();
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", bootApp);
    } else {
      bootApp();
    }
  } catch (err) {
    renderFatalError(err);
  }
})();
