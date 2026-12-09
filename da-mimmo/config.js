const STORE_CONFIG = {
  preset: "B3",
  business: {
    name: "Ristorante Pizzeria Da Mimmo",
    logoText: "DA MIMMO",
    logoSub: "RISTORANTE & PIZZERIA · BONDENO",
    tagline: "Pizza al forno a legna e piatti della cucina espressa a Bondeno (FE). Oltre 1.300 recensioni su Google.",
    phoneDisplay: "0532 898419",
    whatsappNumber: "390532898419",
    address: "Via Edmondo De Amicis 5/H — 44012 Bondeno (FE)",
    mapsEmbedUrl: "https://www.google.com/maps?q=Via+Edmondo+De+Amicis+5+44012+Bondeno+FE&output=embed",
    currency: "€",
    enableDelivery: true,
    deliveryFee: 2.50,
    freeDeliveryThreshold: 25.00,
    minOrderDelivery: 12.00,
    pickupTimeEstimate: "15–20 min in Via De Amicis 5/H",
    deliveryTimeEstimate: "30–45 min a Bondeno",
    serviceInfoText: "Aperti a pranzo e cena dal mercoledì alla domenica e il martedì sera (Lunedì chiuso). Asporto rapido in Via Edmondo De Amicis 5/H o consegna a domicilio a Bondeno."
  },

  labels: {
    searchPlaceholder: "Cerca pizza, impasto, primi piatti, bibite...",
    cartButtonLabel: "Ordine",
    navHome: "Home",
    navCatalog: "Menù Completo",
    navOffers: "Specialità & Combo",
    navInfo: "Orari & Dove Siamo",
    drawerTitle: "Il tuo Ordine",
    pickupLabel: "Ritiro al Locale",
    deliveryLabel: "Consegna a Domicilio",
    customerNamePlaceholder: "Il tuo Nome e Cognome",
    addressPlaceholder: "Via, numero civico e citofono a Bondeno",
    notesPlaceholder: "Orario di ritiro/consegna, intolleranze o modifiche...",
    whatsappBtnText: "Invia Ordine su WhatsApp",
    addBtnText: "+ Ordina",
    detailAddBtnText: "Aggiungi all'Ordine",
    emptyCartTitle: "Il tuo ordine è vuoto",
    emptyCartSub: "Scegli pizze, primi piatti o bibite dal menù per preparare la comanda.",
    catalogKicker: "Forno a Legna & Cucina Espressa",
    catalogTitle: "Menù Ristorante & Pizzeria Da Mimmo",
    infoKicker: "Vieni a trovarci o ordina da casa",
    infoTitle: "Orari & Dove Siamo",
    infoServiceBoxTitle: "🍕 Asporto & Consegna a Domicilio",
    footerServiceLink: "Consegne & Asporto",
    footerNote: "Ristorante Pizzeria Da Mimmo — Via Edmondo De Amicis 5/H, Bondeno (FE)."
  },

  homeSections: {
    bestKicker: "Le Più Ordinate a Bondeno",
    bestTitle: "Pizze Classiche & Speciali",
    bestCta: "Vedi tutto il menù →",
    novKicker: "Dalla Cucina Espressa",
    novTitle: "Primi Piatti & Stuzzicheria",
    novCta: "Vedi tutta la cucina →",
    offKicker: "Menù & Abbinamenti",
    offTitle: "Proposte & Bibite",
    offCta: "Scopri tutte le proposte →"
  },

  announcements: [
    { text: "🍕 Ordina online senza commissioni — Oltre 1.300 recensioni a Bondeno (4.5/5)", link: "catalogo.html" },
    { text: "🛵 Consegna a domicilio GRATUITA a Bondeno per ordini da 25 €", link: "catalogo.html" },
    { text: "📍 Via Edmondo De Amicis 5/H, Bondeno — Pranzo e Cena (Mar solo cena, Lun chiuso)", link: "info.html" }
  ],

  heroSlides: [
    {
      badge: "OLTRE 1.300 RECENSIONI · BONDENO (FE)",
      title: "La vera pizza al forno e la cucina di casa tua.",
      subtitle: "Scegli le tue pizze, i primi e le specialità dal menù digitale e invia la comanda per l'asporto o la consegna direttamente al locale.",
      ctaText: "Sfoglia il Menù e Ordina →",
      ctaLink: "catalogo.html",
      secondaryText: "Orari & Mappa",
      secondaryLink: "info.html",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1400&q=80"
    },
    {
      badge: "A PRANZO E A CENA · MERCOLEDÌ – DOMENICA",
      title: "Impasto a lunga lievitazione e piatti espressi.",
      subtitle: "Ingredienti selezionati, cottura tradizionale e servizio puntuale in Via Edmondo De Amicis 5/H a Bondeno.",
      ctaText: "Vedi Primi & Cucina →",
      ctaLink: "catalogo.html?cat=cucina",
      secondaryText: "Chiama il Locale",
      secondaryLink: "info.html",
      image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1400&q=80"
    }
  ],

  categories: [
    {
      id: "pizze-classiche",
      name: "Pizze Classiche",
      description: "Le intramontabili della tradizione cotte al forno.",
      subcategories: ["Rosse", "Bianche", "Calzoni"]
    },
    {
      id: "pizze-speciali",
      name: "Pizze Speciali",
      description: "Abbinamenti ricchi con salumi, formaggi e verdure.",
      subcategories: ["Gourmet", "Piccanti"]
    },
    {
      id: "cucina",
      name: "Cucina & Fritti",
      description: "Primi piatti della tradizione e stuzzicheria calda.",
      subcategories: ["Primi Piatti", "Fritti & Contorni"]
    },
    {
      id: "bibite",
      name: "Bibite & Birre",
      description: "Bevande fresche in lattina e birre selezionate.",
      subcategories: ["Bibite", "Birre"]
    }
  ],

  products: [
    {
      id: "margherita",
      category: "pizze-classiche",
      subcategory: "Rosse",
      section: "bestseller",
      badge: "Classica",
      name: "Pizza Margherita",
      price: 6.00,
      shortDesc: "Pomodoro San Marzano, mozzarella fior di latte, basilico fresco e olio extravergine.",
      fullDesc: "La regina delle pizze preparata con impasto a lunga lievitazione, pomodoro selezionato, fior di latte filante e olio extravergine d'oliva.",
      images: ["https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Impasto / Formato",
      variants: [
        { name: "Normale — Impasto Classico", priceDelta: 0 },
        { name: "Normale — Impasto Integrale", priceDelta: 1.00 },
        { name: "Maxi Famiglia", priceDelta: 6.00 }
      ]
    },
    {
      id: "diavola",
      category: "pizze-classiche",
      subcategory: "Rosse",
      section: "bestseller",
      badge: "Più Ordinata",
      name: "Pizza Diavola",
      price: 7.50,
      shortDesc: "Pomodoro, mozzarella fior di latte e salame piccante artigianale.",
      fullDesc: "Base croccante con pomodoro, mozzarella fior di latte e fette generose di salame piccante leggermente rosolate in forno.",
      images: ["https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Impasto / Extra",
      variants: [
        { name: "Impasto Classico", priceDelta: 0 },
        { name: "Impasto Integrale", priceDelta: 1.00 },
        { name: "Con aggiunta di cipolla", priceDelta: 0.50 }
      ]
    },
    {
      id: "quattro-stagioni",
      category: "pizze-classiche",
      subcategory: "Rosse",
      section: "bestseller",
      name: "Pizza Quattro Stagioni",
      price: 8.50,
      shortDesc: "Pomodoro, mozzarella, prosciutto cotto, funghi champignon, carciofini e olive.",
      fullDesc: "Un grande classico ricco e bilanciato con quattro gusti ben distinti e ingredienti freschi.",
      images: ["https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Impasto",
      variants: [
        { name: "Impasto Classico", priceDelta: 0 },
        { name: "Impasto Integrale", priceDelta: 1.00 }
      ]
    },
    {
      id: "speciale-mimmo",
      category: "pizze-speciali",
      subcategory: "Gourmet",
      section: "bestseller",
      badge: "Specialità della Casa",
      name: "Speciale Da Mimmo",
      price: 9.50,
      shortDesc: "Mozzarella fior di latte, salsiccia ferrarese, funghi porcini, scaglie di Grana e rucola.",
      fullDesc: "La nostra pizza simbolo: sapore deciso della salsiccia del territorio abbinato al profumo dei porcini e alla freschezza della rucola.",
      images: ["https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Impasto",
      variants: [
        { name: "Impasto Classico", priceDelta: 0 },
        { name: "Impasto Integrale", priceDelta: 1.00 }
      ]
    },
    {
      id: "tagliatelle-ragu",
      category: "cucina",
      subcategory: "Primi Piatti",
      section: "novelty",
      badge: "Cucina Espressa",
      name: "Tagliatelle al Ragù Bolognese",
      price: 9.50,
      shortDesc: "Pasta fresca all'uovo tirata secondo tradizione con ragù di carne a lenta cottura.",
      fullDesc: "Piatto caldo della nostra cucina espressa, disponibile sia a pranzo che a cena anche da asporto in vaschetta termica.",
      images: ["https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Opzione",
      variants: [
        { name: "Porzione Standard", priceDelta: 0 },
        { name: "Con Parmigiano extra", priceDelta: 0.50 }
      ]
    },
    {
      id: "patatine-fritte",
      category: "cucina",
      subcategory: "Fritti & Contorni",
      section: "novelty",
      name: "Patatine Fritte Croccanti",
      price: 4.50,
      shortDesc: "Porzione generosa di patatine dorate fritte al momento.",
      fullDesc: "Ideali come antipasto o contorno da abbinare alla pizza.",
      images: ["https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Formato",
      variants: [
        { name: "Porzione Media", priceDelta: 0 },
        { name: "Porzione Grande", priceDelta: 2.00 }
      ]
    },
    {
      id: "combo-pizza-bibita",
      category: "bibite",
      subcategory: "Bibite",
      section: "offer",
      badge: "Menù Rapido",
      name: "Combo Pizza + Bibita 33cl",
      price: 8.50,
      oldPrice: 9.50,
      shortDesc: "Una pizza classica a scelta (Margherita, Diavola o Prosciutto) + bibita fresca in lattina.",
      fullDesc: "Formula comoda e conveniente per la pausa pranzo o una cena veloce a casa.",
      images: ["https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Scegli Pizza + Bibita",
      variants: [
        { name: "Margherita + Coca-Cola 33cl", priceDelta: 0 },
        { name: "Diavola + Coca-Cola 33cl", priceDelta: 1.00 },
        { name: "Prosciutto Cotto + Fanta 33cl", priceDelta: 0.50 }
      ]
    },
    {
      id: "birre-bibite",
      category: "bibite",
      subcategory: "Birre",
      section: "offer",
      name: "Bibite Fresche & Birre Selezionate",
      price: 3.00,
      shortDesc: "Coca-Cola, Fanta, Sprite 33cl oppure birra chiara / doppio malto da 66cl.",
      fullDesc: "Consegnate ben fredde insieme al tuo ordine.",
      images: ["https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Bevanda",
      variants: [
        { name: "Coca-Cola 33cl", priceDelta: 0 },
        { name: "Fanta / Sprite 33cl", priceDelta: 0 },
        { name: "Birra Chiara 66cl", priceDelta: 1.50 }
      ]
    }
  ],

  hours: [
    { day: "Lunedì", time: "Chiuso" },
    { day: "Martedì", time: "19:00 – 23:00" },
    { day: "Mercoledì", time: "12:00 – 14:30 / 19:00 – 23:00" },
    { day: "Giovedì", time: "12:00 – 14:30 / 19:00 – 23:00" },
    { day: "Venerdì", time: "12:00 – 14:30 / 19:00 – 23:00" },
    { day: "Sabato", time: "12:00 – 14:30 / 19:00 – 23:00" },
    { day: "Domenica", time: "12:00 – 14:30 / 19:00 – 23:00" }
  ]
};