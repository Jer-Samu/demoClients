const STORE_CONFIG = {
  preset: "B3",
  business: {
    name: "IL CEDRO Pizzeria da asporto",
    logoText: "IL CEDRO",
    logoSub: "PIZZERIA DA ASPORTO · FERRARA",
    tagline: "Impasti ad alta digeribilità, pizze classiche, speciali e sfizi caldi da asporto nel cuore di Ferrara, in Via Ripagrande 28.",
    phoneDisplay: "351 584 9470",
    whatsappNumber: "393515849470",
    address: "Via Ripagrande 28 — 44121 Ferrara (FE)",
    mapsEmbedUrl: "https://www.google.com/maps?q=Via+Ripagrande+28+44121+Ferrara+FE&output=embed",
    currency: "€",
    enableDelivery: true,
    deliveryFee: 2.00,
    freeDeliveryThreshold: 22.00,
    pickupTimeEstimate: "Ritiro rapido in Via Ripagrande 28 o consegna a Ferrara",
    serviceInfoText: "Componi il tuo ordine dal menù online, scegli l'orario di ritiro o consegna e invia tutto su WhatsApp al 351 584 9470."
  },

  labels: {
    searchPlaceholder: "Cerca pizze, farcite, calzoni, bibite o sfizi...",
    cartButtonLabel: "Ordine",
    navHome: "Home",
    navCatalog: "Menù Pizze",
    navOffers: "Speciali",
    navInfo: "Orari & Mappa",
    drawerTitle: "Il tuo Ordine",
    pickupBannerText: "Asporto / Consegna",
    pickupLabel: "Ritiro in Pizzeria",
    deliveryLabel: "Consegna",
    customerNamePlaceholder: "Il tuo Nome e Cognome",
    addressPlaceholder: "Via, civico e citofono a Ferrara",
    notesPlaceholder: "Orario desiderato, aggiunte, impasto o note...",
    whatsappBtnText: "Invia Ordine su WhatsApp",
    addBtnText: "+ Aggiungi",
    detailAddBtnText: "Aggiungi all'Ordine",
    emptyCartTitle: "Nessuna pizza selezionata",
    emptyCartSub: "Scegli dal menù qui a sinistra per vedere il totale aggiornarsi in diretta.",
    catalogKicker: "Forno & Asporto a Ferrara",
    catalogTitle: "Menù Pizze Classiche, Speciali & Sfizi — Il Cedro",
    infoKicker: "Centro Storico Ferrara",
    infoTitle: "Orari & Dove Siamo",
    infoServiceBoxTitle: "🍕 Ordini Diretti WhatsApp senza Commissioni",
    footerNote: "IL CEDRO Pizzeria da asporto — Via Ripagrande 28, 44121 Ferrara (FE)."
  },

  homeSections: {
    bestKicker: "Valutazione 4.9/5 a Ferrara",
    bestTitle: "Le Pizze più Ordinate",
    bestCta: "Vedi tutto il menù →",
    novKicker: "Farciture Ricche",
    novTitle: "Le Speciali del Cedro",
    novCta: "Scopri tutte →",
    offKicker: "Dal Forno & Fritti",
    offTitle: "Calzoni, Focacce & Sfizi",
    offCta: "Vedi proposte →"
  },

  announcements: [
    { text: "⭐ Valutazione 4.9/5 su oltre 180 recensioni — Via Ripagrande 28, Ferrara", link: "info.html" },
    { text: "📲 Ordina direttamente su WhatsApp al 351 584 9470 senza attese", link: "catalogo.html" }
  ],

  heroSlides: [
    {
      badge: "4.9 / 5 · VIA RIPAGRANDE 28, FERRARA",
      title: "Pizza fragrante, ingredienti generosi e ordine diretto su WhatsApp.",
      subtitle: "Scegli le pizze dal menù, controlla il riepilogo in tempo reale e invia l'ordine con l'orario di ritiro.",
      ctaText: "Sfoglia il Menù →",
      ctaLink: "catalogo.html",
      secondaryText: "Orari & Dove Siamo",
      secondaryLink: "info.html",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1400&q=80"
    }
  ],

  categories: [
    {
      id: "classiche",
      name: "Pizze Classiche",
      description: "Le intramontabili della tradizione.",
      subcategories: ["Rosse", "Bianche"]
    },
    {
      id: "speciali",
      name: "Pizze Speciali",
      description: "Abbinamenti gourmet e sapori decisi.",
      subcategories: ["Gourmet", "Piccanti"]
    },
    {
      id: "calzoni-sfizi",
      name: "Calzoni, Sfizi & Bibite",
      description: "Calzoni ripieni, focacce, fritti e bevande.",
      subcategories: ["Calzoni & Focacce", "Fritti & Bibite"]
    }
  ],

  products: [
    {
      id: "cedro-margherita",
      category: "classiche",
      subcategory: "Rosse",
      section: "bestseller",
      badge: "Classica",
      name: "Margherita Verace",
      price: 6.00,
      shortDesc: "Passata di pomodoro italiano, mozzarella fior di latte, basilico fresco e olio EVO.",
      fullDesc: "Impasto leggero a lunga lievitazione, cottura uniforme e condimento equilibrato.",
      images: ["https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Formato / Impasto",
      variants: [
        { name: "Classica", priceDelta: 0 },
        { name: "Impasto Integrale", priceDelta: 1.00 },
        { name: "Formato Maxi", priceDelta: 5.50 }
      ]
    },
    {
      id: "cedro-speciale",
      category: "speciali",
      subcategory: "Gourmet",
      section: "bestseller",
      badge: "Top 4.9★",
      name: "Pizza Il Cedro",
      price: 9.50,
      shortDesc: "Mozzarella, crudo stagionato, scaglie di grana, rucola fresca e pomodorini ciliegino.",
      fullDesc: "La specialità della casa con ingredienti aggiunti a crudo fuori forno per esaltarne la freschezza.",
      images: ["https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Formato / Impasto",
      variants: [
        { name: "Classica", priceDelta: 0 },
        { name: "Impasto Integrale", priceDelta: 1.00 },
        { name: "Formato Maxi", priceDelta: 6.50 }
      ]
    },
    {
      id: "cedro-diavola-affumicata",
      category: "speciali",
      subcategory: "Piccanti",
      section: "novelty",
      badge: "Decisa",
      name: "Diavola & Scamorza Affumicata",
      price: 8.50,
      shortDesc: "Pomodoro, mozzarella, salame piccante, scamorza affumicata e cipolla rossa.",
      fullDesc: "Nota affumicata e piccante bilanciata dalla dolcezza della cipolla rossa.",
      images: ["https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Formato",
      variants: [
        { name: "Classica", priceDelta: 0 },
        { name: "Formato Maxi", priceDelta: 6.00 }
      ]
    },
    {
      id: "cedro-calzone-classico",
      category: "calzoni-sfizi",
      subcategory: "Calzoni & Focacce",
      section: "offer",
      badge: "Ripieno",
      name: "Calzone Farcito al Forno",
      price: 8.00,
      shortDesc: "Ripieno di mozzarella filante, prosciutto cotto, funghi champignon e pomodoro.",
      fullDesc: "Chiuso a mezzaluna e dorato al forno, morbido e ricco dentro.",
      images: ["https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Variante",
      variants: [
        { name: "Classico", priceDelta: 0 },
        { name: "Ricotta & Salame Piccante", priceDelta: 0.50 }
      ]
    },
    {
      id: "cedro-patatine-fritti",
      category: "calzoni-sfizi",
      subcategory: "Fritti & Bibite",
      section: "offer",
      name: "Porzione Patatine & Sfizi Caldi",
      price: 4.50,
      shortDesc: "Patatine croccanti dorate al momento o mix di sfizi caldi da asporto.",
      fullDesc: "Perfette per accompagnare la pizza a casa.",
      images: ["https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Scelta",
      variants: [
        { name: "Patatine Fritte", priceDelta: 0 },
        { name: "Mix Olive & Crocchette", priceDelta: 1.50 }
      ]
    }
  ],

  hours: [
    { day: "Lunedì", time: "Chiuso" },
    { day: "Martedì – Domenica", time: "18:00 – 22:30" }
  ]
};