const STORE_CONFIG = {
  preset: "B6",
  business: {
    name: "Good Bike S.a.s",
    logoText: "GOOD BIKE",
    logoSub: "NEGOZIO & OFFICINA · BONDENO",
    tagline: "Vendita biciclette muscolari ed e-bike, ricambi, accessori e officina meccanica a Bondeno (FE).",
    phoneDisplay: "0532 894733",
    whatsappNumber: "390532894733",
    address: "Via Carlo Pisacane 3 — 44012 Bondeno (FE)",
    mapsEmbedUrl: "https://www.google.com/maps?q=Via+Carlo+Pisacane+3+44012+Bondeno+FE&output=embed",
    currency: "€",
    enableDelivery: false,
    pickupTimeEstimate: "Consulenza & ritiro in Via C. Pisacane 3",
    serviceInfoText: "In negozio trovi esposizione bici ed e-bike, accessori selezionati e officina meccanica interna per tagliandi, regolazioni e riparazioni su tutte le marche. Valutazione media 4.8/5 su Google."
  },

  labels: {
    searchPlaceholder: "Cerca bici, e-bike, ricambi, servizi officina...",
    cartButtonLabel: "Richieste",
    navHome: "Home",
    navCatalog: "Bici & Officina",
    navOffers: "Servizi Rapidi",
    navInfo: "Orari & Dove Siamo",
    drawerTitle: "La tua Lista Richieste",
    pickupBannerText: "Ritiro / Appuntamento in negozio",
    customerNamePlaceholder: "Il tuo Nome e Cognome",
    notesPlaceholder: "Indica taglia/altezza, modello bici o giorno preferito...",
    whatsappBtnText: "Invia Richiesta a Good Bike",
    quotePriceLabel: "Info & Taglie in sede",
    addBtnText: "+ Seleziona",
    detailAddBtnText: "Aggiungi alla Lista Richieste",
    emptyCartTitle: "Nessun articolo o servizio selezionato",
    emptyCartSub: "Scegli bici, accessori o interventi officina per preparare la tua richiesta.",
    catalogKicker: "Esposizione & Officina Specializzata",
    catalogTitle: "Catalogo Bici, Accessori & Officina",
    infoKicker: "Vieni a trovarci a Bondeno",
    infoTitle: "Orari & Dove Siamo",
    infoServiceBoxTitle: "🚲 Negozio & Officina Meccanica",
    footerServiceLink: "Officina & Assistenza",
    footerNote: "Good Bike S.a.s — Via Carlo Pisacane 3, Bondeno (FE)."
  },

  homeSections: {
    bestKicker: "Più Richiesti in Negozio",
    bestTitle: "Bici, E-Bike & Tagliandi",
    bestCta: "Vedi tutto il catalogo →",
    novKicker: "Officina & Manutenzione",
    novTitle: "Interventi Tecnici & Ricambi",
    novCta: "Tutti i servizi officina →",
    offKicker: "Consulenza & Sicurezza",
    offTitle: "Pacchetti Check-up & Accessori",
    offCta: "Scopri tutte le proposte →"
  },

  announcements: [
    { text: "📍 Via Carlo Pisacane 3, Bondeno (FE) — Valutazione 4.8/5 su Google", link: "info.html" },
    { text: "🔧 Officina meccanica interna: tagliandi, centraggio ruote, freni e cambio", link: "catalogo.html?cat=officina" },
    { text: "⚡ E-Bike, City Bike, Gravel & MTB: chiedi disponibilità taglie in sede", link: "catalogo.html?cat=bici" }
  ],

  heroSlides: [
    {
      badge: "NEGOZIO & OFFICINA · BONDENO (FE)",
      title: "La tua bici sempre perfetta, su strada e sterrato.",
      subtitle: "Biciclette muscolari ed e-bike, accessori selezionati e assistenza meccanica specializzata in Via Carlo Pisacane 3.",
      ctaText: "Sfoglia Bici & Officina →",
      ctaLink: "catalogo.html",
      secondaryText: "Orari & Mappa",
      secondaryLink: "info.html",
      image: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=1400&q=80"
    },
    {
      badge: "ASSISTENZA MECCANICA QUALIFICATA",
      title: "Tagliandi completi e messa a punto di precisione.",
      subtitle: "Regolazione cambio, spurgo freni a disco, centraggio ruote e sostituzione componenti per ogni tipologia di bicicletta.",
      ctaText: "Vedi Servizi Officina →",
      ctaLink: "catalogo.html?cat=officina",
      secondaryText: "Contattaci",
      secondaryLink: "info.html",
      image: "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&w=1400&q=80"
    }
  ],

  categories: [
    {
      id: "bici",
      name: "Bici & E-Bike",
      description: "Pedalata assistita, città, trekking, gravel e MTB.",
      subcategories: ["E-Bike", "City & Trekking", "Gravel & Corsa", "Mountain Bike"]
    },
    {
      id: "officina",
      name: "Officina Meccanica",
      description: "Tagliandi, regolazione cambio, freni e ruote.",
      subcategories: ["Tagliando Completo", "Gomme & Tubeless", "Freni & Trasmissione"]
    },
    {
      id: "accessori",
      name: "Accessori & Ricambi",
      description: "Caschi, luci, lucchetti, selle e componenti.",
      subcategories: ["Caschi & Sicurezza", "Luci & Borse", "Ricambi Originali"]
    }
  ],

  products: [
    {
      id: "ebike-trekking",
      category: "bici",
      subcategory: "E-Bike",
      section: "bestseller",
      badge: "Pedalata Assistita",
      name: "E-Bike Trekking & Uso Quotidiano",
      price: 0,
      priceLabel: "Info & Taglie in negozio",
      shortDesc: "Biciclette elettriche affidabili per tragitti urbani e ciclovie, consegnate già regolate su misura.",
      fullDesc: "Ampia selezione di e-bike per spostamenti quotidiani e cicloturismo. Consulenza in sede sulla scelta della taglia telaio, autonomia batteria e posizione in sella.",
      images: ["https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Tipologia utilizzo",
      variants: [
        { name: "Città & Spostamenti quotidiani", priceDelta: 0 },
        { name: "Trekking & Cicloturismo", priceDelta: 0 },
        { name: "E-MTB / Sterrato", priceDelta: 0 }
      ]
    },
    {
      id: "bici-city-gravel-mtb",
      category: "bici",
      subcategory: "City & Trekking",
      section: "bestseller",
      badge: "Disponibile in sede",
      name: "Bici da Città, Gravel & Mountain Bike",
      price: 0,
      priceLabel: "Info & Taglie in negozio",
      shortDesc: "Modelli leggeri e robusti per ogni esigenza, con messa in strada inclusa dai nostri meccanici.",
      fullDesc: "Dalla bici pratica per muoversi a Bondeno ai modelli sportivi gravel e mountain bike. Ogni bicicletta viene assemblata e regolata con cura prima della consegna.",
      images: ["https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Categoria bici",
      variants: [
        { name: "City Bike / Passeggio", priceDelta: 0 },
        { name: "Gravel / Strada", priceDelta: 0 },
        { name: "Mountain Bike", priceDelta: 0 },
        { name: "Bici Bambino / Ragazzo", priceDelta: 0 }
      ]
    },
    {
      id: "tagliando-officina",
      category: "officina",
      subcategory: "Tagliando Completo",
      section: "bestseller",
      badge: "Officina",
      name: "Tagliando & Messa a Punto Generale",
      price: 0,
      priceLabel: "Su preventivo in sede",
      shortDesc: "Controllo completo trasmissione, freni, centraggio ruote, sterzo e lubrificazione professionale.",
      fullDesc: "Ideale prima della stagione primaverile o dopo molti chilometri: verifica usura catena e pignoni, regolazione precisa cambio e deragliatore, controllo pastiglie e serraggio dinamometrico.",
      images: ["https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Tipo di bicicletta",
      variants: [
        { name: "Bici Muscolare (Strada / MTB / City)", priceDelta: 0 },
        { name: "E-Bike (Pedalata Assistita)", priceDelta: 0 }
      ]
    },
    {
      id: "gomme-tubeless",
      category: "officina",
      subcategory: "Gomme & Tubeless",
      section: "novelty",
      badge: "Intervento Rapido",
      name: "Sostituzione Copertoni, Camere & Tubeless",
      price: 0,
      priceLabel: "In officina",
      shortDesc: "Montaggio pneumatici antiforatura, camere d'aria rinforzate e latticizzazione tubeless.",
      fullDesc: "Sostituzione rapida di copertoni consumati o forati con consulenza sulla mescola più adatta all'asfalto o allo sterrato.",
      images: ["https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Intervento richiesto",
      variants: [
        { name: "Cambio Camera d'Aria / Copertone", priceDelta: 0 },
        { name: "Montaggio Copertoni Antiforatura", priceDelta: 0 },
        { name: "Manutenzione / Lattice Tubeless", priceDelta: 0 }
      ]
    },
    {
      id: "freni-trasmissione",
      category: "officina",
      subcategory: "Freni & Trasmissione",
      section: "novelty",
      badge: "Sicurezza",
      name: "Spurgo Freni a Disco & Sostituzione Catena",
      price: 0,
      priceLabel: "In officina",
      shortDesc: "Ripristino frenata pronta e silenziosa, cambio pastiglie, dischi, cavi e catena.",
      fullDesc: "Intervento mirato sull'impianto frenante idraulico o meccanico e sulla trasmissione per garantire cambiata fluida e sicurezza in discesa.",
      images: ["https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Lavoro",
      variants: [
        { name: "Spurgo Freni + Pastiglie", priceDelta: 0 },
        { name: "Catena + Pacco Pignoni", priceDelta: 0 }
      ]
    },
    {
      id: "caschi-luci-sicurezza",
      category: "accessori",
      subcategory: "Caschi & Sicurezza",
      section: "offer",
      badge: "In Negozio",
      name: "Caschi, Luci LED & Lucchetti Alta Sicurezza",
      price: 0,
      priceLabel: "Disponibili in sede",
      shortDesc: "Tutto l'indispensabile per pedalare visibili e protetti in città e fuori.",
      fullDesc: "Caschi ventilati e regolabili, fanali ricaricabili USB ad alta luminosità, lucchetti ad arco o catena cementata e campanelli.",
      images: ["https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Articolo",
      variants: [
        { name: "Casco Adulto / Bambino", priceDelta: 0 },
        { name: "Set Luci LED Ant + Post", priceDelta: 0 },
        { name: "Lucchetto Antifurto", priceDelta: 0 }
      ]
    }
  ],

  hours: [
    { day: "Lunedì", time: "15:30 – 19:30" },
    { day: "Martedì", time: "08:30 – 12:30 / 15:30 – 19:30" },
    { day: "Mercoledì", time: "08:30 – 12:30 / 15:30 – 19:30" },
    { day: "Giovedì", time: "08:30 – 12:30 / 15:30 – 19:30" },
    { day: "Venerdì", time: "08:30 – 12:30 / 15:30 – 19:30" },
    { day: "Sabato", time: "08:30 – 12:30 / 15:30 – 19:30" },
    { day: "Domenica", time: "Chiuso" }
  ]
};