const STORE_CONFIG = {
  preset: "B6",
  business: {
    name: "Quinta Dimensione Ferrara",
    logoText: "QUINTA DIMENSIONE",
    logoSub: "HOBBY, COLLEZIONISMO & GIOCHI · FERRARA",
    tagline: "Giochi di ruolo, giochi da tavolo, carte collezionabili, modellismo e idee regalo a Ferrara. Cerca nel catalogo e prenota il ritiro in negozio.",
    phoneDisplay: "0532 767383",
    whatsappNumber: "390532767383",
    address: "Ferrara (FE)",
    mapsEmbedUrl: "https://www.google.com/maps?q=Ferrara+FE&output=embed",
    currency: "€",
    enableDelivery: false,
    pickupTimeEstimate: "Ritiro e prenotazione diretta in negozio a Ferrara",
    serviceInfoText: "Sfoglia le categorie, usa la ricerca rapida per trovare titoli o accessori e invia la tua lista su WhatsApp per verificare disponibilità e ritiro."
  },

  labels: {
    searchPlaceholder: "Cerca giochi da tavolo, carte, dadi, miniature, regali...",
    cartButtonLabel: "Prenota",
    navHome: "Home",
    navCatalog: "Catalogo",
    navOffers: "Novità & Offerte",
    navInfo: "Orari & Contatti",
    drawerTitle: "La tua Lista",
    pickupBannerText: "Ritiro in Negozio a Ferrara",
    customerNamePlaceholder: "Il tuo Nome e Cognome",
    notesPlaceholder: "Giorno di ritiro, eventuale pacco regalo o note...",
    whatsappBtnText: "Invia Lista su WhatsApp",
    addBtnText: "+ Prenota",
    detailAddBtnText: "Aggiungi alla Lista",
    emptyCartTitle: "Nessun articolo in lista",
    emptyCartSub: "Cerca un gioco, un mazzo o un accessorio e aggiungilo per prenotarlo in negozio.",
    catalogKicker: "Store Specializzato a Ferrara",
    catalogTitle: "Giochi da Tavolo, Carte, Hobby & Accessori — Quinta Dimensione",
    infoKicker: "Ferrara (FE)",
    infoTitle: "Dove Siamo & Orari",
    infoServiceBoxTitle: "🎲 Prenotazione Articoli & Ritiro in Negozio",
    footerNote: "Quinta Dimensione Ferrara — Ferrara (FE)."
  },

  homeSections: {
    bestKicker: "464 Recensioni · 4.8/5 a Ferrara",
    bestTitle: "I più Richiesti in Negozio",
    bestCta: "Vedi tutto il catalogo →",
    novKicker: "Appena Arrivati",
    novTitle: "Novità & Espansioni",
    novCta: "Scopri tutte le novità →",
    offKicker: "Idee Regalo & Promozioni",
    offTitle: "Offerte & Confezioni Regalo",
    offCta: "Vedi offerte →"
  },

  announcements: [
    { text: "⭐ 464 recensioni e valutazione 4.8/5 a Ferrara — Cerca e prenota il ritiro in negozio", link: "catalogo.html" },
    { text: "📞 Info e disponibilità diretta al telefono: 0532 767383", link: "info.html" }
  ],

  heroSlides: [
    {
      badge: "4.8 / 5 · 464 RECENSIONI A FERRARA",
      title: "Il punto di riferimento a Ferrara per giochi, carte e passioni.",
      subtitle: "Controlla i titoli in catalogo, filtra per categoria e manda la tua prenotazione al volo per il ritiro in negozio.",
      ctaText: "Sfoglia il Catalogo →",
      ctaLink: "catalogo.html",
      secondaryText: "Contatti & Orari",
      secondaryLink: "info.html",
      image: "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=1400&q=80"
    },
    {
      badge: "RITIRO RAPIDO & IDEE REGALO",
      title: "Dalle serate tra amici ai mazzi e accessori per veri appassionati.",
      subtitle: "Crea la tua lista in pochi clic e inviala su WhatsApp senza perdere tempo.",
      ctaText: "Vedi Novità & Offerte →",
      ctaLink: "catalogo.html?section=offer",
      secondaryText: "Dove Siamo",
      secondaryLink: "info.html",
      image: "https://images.unsplash.com/photo-1632501641765-e568d28b0015?auto=format&fit=crop&w=1400&q=80"
    }
  ],

  categories: [
    {
      id: "giochi-tavolo",
      name: "Giochi da Tavolo & Party",
      description: "Strategia, cooperativi, party game e serate in compagnia.",
      subcategories: ["Strategia & Cooperativi", "Party Game"]
    },
    {
      id: "carte-collezionabili",
      name: "Carte & Collezionismo",
      description: "Mazzi, bustine, raccoglitori e protezioni.",
      subcategories: ["Mazzi & Bustine", "Album & Sleeves"]
    },
    {
      id: "accessori-hobby",
      name: "Dadi, Miniature & Hobby",
      description: "Set dadi, colori, basi e accessori per il tavolo.",
      subcategories: ["Set Dadi", "Colori & Modellismo"]
    },
    {
      id: "idee-regalo",
      name: "Idee Regalo",
      description: "Titoli perfetti per compleanni e ricorrenze.",
      subcategories: ["Regalo 2 Giocatori", "Regalo Gruppo"]
    }
  ],

  products: [
    {
      id: "qd-gioco-strategia",
      category: "giochi-tavolo",
      subcategory: "Strategia & Cooperativi",
      section: "bestseller",
      badge: "Più Richiesto",
      name: "Gioco da Tavolo Strategico Edizione Italiana",
      price: 44.90,
      shortDesc: "Partite coinvolgenti per 2–4 giocatori con regole chiare e alta rigiocabilità.",
      fullDesc: "Perfetto per serate tra amici o appassionati di giochi da tavolo moderni.",
      images: ["https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Edizione",
      variants: [
        { name: "Scatola Base", priceDelta: 0 },
        { name: "Base + Bustine Protettive", priceDelta: 6.50 }
      ]
    },
    {
      id: "qd-party-game",
      category: "giochi-tavolo",
      subcategory: "Party Game",
      section: "bestseller",
      badge: "Top Gruppi",
      name: "Party Game Rapido per Serate & Feste",
      price: 22.90,
      shortDesc: "Dinamica immediata, risate assicurate e partite veloci da portare ovunque.",
      fullDesc: "Ideale anche come regalo per chi non gioca abitualmente ma ama le serate in gruppo.",
      images: ["https://images.unsplash.com/photo-1632501641765-e568d28b0015?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Opzione",
      variants: [
        { name: "Edizione Standard", priceDelta: 0 },
        { name: "Con Pacchetto Regalo", priceDelta: 2.00 }
      ]
    },
    {
      id: "qd-mazzo-sleeves",
      category: "carte-collezionabili",
      subcategory: "Album & Sleeves",
      section: "novelty",
      badge: "Novità",
      name: "Kit Protezione Carte: Sleeves + Raccoglitore",
      price: 18.50,
      shortDesc: "Bustine protettive resistenti e raccoglitore compatto per custodire mazzi e carte.",
      fullDesc: "Pensato per mantenere sempre in ordine e al sicuro collezioni e mazzi da gioco.",
      images: ["https://images.unsplash.com/photo-1585504198199-20277593b94f?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Formato",
      variants: [
        { name: "Kit Base (100 Sleeves + Deck Box)", priceDelta: 0 },
        { name: "Kit Completo (+ Raccoglitore)", priceDelta: 12.00 }
      ]
    },
    {
      id: "qd-set-dadi-poliedrici",
      category: "accessori-hobby",
      subcategory: "Set Dadi",
      section: "offer",
      badge: "Offerta",
      name: "Set Dadi Poliedrici & Vassoiino da Tavolo",
      price: 14.90,
      oldPrice: 18.00,
      shortDesc: "Set completo di dadi ben leggibili con sacchetto porta-dadi incluso.",
      fullDesc: "Ottimo per campagne di ruolo, giochi da tavolo e accessori da scrivania.",
      images: ["https://images.unsplash.com/photo-1522069213448-443a614da9b6?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Finitura",
      variants: [
        { name: "Set Classico Colorato", priceDelta: 0 },
        { name: "Set Marmorizzato / Metallizzato", priceDelta: 5.00 }
      ]
    }
  ],

  hours: [
    { day: "Lunedì", time: "15:30 – 19:30" },
    { day: "Martedì – Sabato", time: "09:30 – 12:30 / 15:30 – 19:30" },
    { day: "Domenica", time: "Chiuso" }
  ]
};