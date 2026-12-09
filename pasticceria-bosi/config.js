const STORE_CONFIG = {
  preset: "B1",
  business: {
    name: "Pasticceria Bosi Andrea",
    logoText: "BOSI ANDREA",
    logoSub: "PASTICCERIA ARTIGIANALE · BONDENO",
    tagline: "Pasticceria fresca, torte su ordinazione, lievitati e specialità dolciarie in Via Vittorio Veneto 5/11 a Bondeno (FE). Valutazione 4.8/5.",
    phoneDisplay: "0532 892294",
    whatsappNumber: "390532892294",
    address: "Via Vittorio Veneto 5/11 — 44012 Bondeno (FE)",
    mapsEmbedUrl: "https://www.google.com/maps?q=Via+Vittorio+Veneto+5+44012+Bondeno+FE&output=embed",
    currency: "€",
    enableDelivery: false,
    pickupTimeEstimate: "Ritiro in negozio in Via Vittorio Veneto 5/11",
    serviceInfoText: "Aperti martedì, mercoledì, venerdì e sabato 06:30–12:45 e 16:30–19:00; giovedì e domenica 06:30–12:45 (Lunedì chiuso). Prenota in anticipo cabaret di paste, torte per ricorrenze e lievitati delle feste."
  },

  labels: {
    searchPlaceholder: "Cerca torte, cabaret di pasticcini, crostate, lievitati...",
    cartButtonLabel: "Prenota",
    navHome: "Home",
    navCatalog: "Pasticceria & Torte",
    navOffers: "Specialità & Feste",
    navInfo: "Orari & Negozio",
    drawerTitle: "La tua Prenotazione",
    pickupBannerText: "Ritiro in Pasticceria",
    customerNamePlaceholder: "Il tuo Nome e Cognome",
    notesPlaceholder: "Giorno e orario di ritiro, scritta sulla torta o gusti preferiti...",
    whatsappBtnText: "Invia Prenotazione su WhatsApp",
    addBtnText: "+ Prenota",
    detailAddBtnText: "Aggiungi alla Prenotazione",
    emptyCartTitle: "Nessun prodotto selezionato",
    emptyCartSub: "Scegli torte, cabaret di pasticceria o biscotteria dal catalogo per inviare la prenotazione.",
    catalogKicker: "Produzione Artigianale a Bondeno",
    catalogTitle: "Pasticceria Fresca, Torte & Lievitati — Bosi Andrea",
    infoKicker: "In Centro a Bondeno",
    infoTitle: "Orari & Dove Siamo",
    infoServiceBoxTitle: "🍰 Prenotazione Torte, Cabaret & Ricorrenze",
    footerServiceLink: "Come prenotare",
    footerNote: "Pasticceria Bosi Andrea — Via Vittorio Veneto 5/11, Bondeno (FE)."
  },

  homeSections: {
    bestKicker: "I Classici del Laboratorio",
    bestTitle: "Cabaret di Pasticceria & Torte",
    bestCta: "Vedi tutto il catalogo →",
    novKicker: "Forno & Colazione",
    novTitle: "Crostate, Biscotteria & Mignon",
    novCta: "Vedi tutte le specialità →",
    offKicker: "Occasioni & Ricorrenze",
    offTitle: "Lievitati delle Feste & Confezioni Regalo",
    offCta: "Scopri tutte le proposte →"
  },

  announcements: [
    { text: "🍰 Valutazione 4.8/5 a Bondeno — Via Vittorio Veneto 5/11", link: "info.html" },
    { text: "🎂 Prenota la tua torta o il cabaret della domenica direttamente dal sito", link: "catalogo.html" },
    { text: "⏰ Aperti Mar–Mer e Ven–Sab 6:30–12:45 / 16:30–19:00 | Gio e Dom 6:30–12:45", link: "info.html" }
  ],

  heroSlides: [
    {
      badge: "VALUTAZIONE 4.8 / 5 · BONDENO (FE)",
      title: "L'arte della pasticceria artigianale nel cuore di Bondeno.",
      subtitle: "Dalle paste fresche del mattino ai cabaret della domenica fino alle torte personalizzate per ogni ricorrenza: sfoglia le nostre proposte e prenota il ritiro.",
      ctaText: "Sfoglia Pasticceria & Torte →",
      ctaLink: "catalogo.html",
      secondaryText: "Orari & Mappa",
      secondaryLink: "info.html",
      image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=1400&q=80"
    },
    {
      badge: "SU ORDINAZIONE PER COMPLEANNI E FESTE",
      title: "Torte classiche, millefoglie e lievitati fatti come una volta.",
      subtitle: "Scegli formato e gusti dal catalogo online e inviaci la richiesta per trovare tutto pronto al banco all'orario concordato.",
      ctaText: "Vedi Torte su Ordinazione →",
      ctaLink: "catalogo.html?cat=torte",
      secondaryText: "Contatti",
      secondaryLink: "info.html",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1400&q=80"
    }
  ],

  categories: [
    {
      id: "torte",
      name: "Torte su Ordinazione",
      description: "Millefoglie, Saint Honoré, crostate e torte per ricorrenze.",
      subcategories: ["Millefoglie & Crema", "Cioccolato & Panna", "Crostate Artigianali"]
    },
    {
      id: "mignon",
      name: "Pasticceria Mignon & Cabaret",
      description: "Pasticcini freschi assortiti preparati ogni mattina.",
      subcategories: ["Cabaret Misti", "Bignè & Cannoli"]
    },
    {
      id: "biscotteria",
      name: "Biscotteria & Colazione",
      description: "Frollini al burro, paste da colazione e specialità secche.",
      subcategories: ["Pasticceria Secca", "Brioches & Sfoglie"]
    },
    {
      id: "feste",
      name: "Lievitati & Idee Regalo",
      description: "Dolci delle feste artigianali e confezioni regalo.",
      subcategories: ["Lievitati", "Confezioni Regalo"]
    }
  ],

  products: [
    {
      id: "cabaret-pasticcini-bosi",
      category: "mignon",
      subcategory: "Cabaret Misti",
      section: "bestseller",
      badge: "Più Scelto",
      name: "Cabaret di Pasticceria Fresca Mignon",
      price: 16.50,
      shortDesc: "Assortimento artigianale di bignè, cannoli alla crema, tartellette alla frutta e pasticcini al cioccolato.",
      fullDesc: "Confezionato al momento nel classico vassoio da pasticceria: ideale per il pranzo della domenica o come pensiero dolce quando sei invitato.",
      images: ["https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Formato Cabaret",
      variants: [
        { name: "Vassoio Medio (circa 500g)", priceDelta: 0 },
        { name: "Vassoio Grande (circa 1 kg)", priceDelta: 15.50 }
      ]
    },
    {
      id: "torta-saint-honore-millefoglie",
      category: "torte",
      subcategory: "Millefoglie & Crema",
      section: "bestseller",
      badge: "Su Ordinazione",
      name: "Torta Millefoglie o Saint Honoré Artigianale",
      price: 25.00,
      shortDesc: "Sfoglia fragrante, crema pasticcera e chantilly lavorate fresche, decorata su misura per la tua festa.",
      fullDesc: "Realizzata su ordinazione con possibilità di scegliere farcitura (crema, cioccolato, frutti di bosco) e scritta augurale.",
      images: ["https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Porzioni",
      variants: [
        { name: "6–8 Porzioni", priceDelta: 0 },
        { name: "10–12 Porzioni", priceDelta: 10.00 },
        { name: "15+ Porzioni", priceDelta: 20.00 }
      ]
    },
    {
      id: "crostata-marmellata-crema",
      category: "torte",
      subcategory: "Crostate Artigianali",
      section: "novelty",
      badge: "Frolla Fresca",
      name: "Crostata di Frolla al Burro con Crema e Frutta",
      price: 21.00,
      shortDesc: "Pasta frolla friabile fatta in casa con crema pasticcera vellutata e frutta fresca di stagione.",
      fullDesc: "Un grande classico della pasticceria italiana, equilibrato e genuino.",
      images: ["https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Formato",
      variants: [
        { name: "Torta Intera (8 porzioni)", priceDelta: 0 },
        { name: "Formato Grande (12 porzioni)", priceDelta: 8.00 }
      ]
    },
    {
      id: "biscotteria-secca-frollini",
      category: "biscotteria",
      subcategory: "Pasticceria Secca",
      section: "novelty",
      badge: "Artigianale",
      name: "Sacchetto Pasticceria Secca & Frollini al Burro",
      price: 8.50,
      shortDesc: "Biscotti friabili assortiti con mandorle, cioccolato e frolla montata perfetti per tè e caffè.",
      fullDesc: "Confezionati freschi in sacchetto trasparente con nastro, ottimi anche come piccolo pensiero.",
      images: ["https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Peso",
      variants: [
        { name: "Confezione 300g", priceDelta: 0 },
        { name: "Confezione 500g", priceDelta: 5.00 }
      ]
    },
    {
      id: "lievitati-artigianali-feste",
      category: "feste",
      subcategory: "Lievitati",
      section: "offer",
      badge: "Edizione Feste",
      name: "Lievitati Artigianali delle Feste (Confezione Regalo)",
      price: 28.00,
      shortDesc: "Lievitati a lunga maturazione con ingredienti selezionati, confezionati a mano in pasticceria.",
      fullDesc: "Disponibili su prenotazione fino ad esaurimento produzione giornaliera.",
      images: ["https://images.unsplash.com/photo-1481391319762-47dff72954d9?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Variante",
      variants: [
        { name: "Classico Artigianale (750g)", priceDelta: 0 },
        { name: "Cioccolato / Farcito (750g)", priceDelta: 3.00 }
      ]
    }
  ],

  hours: [
    { day: "Lunedì", time: "Chiuso" },
    { day: "Martedì – Mercoledì", time: "06:30 – 12:45 / 16:30 – 19:00" },
    { day: "Giovedì", time: "06:30 – 12:45" },
    { day: "Venerdì – Sabato", time: "06:30 – 12:45 / 16:30 – 19:00" },
    { day: "Domenica", time: "06:30 – 12:45" }
  ]
};