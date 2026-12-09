(function () {
  function showFatalError(err) {
    console.error(err);
    document.body.innerHTML =
      '<div style="padding:28px;font-family:sans-serif;background:#fff1f2;color:#881337;border:2px solid #e11d48;margin:24px;border-radius:8px;">' +
      "<h2>Errore di caricamento</h2>" +
      "<pre style=\"white-space:pre-wrap;margin-top:10px;\">" +
      String(err && (err.stack || err.message || err)) +
      "</pre></div>";
  }

  try {
    if (typeof STORE_CONFIG === "undefined") {
      throw new Error("STORE_CONFIG non trovato: verifica che config.js sia presente e valido.");
    }

    var CFG = STORE_CONFIG;
    var B = CFG.business || {};
    var L = CFG.labels || {};

    if (CFG.preset) {
      document.body.setAttribute("data-preset", String(CFG.preset).trim());
    }
    if (B.name) {
      document.title = B.name + " — Catalogo & Ordini";
    }

    var CART_KEY = "store_cart_" + String(B.name || "default").replace(/[^a-zA-Z0-9_-]/g, "_").toLowerCase();
    var cart = [];
    try {
      cart = JSON.parse(localStorage.getItem(CART_KEY) || "[]") || [];
    } catch (e) {
      cart = [];
    }

    var deliveryMode = "pickup";
    var slideIndex = 0;
    var annIndex = 0;

    function fmtPrice(val) {
      var cur = B.currency || "EUR";
      var num = Number(val || 0);
      return cur + " " + num.toFixed(2).replace(".", ",");
    }

    function saveCart() {
      try {
        localStorage.setItem(CART_KEY, JSON.stringify(cart));
      } catch (e) {}
    }

    function getParam(k) {
      return new URLSearchParams(window.location.search).get(k);
    }

    function showToast(msg) {
      var t = document.querySelector(".toast");
      if (!t) {
        t = document.createElement("div");
        t.className = "toast";
        document.body.appendChild(t);
      }
      t.textContent = msg;
      t.classList.add("show");
      clearTimeout(t._timer);
      t._timer = setTimeout(function () {
        t.classList.remove("show");
      }, 2500);
    }

    function renderAnnouncementBar() {
      var bar = document.getElementById("announcement-bar");
      var list = Array.isArray(CFG.announcements) ? CFG.announcements : [];
      if (!bar || !list.length) return;

      function draw() {
        var item = list[annIndex % list.length];
        bar.innerHTML =
          '<button type="button" class="ann-btn" id="ann-prev" aria-label="Precedente">&lsaquo;</button>' +
          '<a href="' + (item.link || "info.html") + '">' + (item.text || "") + "</a>" +
          '<button type="button" class="ann-btn" id="ann-next" aria-label="Successivo">&rsaquo;</button>';
        var p = document.getElementById("ann-prev");
        var n = document.getElementById("ann-next");
        if (p) p.onclick = function () { annIndex = (annIndex - 1 + list.length) % list.length; draw(); };
        if (n) n.onclick = function () { annIndex = (annIndex + 1) % list.length; draw(); };
      }
      draw();
      if (list.length > 1) {
        setInterval(function () {
          annIndex = (annIndex + 1) % list.length;
          draw();
        }, 5000);
      }
    }

    function renderHeader() {
      var header = document.getElementById("site-header");
      if (!header) return;

      var activePage = location.pathname.split("/").pop() || "index.html";
      var cats = Array.isArray(CFG.categories) ? CFG.categories : [];

      var megaCols = cats.map(function (cat) {
        var subs = Array.isArray(cat.subcategories) ? cat.subcategories : [];
        return (
          '<div class="mega-col">' +
          '<h4><a href="catalogo.html?cat=' + encodeURIComponent(cat.id) + '">' + cat.name + "</a></h4>" +
          "<p>" + (cat.description || "") + "</p>" +
          '<ul class="mega-sublist">' +
          subs.map(function (sub) {
            return '<li><a href="catalogo.html?cat=' + encodeURIComponent(cat.id) + "&sub=" + encodeURIComponent(sub) + '">' + sub + "</a></li>";
          }).join("") +
          "</ul></div>"
        );
      }).join("");

      header.innerHTML =
        '<div class="header-main">' +
        '<a href="index.html" class="brand">' +
        '<span class="brand-title">' + (B.logoText || B.name || "STORE") + "</span>" +
        '<span class="brand-sub">' + (B.logoSub || "") + "</span>" +
        "</a>" +
        '<div class="search-wrapper">' +
        '<div class="search-input-box">' +
        "<span>&#128269;</span>" +
        '<input type="search" id="live-search-input" placeholder="' + (L.searchPlaceholder || "Cerca nel catalogo...") + '" autocomplete="off" />' +
        "</div>" +
        '<div class="live-search-results" id="live-search-results"></div>' +
        "</div>" +
        '<div class="header-actions">' +
        '<a href="info.html" class="icon-btn"><span>' + (L.navInfo || "Info") + "</span></a>" +
        '<button type="button" class="icon-btn cart-trigger" id="open-cart-btn">' +
        "<span>" + (L.cartButtonLabel || "Carrello") + "</span>" +
        '<span class="cart-badge" id="cart-count-badge">0</span>' +
        "</button>" +
        "</div></div>" +
        '<nav class="main-nav" aria-label="Menu principale"><ul class="nav-list">' +
        '<li><a href="index.html" class="nav-link ' + (activePage === "index.html" ? "active" : "") + '">' + (L.navHome || "Home") + "</a></li>" +
        '<li class="has-mega"><a href="catalogo.html" class="nav-link ' + (activePage === "catalogo.html" ? "active" : "") + '">' + (L.navCatalog || "Catalogo") + ' &#9662;</a>' +
        '<div class="mega-menu"><div class="mega-grid">' + megaCols + "</div></div></li>" +
        '<li><a href="catalogo.html?section=offer" class="nav-link">' + (L.navOffers || "Offerte") + "</a></li>" +
        '<li><a href="info.html" class="nav-link ' + (activePage === "info.html" ? "active" : "") + '">' + (L.navInfo || "Info") + "</a></li>" +
        "</ul></nav>";

      var openBtn = document.getElementById("open-cart-btn");
      if (openBtn) openBtn.onclick = openCartDrawer;
      initLiveSearch();
      updateCartBadge();
    }

    function initLiveSearch() {
      var input = document.getElementById("live-search-input");
      var box = document.getElementById("live-search-results");
      if (!input || !box) return;
      var prods = Array.isArray(CFG.products) ? CFG.products : [];

      input.addEventListener("input", function () {
        var q = input.value.trim().toLowerCase();
        if (!q) { box.classList.remove("open"); return; }

        var matches = prods.filter(function (p) {
          return String(p.name || "").toLowerCase().indexOf(q) !== -1 ||
            String(p.shortDesc || "").toLowerCase().indexOf(q) !== -1 ||
            String(p.subcategory || "").toLowerCase().indexOf(q) !== -1;
        }).slice(0, 6);

        if (!matches.length) {
          box.innerHTML = '<div class="search-group-title">Nessun risultato per "' + q + '"</div>';
        } else {
          box.innerHTML = '<div class="search-group-title">Risultati (' + matches.length + ")</div>" + matches.map(function (p) {
            var img = (Array.isArray(p.images) && p.images[0]) || "";
            return (
              '<a href="prodotto.html?id=' + encodeURIComponent(p.id) + '" class="search-item">' +
              '<img src="' + img + '" alt="' + p.name + '">' +
              '<div class="search-item-info"><div class="search-item-title">' + p.name + "</div>" +
              '<div class="search-item-meta">' + (p.subcategory || p.category || "") + "</div></div>" +
              '<div class="search-item-price">' + fmtPrice(p.price) + "</div></a>"
            );
          }).join("");
        }
        box.classList.add("open");
      });

      document.addEventListener("click", function (e) {
        if (!e.target.closest || !e.target.closest(".search-wrapper")) {
          box.classList.remove("open");
        }
      });
    }

    function createProductCard(p) {
      var cats = Array.isArray(CFG.categories) ? CFG.categories : [];
      var catObj = cats.find(function (c) { return c.id === p.category; });
      var variants = Array.isArray(p.variants) ? p.variants : [];
      var img = (Array.isArray(p.images) && p.images[0]) || "";

      var variantSelect = variants.length
        ? '<select class="variant-select" data-pid="' + p.id + '">' +
          variants.map(function (v, idx) {
            var d = Number(v.priceDelta || 0);
            var dTxt = d ? " (" + (d > 0 ? "+" : "") + fmtPrice(d) + ")" : "";
            return '<option value="' + idx + '">' + v.name + dTxt + "</option>";
          }).join("") +
          "</select>"
        : "";

      return (
        '<article class="product-card">' +
        '<a href="prodotto.html?id=' + encodeURIComponent(p.id) + '" class="product-media">' +
        (p.badge ? '<span class="product-badge ' + (p.section === "offer" ? "offer" : "") + '">' + p.badge + "</span>" : "") +
        '<img src="' + img + '" alt="' + p.name + '" loading="lazy">' +
        "</a>" +
        '<div class="product-body">' +
        '<div class="product-cat">' + (catObj ? catObj.name : (p.category || "")) + "</div>" +
        '<h3 class="product-title"><a href="prodotto.html?id=' + encodeURIComponent(p.id) + '">' + p.name + "</a></h3>" +
        '<p class="product-desc">' + (p.shortDesc || "") + "</p>" +
        variantSelect +
        '<div class="product-footer"><div class="price-box">' +
        '<span class="price-current" data-price-pid="' + p.id + '">' + fmtPrice(p.price) + "</span>" +
        (p.oldPrice ? '<span class="price-old">' + fmtPrice(p.oldPrice) + "</span>" : "") +
        "</div>" +
        '<button type="button" class="add-btn" data-add-pid="' + p.id + '">' + (L.addBtnText || "+ Aggiungi") + "</button>" +
        "</div></div></article>"
      );
    }

    function bindProductCards(root) {
      var scope = root || document;
      var prods = Array.isArray(CFG.products) ? CFG.products : [];

      scope.querySelectorAll(".variant-select").forEach(function (sel) {
        sel.addEventListener("change", function () {
          var pid = sel.getAttribute("data-pid");
          var prod = prods.find(function (x) { return x.id === pid; });
          if (!prod || !Array.isArray(prod.variants)) return;
          var v = prod.variants[Number(sel.value)] || { priceDelta: 0 };
          var priceEl = scope.querySelector('[data-price-pid="' + pid + '"]');
          if (priceEl) priceEl.textContent = fmtPrice(Number(prod.price || 0) + Number(v.priceDelta || 0));
        });
      });

      scope.querySelectorAll("[data-add-pid]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var pid = btn.getAttribute("data-add-pid");
          var prod = prods.find(function (x) { return x.id === pid; });
          if (!prod) return;
          var sel = scope.querySelector('.variant-select[data-pid="' + pid + '"]');
          var vIdx = sel ? Number(sel.value) : 0;
          var variant = (Array.isArray(prod.variants) && prod.variants[vIdx]) ? prod.variants[vIdx] : null;
          addToCart(prod, variant, 1);
        });
      });
    }

    function renderHome() {
      var heroEl = document.getElementById("hero-section");
      var slidesData = Array.isArray(CFG.heroSlides) ? CFG.heroSlides : [];
      if (heroEl && slidesData.length) {
        heroEl.innerHTML =
          slidesData.map(function (s, i) {
            return (
              '<div class="hero-slide ' + (i === 0 ? "active" : "") + '">' +
              '<img class="hero-bg" src="' + (s.image || "") + '" alt="' + (s.title || "") + '">' +
              '<div class="hero-overlay"></div>' +
              '<div class="hero-content"><div class="hero-inner">' +
              (s.badge ? '<span class="hero-badge">' + s.badge + "</span>" : "") +
              '<h1 class="hero-title">' + (s.title || "") + "</h1>" +
              '<p class="hero-subtitle">' + (s.subtitle || "") + "</p>" +
              '<div class="hero-cta-group">' +
              (s.ctaText ? '<a href="' + (s.ctaLink || "catalogo.html") + '" class="btn btn-primary">' + s.ctaText + "</a>" : "") +
              (s.secondaryText ? '<a href="' + (s.secondaryLink || "info.html") + '" class="btn btn-outline-light">' + s.secondaryText + "</a>" : "") +
              "</div></div></div></div>"
            );
          }).join("") +
          (slidesData.length > 1
            ? '<div class="hero-controls">' + slidesData.map(function (_, i) {
                return '<button type="button" class="hero-dot ' + (i === 0 ? "active" : "") + '" data-slide="' + i + '"></button>';
              }).join("") + "</div>"
            : "");

        var slides = heroEl.querySelectorAll(".hero-slide");
        var dots = heroEl.querySelectorAll(".hero-dot");
        function goSlide(idx) {
          slideIndex = (idx + slides.length) % slides.length;
          slides.forEach(function (el, k) { el.classList.toggle("active", k === slideIndex); });
          dots.forEach(function (el, k) { el.classList.toggle("active", k === slideIndex); });
        }
        dots.forEach(function (d) {
          d.onclick = function () { goSlide(Number(d.getAttribute("data-slide"))); };
        });
        if (slides.length > 1) {
          setInterval(function () { goSlide(slideIndex + 1); }, 6500);
        }
      }

      var catStrip = document.getElementById("categories-strip");
      var cats = Array.isArray(CFG.categories) ? CFG.categories : [];
      if (catStrip && cats.length) {
        catStrip.innerHTML = cats.map(function (c) {
          return (
            '<a href="catalogo.html?cat=' + encodeURIComponent(c.id) + '" class="cat-pill-card">' +
            "<div><h3>" + c.name + "</h3><p>" + (c.description || "") + "</p></div>" +
            '<span class="cat-pill-link">Scopri &rarr;</span></a>'
          );
        }).join("");
      }

      var HS = CFG.homeSections || {};
      var prods = Array.isArray(CFG.products) ? CFG.products : [];

      function fillSection(secId, kicker, title, cta, ctaLink, filterFn) {
        var box = document.getElementById(secId);
        if (!box) return;
        var items = prods.filter(filterFn).slice(0, 4);
        if (!items.length) { box.style.display = "none"; return; }
        box.innerHTML =
          '<div class="container"><div class="section-header">' +
          '<div><div class="section-kicker">' + (kicker || "") + '</div><h2 class="section-title">' + (title || "") + "</h2></div>" +
          '<a href="' + (ctaLink || "catalogo.html") + '" class="btn btn-outline">' + (cta || "Vedi tutto") + "</a>" +
          '</div><div class="products-grid">' + items.map(createProductCard).join("") + "</div></div>";
        bindProductCards(box);
      }

      fillSection("section-bestsellers", HS.bestKicker, HS.bestTitle, HS.bestCta, "catalogo.html", function (p) { return p.section === "bestseller"; });
      fillSection("section-novelty", HS.novKicker, HS.novTitle, HS.novCta, "catalogo.html", function (p) { return p.section === "novelty"; });
      fillSection("section-offers", HS.offKicker, HS.offTitle, HS.offCta, "catalogo.html?section=offer", function (p) { return p.section === "offer"; });
    }

    function renderCatalog() {
      var grid = document.getElementById("catalog-grid");
      var sidebar = document.getElementById("catalog-sidebar");
      if (!grid || !sidebar) return;

      var titleEl = document.getElementById("catalog-page-title");
      var kickerEl = document.getElementById("catalog-page-kicker");
      if (titleEl && L.catalogTitle) titleEl.textContent = L.catalogTitle;
      if (kickerEl && L.catalogKicker) kickerEl.textContent = L.catalogKicker;

      var activeCat = getParam("cat") || "all";
      var activeSection = getParam("section") || "all";
      var cats = Array.isArray(CFG.categories) ? CFG.categories : [];
      var prods = Array.isArray(CFG.products) ? CFG.products : [];

      function draw() {
        sidebar.innerHTML =
          '<div class="filter-group"><h4>Categorie</h4>' +
          '<button type="button" class="filter-chip ' + (activeCat === "all" ? "active" : "") + '" data-cat="all">Tutti i prodotti</button>' +
          cats.map(function (c) {
            return '<button type="button" class="filter-chip ' + (activeCat === c.id ? "active" : "") + '" data-cat="' + c.id + '">' + c.name + "</button>";
          }).join("") +
          '</div><div class="filter-group"><h4>Selezione</h4>' +
          '<button type="button" class="filter-chip ' + (activeSection === "all" ? "active" : "") + '" data-sec="all">Tutto il catalogo</button>' +
          '<button type="button" class="filter-chip ' + (activeSection === "offer" ? "active" : "") + '" data-sec="offer">' + (L.navOffers || "Offerte") + "</button>" +
          "</div>";

        sidebar.querySelectorAll("[data-cat]").forEach(function (b) {
          b.onclick = function () { activeCat = b.getAttribute("data-cat"); draw(); };
        });
        sidebar.querySelectorAll("[data-sec]").forEach(function (b) {
          b.onclick = function () { activeSection = b.getAttribute("data-sec"); draw(); };
        });

        var filtered = prods.filter(function (p) {
          return (activeCat === "all" || p.category === activeCat) &&
            (activeSection === "all" || p.section === activeSection);
        });

        grid.innerHTML = filtered.length
          ? filtered.map(createProductCard).join("")
          : "<p>Nessun prodotto trovato.</p>";
        bindProductCards(grid);
      }

      draw();
    }

    function renderProductDetail() {
      var wrap = document.getElementById("product-detail-container");
      var prods = Array.isArray(CFG.products) ? CFG.products : [];
      if (!wrap || !prods.length) return;

      var id = getParam("id") || prods[0].id;
      var prod = prods.find(function (p) { return p.id === id; }) || prods[0];
      var qty = 1;
      var selectedVariantIdx = 0;
      var imgs = Array.isArray(prod.images) ? prod.images : [];
      var variants = Array.isArray(prod.variants) ? prod.variants : [];

      function getUnitPrice() {
        var delta = (variants[selectedVariantIdx] && variants[selectedVariantIdx].priceDelta) || 0;
        return Number(prod.price || 0) + Number(delta);
      }

      wrap.innerHTML =
        '<div class="product-detail-grid"><div>' +
        '<div class="gallery-main"><img id="detail-main-img" src="' + (imgs[0] || "") + '" alt="' + prod.name + '"></div>' +
        (imgs.length > 1
          ? '<div class="gallery-thumbs">' + imgs.map(function (src, i) {
              return '<button type="button" class="thumb-btn ' + (i === 0 ? "active" : "") + '" data-img="' + src + '"><img src="' + src + '" alt=""></button>';
            }).join("") + "</div>"
          : "") +
        '</div><div><div class="section-kicker">' + (prod.subcategory || prod.category || "") + "</div>" +
        '<h1 class="section-title" style="margin-bottom:12px;">' + prod.name + "</h1>" +
        '<div class="price-box" style="margin-bottom:18px;"><span class="price-current" id="detail-price" style="font-size:1.65rem;">' + fmtPrice(getUnitPrice()) + "</span></div>" +
        '<p style="color:var(--text-muted);margin-bottom:22px;">' + (prod.fullDesc || prod.shortDesc || "") + "</p>" +
        (variants.length
          ? '<div style="margin-bottom:20px;"><label style="display:block;font-weight:700;font-size:0.88rem;margin-bottom:6px;">' + (prod.variantsLabel || "Opzione") + "</label>" +
            '<select class="variant-select" id="detail-variant-select">' +
            variants.map(function (v, i) {
              var d = Number(v.priceDelta || 0);
              return '<option value="' + i + '">' + v.name + (d ? " (" + (d > 0 ? "+" : "") + fmtPrice(d) + ")" : "") + "</option>";
            }).join("") +
            "</select></div>"
          : "") +
        '<div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap;">' +
        '<div class="qty-stepper"><button type="button" id="qty-minus">&minus;</button><span id="qty-val">1</span><button type="button" id="qty-plus">+</button></div>' +
        '<button type="button" class="btn btn-primary" id="detail-add-btn">' + (L.detailAddBtnText || "Aggiungi") + "</button>" +
        "</div></div></div>";

      wrap.querySelectorAll(".thumb-btn").forEach(function (b) {
        b.onclick = function () {
          document.getElementById("detail-main-img").src = b.getAttribute("data-img");
          wrap.querySelectorAll(".thumb-btn").forEach(function (x) { x.classList.remove("active"); });
          b.classList.add("active");
        };
      });

      var vSel = document.getElementById("detail-variant-select");
      if (vSel) {
        vSel.onchange = function () {
          selectedVariantIdx = Number(vSel.value);
          document.getElementById("detail-price").textContent = fmtPrice(getUnitPrice());
        };
      }

      document.getElementById("qty-minus").onclick = function () { if (qty > 1) { qty--; document.getElementById("qty-val").textContent = qty; } };
      document.getElementById("qty-plus").onclick = function () { qty++; document.getElementById("qty-val").textContent = qty; };
      document.getElementById("detail-add-btn").onclick = function () {
        addToCart(prod, variants[selectedVariantIdx] || null, qty);
      };
    }

    function renderInfoPage() {
      var wrap = document.getElementById("info-page-content");
      if (!wrap) return;
      var hours = Array.isArray(CFG.hours) ? CFG.hours : [];
      wrap.innerHTML =
        '<div class="page-banner"><div class="container"><div class="section-kicker">' + (L.infoKicker || "") + '</div><h1 class="section-title">' + (L.infoTitle || "Info") + "</h1></div></div>" +
        '<div class="container" style="padding:44px 20px;display:grid;grid-template-columns:1fr 1fr;gap:32px;">' +
        '<div style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-md);padding:28px;">' +
        '<h3 style="margin-bottom:14px;">' + (B.name || "") + "</h3>" +
        "<p><strong>Indirizzo:</strong> " + (B.address || "") + "</p>" +
        "<p style=\"margin:10px 0 18px;\"><strong>Telefono:</strong> " + (B.phoneDisplay || "") + "</p>" +
        '<div style="background:var(--bg-subtle);padding:16px;border-radius:var(--radius-sm);margin-bottom:22px;">' +
        "<strong>" + (L.infoServiceBoxTitle || "") + "</strong>" +
        '<p style="font-size:0.9rem;color:var(--text-muted);margin-top:6px;">' + (B.serviceInfoText || "") + "</p></div>" +
        '<ul style="list-style:none;display:flex;flex-direction:column;gap:8px;">' +
        hours.map(function (h) {
          return '<li style="display:flex;justify-content:space-between;border-bottom:1px solid var(--border);padding-bottom:6px;"><span>' + h.day + "</span><strong>" + h.time + "</strong></li>";
        }).join("") +
        '</ul></div><div style="border-radius:var(--radius-md);overflow:hidden;border:1px solid var(--border);min-height:360px;">' +
        '<iframe src="' + (B.mapsEmbedUrl || "") + '" width="100%" height="100%" style="border:0;min-height:360px;" loading="lazy"></iframe></div></div>';
    }

    function addToCart(prod, variant, qty) {
      var unitPrice = Number(prod.price || 0) + Number((variant && variant.priceDelta) || 0);
      var key = prod.id + "::" + ((variant && variant.name) || "base");
      var existing = cart.find(function (i) { return i.key === key; });
      if (existing) existing.qty += qty;
      else cart.push({ key: key, id: prod.id, name: prod.name, variant: (variant && variant.name) || "", price: unitPrice, image: (prod.images && prod.images[0]) || "", qty: qty });
      saveCart();
      updateCartBadge();
      renderCartDrawer();
      showToast("Aggiunto: " + prod.name);
    }

    function updateCartBadge() {
      var badge = document.getElementById("cart-count-badge");
      if (badge) badge.textContent = cart.reduce(function (s, i) { return s + i.qty; }, 0);
    }

    function ensureDrawerDOM() {
      if (document.getElementById("cart-drawer")) return;
      document.body.insertAdjacentHTML(
        "beforeend",
        '<div class="drawer-backdrop" id="drawer-backdrop"></div>' +
        '<aside class="cart-drawer" id="cart-drawer">' +
        '<div class="drawer-header"><strong>' + (L.drawerTitle || "Ordine") + '</strong><button type="button" class="close-drawer" id="close-cart-btn">&times;</button></div>' +
        '<div class="drawer-body" id="cart-drawer-body"></div>' +
        '<div class="drawer-footer" id="cart-drawer-footer"></div></aside>'
      );
      document.getElementById("drawer-backdrop").onclick = closeCartDrawer;
      document.getElementById("close-cart-btn").onclick = closeCartDrawer;
    }

    function openCartDrawer() {
      ensureDrawerDOM();
      renderCartDrawer();
      document.getElementById("drawer-backdrop").classList.add("open");
      document.getElementById("cart-drawer").classList.add("open");
    }

    function closeCartDrawer() {
      var bd = document.getElementById("drawer-backdrop");
      var dr = document.getElementById("cart-drawer");
      if (bd) bd.classList.remove("open");
      if (dr) dr.classList.remove("open");
    }

    function renderCartDrawer() {
      ensureDrawerDOM();
      var body = document.getElementById("cart-drawer-body");
      var footer = document.getElementById("cart-drawer-footer");
      if (!cart.length) {
        body.innerHTML = '<div style="text-align:center;padding:48px 12px;"><h3>' + (L.emptyCartTitle || "Vuoto") + '</h3><p style="color:var(--text-muted);margin-top:8px;">' + (L.emptyCartSub || "") + "</p></div>";
        footer.innerHTML = "";
        return;
      }

      body.innerHTML = cart.map(function (item, idx) {
        return (
          '<div class="cart-item"><img src="' + item.image + '" alt="' + item.name + '">' +
          '<div class="cart-item-details"><div style="font-weight:700;font-size:0.92rem;">' + item.name + "</div>" +
          (item.variant ? '<div style="font-size:0.78rem;color:var(--text-muted);">' + item.variant + "</div>" : "") +
          '<div class="cart-item-controls"><div class="mini-qty"><button type="button" data-dec="' + idx + '">&minus;</button><span>' + item.qty + '</span><button type="button" data-inc="' + idx + '">+</button></div>' +
          "<strong>" + fmtPrice(item.price * item.qty) + "</strong></div></div></div>"
        );
      }).join("");

      body.querySelectorAll("[data-dec]").forEach(function (b) {
        b.onclick = function () {
          var i = Number(b.getAttribute("data-dec"));
          if (cart[i].qty > 1) cart[i].qty--;
          else cart.splice(i, 1);
          saveCart(); updateCartBadge(); renderCartDrawer();
        };
      });
      body.querySelectorAll("[data-inc]").forEach(function (b) {
        b.onclick = function () {
          cart[Number(b.getAttribute("data-inc"))].qty++;
          saveCart(); updateCartBadge(); renderCartDrawer();
        };
      });

      var subtotal = cart.reduce(function (s, i) { return s + i.price * i.qty; }, 0);
      var fee = (B.enableDelivery && deliveryMode === "delivery" && subtotal < Number(B.freeDeliveryThreshold || 9999)) ? Number(B.deliveryFee || 0) : 0;
      var total = subtotal + fee;

      footer.innerHTML =
        (B.enableDelivery
          ? '<div class="delivery-toggle"><button type="button" class="delivery-option ' + (deliveryMode === "pickup" ? "active" : "") + '" id="mode-pickup">' + (L.pickupLabel || "Ritiro") + '</button><button type="button" class="delivery-option ' + (deliveryMode === "delivery" ? "active" : "") + '" id="mode-delivery">' + (L.deliveryLabel || "Consegna") + "</button></div>"
          : '<div style="font-size:0.84rem;font-weight:700;margin-bottom:10px;">' + (L.pickupBannerText || "Ritiro in negozio") + "</div>") +
        '<input class="drawer-input" id="ord-name" placeholder="' + (L.customerNamePlaceholder || "Nome") + '">' +
        (B.enableDelivery && deliveryMode === "delivery" ? '<input class="drawer-input" id="ord-address" placeholder="' + (L.addressPlaceholder || "Indirizzo") + '">' : "") +
        '<input class="drawer-input" id="ord-notes" placeholder="' + (L.notesPlaceholder || "Note") + '">' +
        '<div class="summary-row"><span>Subtotale</span><span>' + fmtPrice(subtotal) + "</span></div>" +
        '<div class="summary-total"><span>Totale stimato</span><span>' + fmtPrice(total) + "</span></div>" +
        '<button type="button" class="btn-whatsapp" id="send-wa-order">' + (L.whatsappBtnText || "Invia su WhatsApp") + "</button>";

      if (B.enableDelivery) {
        document.getElementById("mode-pickup").onclick = function () { deliveryMode = "pickup"; renderCartDrawer(); };
        document.getElementById("mode-delivery").onclick = function () { deliveryMode = "delivery"; renderCartDrawer(); };
      }

      document.getElementById("send-wa-order").onclick = function () {
        var custName = (document.getElementById("ord-name").value || "").trim() || "Cliente";
        var custAddr = (document.getElementById("ord-address") ? document.getElementById("ord-address").value : "").trim();
        var custNotes = (document.getElementById("ord-notes").value || "").trim();
        var lines = cart.map(function (i) {
          return "- " + i.qty + "x " + i.name + (i.variant ? " (" + i.variant + ")" : "") + " = " + fmtPrice(i.price * i.qty);
        }).join("\n");
        var modeTxt = (B.enableDelivery && deliveryMode === "delivery") ? "Consegna (" + (custAddr || "da indicare") + ")" : "Ritiro in negozio";
        var msg = "Ciao " + (B.name || "") + "!\n\n" + lines + "\n\nModalita: " + modeTxt + "\nNome: " + custName + (custNotes ? "\nNote: " + custNotes : "") + "\nTotale: " + fmtPrice(total);
        window.open("https://wa.me/" + (B.whatsappNumber || "") + "?text=" + encodeURIComponent(msg), "_blank");
      };
    }

    function renderFooter() {
      var f = document.getElementById("site-footer");
      if (!f) return;
      var hours = Array.isArray(CFG.hours) ? CFG.hours : [];
      f.innerHTML =
        '<div class="container"><div class="footer-grid">' +
        "<div><h4>" + (B.name || "") + '</h4><p style="font-size:0.9rem;margin-bottom:12px;">' + (B.tagline || "") + '</p><p style="font-size:0.86rem;">' + (B.address || "") + "<br>" + (B.phoneDisplay || "") + "</p></div>" +
        '<div><h4>Navigazione</h4><ul class="footer-links">' +
        '<li><a href="index.html">' + (L.navHome || "Home") + "</a></li>" +
        '<li><a href="catalogo.html">' + (L.navCatalog || "Catalogo") + "</a></li>" +
        '<li><a href="info.html">' + (L.navInfo || "Info") + "</a></li></ul></div>" +
        '<div><h4>Orari</h4><ul class="footer-links">' +
        hours.map(function (h) { return "<li>" + h.day + ": " + h.time + "</li>"; }).join("") +
        '</ul></div></div><div class="footer-bottom"><span>' + (L.footerNote || B.name || "") + "</span><span>Anteprima Web</span></div></div>";
    }

    document.addEventListener("DOMContentLoaded", function () {
      renderAnnouncementBar();
      renderHeader();
      renderHome();
      renderCatalog();
      renderProductDetail();
      renderInfoPage();
      renderFooter();
    });
  } catch (err) {
    showFatalError(err);
  }
})();