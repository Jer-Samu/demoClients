const STORE_CONFIG = {
  preset: "B1",
  business: {
    name: "CONI Caffetteria Pasticceria",
    logoText: "CONI",
    logoSub: "CAFFETTERIA · PASTICCERIA · BONDENO",
    tagline: "Colazioni, pasticceria artigianale, torte su ordinazione e aperitivi a Bondeno (FE). 261 recensioni su Google.",
    phoneDisplay: "320 230 7019",
    whatsappNumber: "393202307019",
    address: "Viale della Repubblica 23/F — 44012 Bondeno (FE)",
    mapsEmbedUrl: "https://www.google.com/maps?q=Viale+della+Repubblica+23+44012+Bondeno+FE&output=embed",
    currency: "€",
    enableDelivery: false,
    pickupTimeEstimate: "Ritiro al banco in Viale della Repubblica 23/F",
    serviceInfoText: "Aperti tutti i giorni dalle 05:00 del mattino (Lunedì 05:00–14:00, Martedì–Domenica 05:00–21:00). Prenota in anticipo cabaret di pasticceria, torte personalizzate e dolci delle feste per ritirarli senza coda."
  },

  labels: {
    searchPlaceholder: "Cerca torte, cabaret di paste, brioches, salatini...",
    cartButtonLabel: "Prenota",
    navHome: "Home",
    navCatalog: "Pasticceria & Torte",
    navOffers: "Dolci delle Feste",
    navInfo: "Orari & Dove Siamo",
    drawerTitle: "La tua Prenotazione",
    pickupBannerText: "Ritiro in Pasticceria",
    customerNamePlaceholder: "Il tuo Nome e Cognome",
    notesPlaceholder: "Giorno e ora di ritiro, scritta sulla torta o gusti preferiti...",
    whatsappBtnText: "Invia Prenotazione su WhatsApp",
    addBtnText: "+ Prenota",
    detailAddBtnText: "Aggiungi alla Prenotazione",
    emptyCartTitle: "Nessun dolce selezionato",
    emptyCartSub: "Scegli torte, cabaret di pasticceria o salatini dal catalogo per prenotare il ritiro.",
    catalogKicker: "Produzione Artigianale Giornaliera",
    catalogTitle: "Pasticceria Dolce, Salata & Torte su Ordinazione",
    infoKicker: "Ti aspettiamo dalle 05:00",
    infoTitle: "Orari & Dove Siamo",
    infoServiceBoxTitle: "🥐 Caffetteria, Pasticceria & Prenotazioni",
    footerServiceLink: "Come prenotare torte e cabaret",
    footerNote: "CONI Caffetteria Pasticceria — Viale della Repubblica 23/F, Bondeno (FE)."
  },

  homeSections: {
    bestKicker: "I Più Scelti a Bondeno",
    bestTitle: "Cabaret di Pasticceria & Torte",
    bestCta: "Vedi tutto il catalogo →",
    novKicker: "Dal Laboratorio",
    novTitle: "Pasticceria Salata & Rinfreschi",
    novCta: "Vedi il salato →",
    offKicker: "Occasioni & Ricorrenze",
    offTitle: "Dolci delle Feste & Confezioni Regalo",
    offCta: "Scopri tutte le proposte →"
  },

  announcements: [
    { text: "🥐 Aperti tutti i giorni dalle 05:00 — Viale della Repubblica 23/F, Bondeno", link: "info.html" },
    { text: "🎂 Prenota la tua torta o il cabaret della domenica direttamente su WhatsApp", link: "catalogo.html" },
    { text: "⭐ Valutazione 4.6/5 su oltre 260 recensioni a Bondeno", link: "catalogo.html" }
  ],

  heroSlides: [
    {
      badge: "261 RECENSIONI · BONDENO (FE)",
      title: "Colazioni fragranti, pasticceria artigianale e torte su misura.",
      subtitle: "Dalle 05:00 del mattino in Viale della Repubblica 23/F: sfoglia le nostre proposte e prenota in anticipo cabaret di paste, torte e rinfreschi su WhatsApp.",
      ctaText: "Sfoglia Pasticceria & Torte →",
      ctaLink: "catalogo.html",
      secondaryText: "Orari & Mappa",
      secondaryLink: "info.html",
      image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1400&q=80"
    },
    {
      badge: "PER COMPLEANNI, FESTE E RICORRENZE",
      title: "Torte artigianali personalizzate pronte all'ora che vuoi tu.",
      subtitle: "Millefoglie, crostate di frutta fresca, semifreddi e pasticceria mignon preparati con cura dal nostro laboratorio.",
      ctaText: "Vedi Torte su Ordinazione →",
      ctaLink: "catalogo.html?cat=torte",
      secondaryText: "Contattaci",
      secondaryLink: "info.html",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1400&q=80"
    }
  ],

  categories: [
    {
      id: "torte",
      name: "Torte su Ordinazione",
      description: "Classiche, moderne e personalizzate per ogni ricorrenza.",
      subcategories: ["Millefoglie & Crema", "Cioccolato & Semifreddi", "Crostate di Frutta"]
    },
    {
      id: "mignon",
      name: "Pasticceria Mignon & Cabaret",
      description: "Bignè, cannoli, tartellette e pasticcini freschi assortiti.",
      subcategories: ["Cabaret Misti", "Pasticceria Secca"]
    },
    {
      id: "salato",
      name: "Pasticceria Salata & Aperitivi",
      description: "Salatini sfogliati, pizzette, tramezzini e vassoi per feste.",
      subcategories: ["Vassoi Salati", "Aperitivo & Rinfreschi"]
    },
    {
      id: "feste",
      name: "Dolci delle Feste",
      description: "Lievitati artigianali, confezioni regalo e specialità stagionali.",
      subcategories: ["Lievitati", "Idee Regalo"]
    }
  ],

  products: [
    {
      id: "cabaret-mignon",
      category: "mignon",
      subcategory: "Cabaret Misti",
      section: "bestseller",
      badge: "Più Prenotato",
      name: "Cabaret di Pasticceria Mignon Assortita",
      price: 16.00,
      shortDesc: "Selezione fresca di bignè alla crema e cioccolato, cannolini, tartellette alla frutta e babà.",
      fullDesc: "Il grande classico per il pranzo della domenica o da portare a cena: pasticcini freschi di giornata confezionati in elegante vassoio pronto da servire.",
      images: ["https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Formato Cabaret",
      variants: [
        { name: "Vassoio Medio (circa 500g / 15 pz)", priceDelta: 0 },
        { name: "Vassoio Grande (circa 1 kg / 30 pz)", priceDelta: 15.00 }
      ]
    },
    {
      id: "torta-millefoglie",
      category: "torte",
      subcategory: "Millefoglie & Crema",
      section: "bestseller",
      badge: "Su Ordinazione",
      name: "Torta Millefoglie con Crema Chantilly",
      price: 24.00,
      shortDesc: "Sfoglia croccante dorata in forno farcita con crema chantilly artigianale e zucchero a velo.",
      fullDesc: "Preparata fresca per mantenere intatta la fragranza della sfoglia. Possibilità di personalizzare con gocce di cioccolato, frutti di bosco e scritta augurale.",
      images: ["https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Porzioni",
      variants: [
        { name: "6–8 Porzioni", priceDelta: 0 },
        { name: "10–12 Porzioni", priceDelta: 10.00 },
        { name: "15+ Porzioni (Festa)", priceDelta: 20.00 }
      ]
    },
    {
      id: "crostata-frutta",
      category: "torte",
      subcategory: "Crostate di Frutta",
      section: "bestseller",
      name: "Crostata di Pasta Frolla, Crema e Frutta Fresca",
      price: 22.00,
      shortDesc: "Guscio friabile di pasta frolla al burro, crema pasticcera vellutata e frutta fresca di stagione.",
      fullDesc: "Colorata, fresca e leggera: ideale come fine pasto o per compleanni e ricorrenze in famiglia.",
      images: ["https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Porzioni",
      variants: [
        { name: "6–8 Porzioni", priceDelta: 0 },
        { name: "10–12 Porzioni", priceDelta: 9.00 }
      ]
    },
    {
      id: "vassoio-salato",
      category: "salato",
      subcategory: "Vassoi Salati",
      section: "novelty",
      badge: "Per Feste & Ufficio",
      name: "Vassoio Pasticceria Salata & Pizzette",
      price: 18.00,
      shortDesc: "Salatini di sfoglia ripieni, pizzette rosse, mini brioches salate e tramezzini assortiti.",
      fullDesc: "Soluzione pratica e golosa per compleanni, lauree, aperitivi in compagnia o rinfreschi di lavoro.",
      images: ["https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Formato",
      variants: [
        { name: "Vassoio Medio (circa 25 pezzi)", priceDelta: 0 },
        { name: "Vassoio Grande (circa 50 pezzi)", priceDelta: 16.00 }
      ]
    },
    {
      id: "box-colazione",
      category: "mignon",
      subcategory: "Cabaret Misti",
      section: "novelty",
      name: "Box Brioches & Lievitati per Colazione",
      price: 9.00,
      shortDesc: "Assortimento di brioches sfogliate appena sfornate: crema, marmellata, cioccolato e vuote.",
      fullDesc: "Perfetto da prenotare per portare la colazione in ufficio o iniziare la domenica in famiglia.",
      images: ["https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Quantità",
      variants: [
        { name: "Box da 6 Brioches", priceDelta: 0 },
        { name: "Box da 12 Brioches", priceDelta: 8.00 }
      ]
    },
    {
      id: "dolci-feste-regalo",
      category: "feste",
      subcategory: "Lievitati",
      section: "offer",
      badge: "Stagionale",
      name: "Lievitati Artigianali & Confezioni Regalo",
      price: 26.00,
      shortDesc: "Specialità artigianali a lievitazione naturale confezionate a mano, ideali da regalare.",
      fullDesc: "Disponibili su prenotazione in versione classica, al cioccolato o con farciture golose.",
      images: ["https://images.unsplash.com/photo-1481391319762-47dff72954d9?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Variante",
      variants: [
        { name: "Classico Artigianale (750g)", priceDelta: 0 },
        { name: "Gocce di Cioccolato (750g)", priceDelta: 2.00 }
      ]
    }
  ],

  hours: [
    { day: "Lunedì", time: "05:00 – 14:00" },
    { day: "Martedì", time: "05:00 – 21:00" },
    { day: "Mercoledì", time: "05:00 – 21:00" },
    { day: "Giovedì", time: "05:00 – 21:00" },
    { day: "Venerdì", time: "05:00 – 21:00" },
    { day: "Sabato", time: "05:00 – 21:00" },
    { day: "Domenica", time: "05:00 – 21:00" }
  ]
};