const WHATSAPP_NUMBER = "393331133348";

// Ogni piatto ha la sua fotografia reale specifica da Wikimedia Commons
const PRODUCTS = [
  {
    id: "arancino-ragu",
    category: "rosticceria",
    badge: "Più richiesto",
    name: "Arancino Siciliano al Ragù",
    desc: "Riso allo zafferano croccante fuori, ripieno classico di ragù lento di carne, piselli e cuore filante.",
    price: 3.50,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Arancini_Siciliani.jpg/800px-Arancini_Siciliani.jpg"
  },
  {
    id: "arancino-norma",
    category: "rosticceria",
    badge: "Vegetariano",
    name: "Arancino alla Norma",
    desc: "Salsa di pomodoro datterino, melanzane fritte dorate, basilico fresco e ricotta salata grattugiata.",
    price: 3.50,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Arancino_siciliano.jpg/800px-Arancino_siciliano.jpg"
  },
  {
    id: "panelle-crocche",
    category: "rosticceria",
    badge: "Street Food Palermo",
    name: "Porzione Panelle e Crocchè",
    desc: "Frittelle croccanti di farina di ceci con prezzemolo fresco e crocchè di patate profumati alla menta.",
    price: 5.50,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Panelle_e_crocch%C3%A8.jpg/800px-Panelle_e_crocch%C3%A8.jpg"
  },
  {
    id: "caponata-siciliana",
    category: "gastronomia",
    badge: "Ricetta Storica",
    name: "Caponata Siciliana (Porzione)",
    desc: "Melanzane, sedano croccante, olive verdi, capperi e pinoli in equilibrio agrodolce tradizionale.",
    price: 6.50,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Caponata_siciliana.jpg/800px-Caponata_siciliana.jpg"
  },
  {
    id: "pasta-alla-norma",
    category: "gastronomia",
    badge: "Primo Caldo",
    name: "Pasta alla Norma Catanese",
    desc: "Maccheroni trafilati al bronzo con pomodoro siciliano, melanzane fritte, basilico e ricotta salata.",
    price: 8.50,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Pasta_alla_Norma_%28Catania%29.jpg/800px-Pasta_alla_Norma_%28Catania%29.jpg"
  },
  {
    id: "parmigiana-melanzane",
    category: "gastronomia",
    badge: "Al Forno",
    name: "Parmigiana di Melanzane",
    desc: "Strati di melanzane dorate, sugo di pomodoro fresco, basilico, caciocavallo e mozzarella filante.",
    price: 7.50,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Parmigiana_di_melanzane.jpg/800px-Parmigiana_di_melanzane.jpg"
  },
  {
    id: "cannolo-siciliano",
    category: "dolci",
    badge: "Riempito al momento",
    name: "Cannolo Siciliano Artigianale",
    desc: "Scorza friabile dorata riempita espressa con crema di ricotta fresca di pecora, gocce di cioccolato e scorzetta d’arancia.",
    price: 3.50,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Cannoli_siciliani.jpg/800px-Cannoli_siciliani.jpg"
  },
  {
    id: "cassata-siciliana",
    category: "dolci",
    badge: "Pasticceria",
    name: "Fetta di Cassata Siciliana",
    desc: "Pan di Spagna soffice, crema dolce di ricotta di pecora, pasta reale al pistacchio e frutta candita.",
    price: 4.50,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Cassata_siciliana.jpg/800px-Cassata_siciliana.jpg"
  },
  {
    id: "granita-brioche",
    category: "dolci",
    badge: "Colazione & Merenda",
    name: "Granita Siciliana con Brioche col Tuppo",
    desc: "Granita artigianale (mandorla, pistacchio o limone) accompagnata dalla soffice brioche col tuppo.",
    price: 4.50,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Granita_e_brioche.jpg/800px-Granita_e_brioche.jpg"
  }
];

const FALLBACK_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
      <rect width="800" height="500" fill="#f5ede0"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#b93815" font-family="Georgia, serif" font-size="28">Sapori di Sicilia • Ferrara</text>
    </svg>`
  );

let cart = [];
let activeCategory = "all";
let searchQuery = "";

function formatEuro(num) {
  return "€ " + num.toFixed(2).replace(".", ",");
}

function renderProducts() {
  const grid = document.getElementById("productsGrid");
  if (!grid) return;

  const filtered = PRODUCTS.filter((p) => {
    const matchCat = activeCategory === "all" || p.category === activeCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchText =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q);
    return matchCat && matchText;
  });

  if (!filtered.length) {
    grid.innerHTML = `<p>Nessuna specialità trovata con questo filtro. Prova a cercare un altro piatto.</p>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (p) => `
      <article class="product-card">
        <div class="product-card__media">
          <img
            src="${p.image}"
            alt="${p.name}"
            loading="lazy"
            onerror="this.onerror=null;this.src='${FALLBACK_SVG}';"
          />
          <span class="product-card__badge">${p.badge}</span>
        </div>
        <div class="product-card__body">
          <div>
            <h3>${p.name}</h3>
            <p>${p.desc}</p>
          </div>
          <div class="product-card__foot">
            <span class="price">${formatEuro(p.price)}</span>
            <button type="button" class="add-btn" data-add="${p.id}">+ Aggiungi</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

function updateCartUI() {
  const countEl = document.getElementById("cartCount");
  const itemsEl = document.getElementById("cartItemsContainer");
  const totalEl = document.getElementById("cartTotalPrice");

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (countEl) countEl.textContent = String(totalQty);
  if (totalEl) totalEl.textContent = formatEuro(totalPrice);

  if (!itemsEl) return;
  if (!cart.length) {
    itemsEl.innerHTML = `<p style="color:#665c54;">Il tuo vassoio è ancora vuoto. Aggiungi arancini, primi piatti o cannoli dal menù.</p>`;
    return;
  }

  itemsEl.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <div>
          <strong>${item.name}</strong><br />
          <small>${formatEuro(item.price)} cad.</small>
        </div>
        <div class="qty-controls">
          <button type="button" class="qty-btn" data-dec="${item.id}">-</button>
          <strong>${item.qty}</strong>
          <button type="button" class="qty-btn" data-inc="${item.id}">+</button>
        </div>
      </div>
    `
    )
    .join("");
}

function openCart() {
  document.getElementById("cartDrawer").classList.add("open");
  document.getElementById("cartBackdrop").classList.add("open");
}

function closeCart() {
  document.getElementById("cartDrawer").classList.remove("open");
  document.getElementById("cartBackdrop").classList.remove("open");
}

document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  updateCartUI();

  document.getElementById("categoryTabs").addEventListener("click", (e) => {
    const btn = e.target.closest(".tab-btn");
    if (!btn) return;
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    renderProducts();
  });

  document.getElementById("searchInput").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderProducts();
  });

  document.getElementById("productsGrid").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add]");
    if (!btn) return;
    const prod = PRODUCTS.find((p) => p.id === btn.dataset.add);
    if (!prod) return;
    const existing = cart.find((c) => c.id === prod.id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...prod, qty: 1 });
    }
    updateCartUI();
    openCart();
  });

  document.getElementById("cartItemsContainer").addEventListener("click", (e) => {
    const inc = e.target.closest("[data-inc]");
    const dec = e.target.closest("[data-dec]");
    if (inc) {
      const item = cart.find((c) => c.id === inc.dataset.inc);
      if (item) item.qty += 1;
      updateCartUI();
    }
    if (dec) {
      const idx = cart.findIndex((c) => c.id === dec.dataset.dec);
      if (idx !== -1) {
        cart[idx].qty -= 1;
        if (cart[idx].qty <= 0) cart.splice(idx, 1);
      }
      updateCartUI();
    }
  });

  document.getElementById("openCartBtn").addEventListener("click", openCart);
  document.getElementById("openCartBtn2").addEventListener("click", openCart);
  document.getElementById("closeCartBtn").addEventListener("click", closeCart);
  document.getElementById("cartBackdrop").addEventListener("click", closeCart);

  document.getElementById("checkoutForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!cart.length) {
      alert("Aggiungi almeno un prodotto al vassoio prima di inviare l'ordine.");
      return;
    }
    const name = document.getElementById("customerName").value.trim();
    const pickup = document.getElementById("pickupTime").value.trim();
    const notes = document.getElementById("orderNotes").value.trim();
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    const lines = cart.map(
      (item) => `• ${item.qty}x ${item.name} (${formatEuro(item.price * item.qty)})`
    );

    const message = [
      `Buongiorno Sapori di Sicilia, vorrei prenotare da asporto:`,
      ...lines,
      `Totale indicativo: ${formatEuro(total)}`,
      `Nome: ${name}`,
      `Ritiro previsto: ${pickup}`,
      notes ? `Note: ${notes}` : ""
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener"
    );
  });
});
