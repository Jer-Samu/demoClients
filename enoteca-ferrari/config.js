const STORE_CONFIG = {
  preset: "B5",
  business: {
    name: "Enoteca Ferrari",
    logoText: "ENOTECA FERRARI",
    logoSub: "VINI, DISTILLATI & CANTINA · FERRARA",
    tagline: "Selezione di vini italiani ed esteri, bollicine, distillati e confezioni regalo nel cuore storico di Ferrara, in Via Contrari 19.",
    phoneDisplay: "0532 207027",
    whatsappNumber: "390532207027",
    address: "Via Contrari 19 — 44121 Ferrara (FE)",
    mapsEmbedUrl: "https://www.google.com/maps?q=Via+Contrari+19+44121+Ferrara+FE&output=embed",
    currency: "€",
    enableDelivery: false,
    pickupTimeEstimate: "Ritiro in enoteca in Via Contrari 19",
    serviceInfoText: "In centro a Ferrara: ti aiutiamo a scegliere la bottiglia giusta per una cena, una ricorrenza o un cesto regalo su misura. Prenota online e ritira in enoteca."
  },

  labels: {
    searchPlaceholder: "Cerca rossi, bianchi, bollicine, champagne, distillati...",
    cartButtonLabel: "Selezione",
    navHome: "Home",
    navCatalog: "Cantina & Vini",
    navOffers: "Cesti & Regali",
    navInfo: "Enoteca & Orari",
    drawerTitle: "La tua Selezione",
    pickupBannerText: "Ritiro in Enoteca a Ferrara",
    customerNamePlaceholder: "Il tuo Nome e Cognome",
    notesPlaceholder: "Indica se è un regalo, confezione desiderata o giorno di ritiro...",
    whatsappBtnText: "Prenota Bottiglie su WhatsApp",
    addBtnText: "+ Prenota",
    detailAddBtnText: "Aggiungi alla Selezione",
    emptyCartTitle: "Nessuna bottiglia selezionata",
    emptyCartSub: "Esplora la cantina online e aggiungi vini, bollicine o confezioni regalo da ritirare in negozio.",
    catalogKicker: "Selezione della Cantina",
    catalogTitle: "Vini, Bollicine, Distillati & Regali — Enoteca Ferrari",
    infoKicker: "Centro Storico di Ferrara",
    infoTitle: "Dove Siamo & Orari",
    infoServiceBoxTitle: "🍷 Consulenza & Confezioni Regalo su Misura",
    footerServiceLink: "Come prenotare",
    footerNote: "Enoteca Ferrari — Via Contrari 19, 44121 Ferrara (FE)."
  },

  homeSections: {
    bestKicker: "Le Etichette più Richieste",
    bestTitle: "Rossi, Bianchi & Bollicine di Carattere",
    bestCta: "Esplora tutta la cantina →",
    novKicker: "Degustazione & Fine Pasto",
    novTitle: "Distillati, Rum & Passiti",
    novCta: "Vedi tutti i distillati →",
    offKicker: "Idee Regalo & Ricorrenze",
    offTitle: "Cassette in Legno & Confezioni Degustazione",
    offCta: "Scopri le idee regalo →"
  },

  announcements: [
    { text: "🍷 Enoteca storica nel cuore di Ferrara — Via Contrari 19", link: "info.html" },
    { text: "🎁 Prenota bottiglie singole o cassette regalo e ritira senza attesa", link: "catalogo.html" },
    { text: "📞 Consulenza diretta in enoteca: 0532 207027", link: "info.html" }
  ],

  heroSlides: [
    {
      badge: "VIA CONTRARI 19 · CENTRO STORICO FERRARA",
      title: "Etichette selezionate, grandi classici e consigli sinceri.",
      subtitle: "Dai vini del territorio alle denominazioni più prestigiose d'Italia e di Francia: sfoglia la selezione e prenota il ritiro in enoteca.",
      ctaText: "Sfoglia la Cantina →",
      ctaLink: "catalogo.html",
      secondaryText: "Orari & Mappa",
      secondaryLink: "info.html",
      image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1400&q=80"
    },
    {
      badge: "CONFEZIONI REGALO & RICORRENZE",
      title: "Cassette degustazione e bottiglie importanti per ogni occasione.",
      subtitle: "Scegli le etichette dal catalogo online e scrivici su WhatsApp per preparare la confezione regalo pronta al ritiro.",
      ctaText: "Vedi Idee Regalo →",
      ctaLink: "catalogo.html?section=offer",
      secondaryText: "Contatti Enoteca",
      secondaryLink: "info.html",
      image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=1400&q=80"
    }
  ],

  categories: [
    {
      id: "rossi",
      name: "Vini Rossi",
      description: "Strutturati, da invecchiamento e rossi del territorio.",
      subcategories: ["Toscana & Piemonte", "Emilia-Romagna & Veneto", "Rossi del Sud"]
    },
    {
      id: "bianchi",
      name: "Vini Bianchi",
      description: "Bianchi aromatici, minerali e di grande freschezza.",
      subcategories: ["Alto Adige & Friuli", "Bianchi Italiani"]
    },
    {
      id: "bollicine",
      name: "Bollicine & Champagne",
      description: "Metodo Classico italiano, Franciacorta, TrentoDOC e Champagne.",
      subcategories: ["Metodo Classico", "Champagne", "Prosecco Superiore"]
    },
    {
      id: "distillati",
      name: "Distillati & Regali",
      description: "Grappe riserva, rum, whisky e cassette regalo.",
      subcategories: ["Grappe & Distillati", "Cassette Regalo"]
    }
  ],

  products: [
    {
      id: "metodo-classico-riserva",
      category: "bollicine",
      subcategory: "Metodo Classico",
      section: "bestseller",
      badge: "Più Scelto",
      name: "Metodo Classico Brut & Satèn Selezione Cantina",
      price: 26.00,
      shortDesc: "Perlage fine e persistente, note di crosta di pane e agrumi: ideale dall'aperitivo a tutto pasto.",
      fullDesc: "Selezione curata di bollicine Metodo Classico italiane ad alta versatilità gastronomica.",
      images: ["https://images.unsplash.com/photo-1594372365401-3b5ff14eaaed?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Formato",
      variants: [
        { name: "Bottiglia 0,75 L", priceDelta: 0 },
        { name: "Magnum 1,5 L in Cassetta", priceDelta: 34.00 }
      ]
    },
    {
      id: "rosso-riserva-strutturato",
      category: "rossi",
      subcategory: "Toscana & Piemonte",
      section: "bestseller",
      badge: "Gran Riserva",
      name: "Vino Rosso Riserva Affinato in Legno",
      price: 32.00,
      shortDesc: "Profumi complessi di frutti rossi maturi, spezie e tabacco, tannino vellutato e lungo finale.",
      fullDesc: "Perfetto per arrosti, brasati, selvaggina e formaggi stagionati.",
      images: ["https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Confezione",
      variants: [
        { name: "Bottiglia Singola 0,75 L", priceDelta: 0 },
        { name: "Con Confezione Regalo", priceDelta: 4.00 }
      ]
    },
    {
      id: "bianco-minerale-alto-adige",
      category: "bianchi",
      subcategory: "Alto Adige & Friuli",
      section: "bestseller",
      name: "Bianco Minerale & Aromatico d'Altura",
      price: 18.50,
      shortDesc: "Fresco, sapido ed elegante, con sentori floreali e di frutta a polpa bianca.",
      fullDesc: "Ottimo abbinamento per piatti di pesce, crostacei, primi delicati e carni bianche.",
      images: ["https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Opzione",
      variants: [
        { name: "Bottiglia 0,75 L", priceDelta: 0 },
        { name: "Cartone da 6 Bottiglie", priceDelta: 88.00 }
      ]
    },
    {
      id: "grappa-barricata-distillati",
      category: "distillati",
      subcategory: "Grappe & Distillati",
      section: "novelty",
      badge: "Fine Pasto",
      name: "Grappa Riserva Invecchiata in Barrique",
      price: 38.00,
      shortDesc: "Morbida e avvolgente, con note di vaniglia, cacao e frutta secca, presentata in astuccio.",
      fullDesc: "Distillazione artigianale lenta e affinamento in piccoli fusti di rovere.",
      images: ["https://images.unsplash.com/photo-1569529465841-dfecdab7503b?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Formato",
      variants: [
        { name: "Bottiglia 0,70 L Astucciata", priceDelta: 0 }
      ]
    },
    {
      id: "cassetta-legno-degustazione",
      category: "distillati",
      subcategory: "Cassette Regalo",
      section: "offer",
      badge: "Idea Regalo",
      name: "Cassetta Degustazione 3 Bottiglie in Legno",
      price: 65.00,
      shortDesc: "Composizione personalizzabile con un Metodo Classico, un Bianco e un Rosso Riserva in cassetta di legno.",
      fullDesc: "Possibilità di personalizzare le etichette in base al budget e ai gusti del destinatario.",
      images: ["https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Composizione",
      variants: [
        { name: "Selezione Classica (3 Bottiglie)", priceDelta: 0 },
        { name: "Selezione Prestige (3 Bottiglie)", priceDelta: 30.00 }
      ]
    }
  ],

  hours: [
    { day: "Lunedì", time: "16:00 – 19:30" },
    { day: "Martedì – Sabato", time: "09:30 – 13:00 / 16:00 – 19:30" },
    { day: "Domenica", time: "Chiuso" }
  ]
};