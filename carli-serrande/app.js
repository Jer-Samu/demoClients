const WHATSAPP_NUMBER = "39336903131";

const SERVICES = [
  {
    code: "01",
    category: "serrande",
    tag: "Serrande & Negozi",
    title: "Serrande Avvolgibili su Misura",
    desc: "Fornitura e posa di serrande cieche in acciaio zincato, microforate per vetrine commerciali e coibentate ad alto isolamento."
  },
  {
    code: "02",
    category: "serrande",
    tag: "Garage & Box",
    title: "Porte Basculanti e Sezionali",
    desc: "Installazione e sostituzione di basculanti a contrappesi o molle, portoni sezionali coibentati e porte pedonali integrate."
  },
  {
    code: "03",
    category: "serrande",
    tag: "Pronto Intervento",
    title: "Riparazione Urgente e Sblocco",
    desc: "Intervento rapido su serrande bloccate, fuori guida, molle spezzate, rulli danneggiati e serrature forzate."
  },
  {
    code: "04",
    category: "automazioni",
    tag: "Automazione",
    title: "Motorizzazione Serrande Manuali",
    desc: "Trasformazione di serrande e basculanti esistenti in chiusure motorizzate con selettore a chiave, radiocomandi e sblocco esterno."
  },
  {
    code: "05",
    category: "sicurezza",
    tag: "Sicurezza Passiva",
    title: "Inferriate, Grate e Cancelli",
    desc: "Realizzazione in carpenteria metallica di inferriate apribili o fisse, cancelli carrai e pedonali predisposti per automazione."
  },
  {
    code: "06",
    category: "automazioni",
    tag: "Condomini & Aziende",
    title: "Manutenzione e Messa a Norma",
    desc: "Controllo periodico organi meccanici, installazione fotocellule, coste sensibili e adeguamento dispositivi di sicurezza."
  }
];

function createServiceCard(item) {
  return `
    <article class="service-card">
      <div>
        <div class="service-card__top">
          <span class="service-card__code">${item.code}</span>
          <span class="service-card__tag">${item.tag}</span>
        </div>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      </div>
      <a href="#preventivo" class="service-card__cta" data-route="preventivo" data-prefill="${item.title}">
        Richiedi preventivo per questo servizio →
      </a>
    </article>
  `;
}

function renderServices(filter = "all") {
  const homePreview = document.getElementById("homeServicesPreview");
  const allGrid = document.getElementById("allServicesGrid");

  if (homePreview) {
    homePreview.innerHTML = SERVICES.slice(0, 3).map(createServiceCard).join("");
  }

  if (allGrid) {
    const filtered = filter === "all"
      ? SERVICES
      : SERVICES.filter((s) => s.category === filter);
    allGrid.innerHTML = filtered.map(createServiceCard).join("");
  }
}

function switchPage(routeName, prefillWork = "") {
  const pages = document.querySelectorAll(".page-view");
  const navLinks = document.querySelectorAll(".nav-link");
  const targetId = `page-${routeName}`;

  pages.forEach((p) => p.classList.toggle("active", p.id === targetId));
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.dataset.route === routeName);
  });

  const mainNav = document.getElementById("mainNav");
  const navToggle = document.getElementById("navToggle");
  if (mainNav && mainNav.classList.contains("open")) {
    mainNav.classList.remove("open");
    if (navToggle) navToggle.setAttribute("aria-expanded", "false");
  }

  if (prefillWork) {
    const notes = document.getElementById("workNotes");
    if (notes && !notes.value) {
      notes.value = `Richiesta relativa a: ${prefillWork}. `;
    }
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("DOMContentLoaded", () => {
  renderServices();

  document.body.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-route]");
    if (!trigger) return;
    e.preventDefault();
    const route = trigger.dataset.route;
    const prefill = trigger.dataset.prefill || "";
    history.replaceState(null, "", `#${route}`);
    switchPage(route, prefill);
  });

  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const filterBar = document.getElementById("serviceFilters");
  if (filterBar) {
    filterBar.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      filterBar.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderServices(btn.dataset.filter);
    });
  }

  const form = document.getElementById("whatsappQuoteForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("clientName").value.trim();
      const zone = document.getElementById("clientZone").value.trim();
      const work = document.getElementById("workType").value;
      const urgency = document.getElementById("urgencyLevel").value;
      const notes = document.getElementById("workNotes").value.trim();

      const text = [
        `Buongiorno Carli Serrande, richiedo un preventivo / intervento:`,
        `• Nome/Azienda: ${name}`,
        `• Zona: ${zone}`,
        `• Intervento: ${work}`,
        `• Urgenza: ${urgency}`,
        notes ? `• Dettagli: ${notes}` : ""
      ].filter(Boolean).join("\n");

      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
      window.open(waUrl, "_blank", "noopener");
    });
  }

  const initialHash = window.location.hash.replace("#", "");
  if (["home", "servizi", "azienda", "preventivo"].includes(initialHash)) {
    switchPage(initialHash);
  }
});
