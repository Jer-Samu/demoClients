const STORE_CONFIG = {
  preset: "B6",
  business: {
    name: "Qua la zampa",
    logoText: "QUA LA ZAMPA",
    logoSub: "PET SHOP & ACCESSORI · BONDENO",
    tagline: "Alimenti selezionati, snack naturali e accessori per cani, gatti e piccoli animali a Bondeno (FE). Valutazione 5.0/5.",
    phoneDisplay: "340 072 9731",
    whatsappNumber: "393400729731",
    address: "Viale della Repubblica 20 — 44012 Bondeno (FE)",
    mapsEmbedUrl: "https://www.google.com/maps?q=Viale+della+Repubblica+20+44012+Bondeno+FE&output=embed",
    currency: "€",
    enableDelivery: true,
    deliveryFee: 3.00,
    freeDeliveryThreshold: 35.00,
    minOrderDelivery: 15.00,
    pickupTimeEstimate: "Pronto in 15 min in Viale della Repubblica 20",
    deliveryTimeEstimate: "Consegna in giornata a Bondeno",
    serviceInfoText: "Siamo in Viale della Repubblica 20 a Bondeno (Lun–Mer e Ven 08:30–18:00, Gio e Sab 08:30–12:30). Prenota sacchi di crocchette, umido e accessori online e ritira al volo senza peso o richiedi la consegna a casa."
  },

  labels: {
    searchPlaceholder: "Cerca crocchette, umido, antiparassitari, giochi, cucce...",
    cartButtonLabel: "Carrello",
    navHome: "Home",
    navCatalog: "Prodotti Pet",
    navOffers: "Offerte & Scorte",
    navInfo: "Orari & Negozio",
    drawerTitle: "Il tuo Ordine Pet",
    pickupLabel: "Ritiro in Negozio",
    deliveryLabel: "Consegna a Domicilio",
    customerNamePlaceholder: "Il tuo Nome e Cognome",
    addressPlaceholder: "Indirizzo per la consegna a Bondeno",
    notesPlaceholder: "Razza/taglia del tuo animale, gusto preferito o orario di ritiro...",
    whatsappBtnText: "Invia Ordine su WhatsApp",
    addBtnText: "+ Aggiungi",
    detailAddBtnText: "Aggiungi all'Ordine",
    emptyCartTitle: "Il carrello è vuoto",
    emptyCartSub: "Aggiungi crocchette, snack o accessori per inviare la richiesta al negozio.",
    catalogKicker: "Cura & Benessere Animale",
    catalogTitle: "Catalogo Qua la zampa — Bondeno",
    infoKicker: "Consulenza & Prodotti su Misura",
    infoTitle: "Orari & Dove Siamo",
    infoServiceBoxTitle: "🐾 Ritiro Rapido & Consegna Sacchi Pesanti",
    footerServiceLink: "Ritiro e consegne a Bondeno",
    footerNote: "Qua la zampa — Viale della Repubblica 20, Bondeno (FE)."
  },

  homeSections: {
    bestKicker: "I Più Scelti a Bondeno",
    bestTitle: "Alimentazione Cane & Gatto",
    bestCta: "Vedi tutto il catalogo →",
    novKicker: "Cura, Igiene & Giochi",
    novTitle: "Accessori & Benessere",
    novCta: "Vedi tutti gli accessori →",
    offKicker: "Formato Convenienza",
    offTitle: "Sacchi Scorta & Multipack",
    offCta: "Vedi tutte le proposte →"
  },

  announcements: [
    { text: "🐾 Valutazione 5.0/5 a Bondeno — Viale della Repubblica 20", link: "info.html" },
    { text: "🚚 Consegna gratuita a Bondeno per ordini di crocchette e scorte da 35 €", link: "catalogo.html" },
    { text: "💬 Prenota su WhatsApp e trova il tuo ordine già pronto in negozio", link: "catalogo.html" }
  ],

  heroSlides: [
    {
      badge: "VALUTAZIONE 5.0 / 5 · BONDENO (FE)",
      title: "Tutto il meglio per il benessere dei tuoi amici a quattro zampe.",
      subtitle: "Alimenti di qualità, snack naturali, igiene e accessori selezionati in Viale della Repubblica 20 a Bondeno. Ordina o prenota dal sito direttamente su WhatsApp.",
      ctaText: "Sfoglia il Catalogo →",
      ctaLink: "catalogo.html",
      secondaryText: "Orari & Mappa",
      secondaryLink: "info.html",
      image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=1400&q=80"
    },
    {
      badge: "RITIRO SENZA ATTESA O CONSEGNA A CASA",
      title: "Sacchi pesanti? Li prenoti online e te li portiamo noi.",
      subtitle: "Scegli formato e gusto per cane o gatto: puoi ritirare in negozio negli orari di apertura o chiedere la consegna comoda a domicilio.",
      ctaText: "Vedi Sacchi & Scorte →",
      ctaLink: "catalogo.html?cat=cani",
      secondaryText: "Contattaci",
      secondaryLink: "info.html",
      image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=1400&q=80"
    }
  ],

  categories: [
    {
      id: "cani",
      name: "Mondo Cane",
      description: "Crocchette, umido, snack naturali, guinzaglieria e cucce.",
      subcategories: ["Crocchette & Umido", "Snack & Masticativi", "Guinzagli & Giochi"]
    },
    {
      id: "gatti",
      name: "Mondo Gatto",
      description: "Alimenti completi, paté, lettiere assorbenti e tiragraffi.",
      subcategories: ["Crocchette & Bustine", "Lettiere & Igiene"]
    },
    {
      id: "igiene",
      name: "Igiene & Protezione",
      description: "Shampoo delicati, spazzole, salviette e protezione stagionale.",
      subcategories: ["Cura Pelo", "Protezione & Benessere"]
    },
    {
      id: "piccoli-animali",
      name: "Piccoli Animali",
      description: "Mangimi, fieno, lettiere e accessori per roditori e uccelli.",
      subcategories: ["Roditori & Conigli", "Uccelli"]
    }
  ],

  products: [
    {
      id: "crocchette-cane-adult",
      category: "cani",
      subcategory: "Crocchette & Umido",
      section: "bestseller",
      badge: "Più Richiesto",
      name: "Crocchette Complete Cane Adulto (Alta Digeribilità)",
      price: 29.00,
      shortDesc: "Alimento secco bilanciato con proteine selezionate per energia, pelo lucido e digestione ottimale.",
      fullDesc: "Disponibile per taglia piccola, media e grande nei gusti pollo, agnello o pesce. Consigliato in negozio in base all'età e allo stile di vita del cane.",
      images: ["https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Formato Sacco",
      variants: [
        { name: "Sacco 3 kg", priceDelta: 0 },
        { name: "Sacco Scorta 12 kg", priceDelta: 26.00 }
      ]
    },
    {
      id: "crocchette-gatto-sterilized",
      category: "gatti",
      subcategory: "Crocchette & Bustine",
      section: "bestseller",
      badge: "Top Gatto",
      name: "Alimento Secco Gatto Sterilizzato & Indoor",
      price: 16.50,
      shortDesc: "Formula bilanciata per il controllo del peso e il benessere delle vie urinarie.",
      fullDesc: "Crocchette appetibili studiate per gatti sterilizzati che vivono in casa o in giardino.",
      images: ["https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Formato",
      variants: [
        { name: "Confezione 1,5 kg", priceDelta: 0 },
        { name: "Sacco Scorta 7 kg", priceDelta: 28.00 }
      ]
    },
    {
      id: "snack-naturali-cane",
      category: "cani",
      subcategory: "Snack & Masticativi",
      section: "bestseller",
      name: "Snack Naturali Essiccati & Masticativi Dentali",
      price: 6.50,
      shortDesc: "Premietti naturali senza coloranti artificiali, ideali per l'igiene dentale e il gioco.",
      fullDesc: "Masticativi durevoli e premietti saporiti adatti anche ai cani più sensibili.",
      images: ["https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Tipologia",
      variants: [
        { name: "Masticativi Dentali", priceDelta: 0 },
        { name: "Premietti Addestramento", priceDelta: -1.00 }
      ]
    },
    {
      id: "lettiera-agglomerante",
      category: "gatti",
      subcategory: "Lettiere & Igiene",
      section: "novelty",
      badge: "Pratica",
      name: "Lettiera Agglomerante ad Alto Controllo Odori",
      price: 11.90,
      shortDesc: "Grana fine che non si attacca alle zampe, rapida formazione della palla e zero polvere.",
      fullDesc: "Confezione resistente con maniglia comoda da trasportare.",
      images: ["https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Profumazione",
      variants: [
        { name: "Naturale Senza Profumo (10 L)", priceDelta: 0 },
        { name: "Talco / Lavanda (10 L)", priceDelta: 0.50 }
      ]
    },
    {
      id: "pettorina-guinzaglio",
      category: "cani",
      subcategory: "Guinzagli & Giochi",
      section: "novelty",
      name: "Pettorina Ergonomica & Guinzaglio Imbottito",
      price: 24.00,
      shortDesc: "Vestibilità comoda che non sfrega sul pelo, con cuciture riflettenti per passeggiate serali.",
      fullDesc: "Disponibile in diverse taglie e colori; puoi venire in negozio anche insieme al tuo cane per provarla.",
      images: ["https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Taglia",
      variants: [
        { name: "Taglia S / M", priceDelta: 0 },
        { name: "Taglia L / XL", priceDelta: 4.00 }
      ]
    },
    {
      id: "multipack-umido-gatto",
      category: "gatti",
      subcategory: "Crocchette & Bustine",
      section: "offer",
      badge: "Box Scorta",
      name: "Box Multipack Bustine & Paté Gatto (24 pz)",
      price: 19.90,
      oldPrice: 23.00,
      shortDesc: "Scorta mensile assortita con filetti e paté ricchi di carne o pesce.",
      fullDesc: "Confezione convenienza da 24 bustine/vaschette assortite.",
      images: ["https://images.unsplash.com/photo-1548802673-380ab8ebc7b7?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Gusto Box",
      variants: [
        { name: "Assortito Carne & Pollame", priceDelta: 0 },
        { name: "Assortito Pesce & Mare", priceDelta: 0 }
      ]
    }
  ],

  hours: [
    { day: "Lunedì – Mercoledì", time: "08:30 – 18:00" },
    { day: "Giovedì", time: "08:30 – 12:30" },
    { day: "Venerdì", time: "08:30 – 18:00" },
    { day: "Sabato", time: "08:30 – 12:30" },
    { day: "Domenica", time: "Chiuso" }
  ]
};