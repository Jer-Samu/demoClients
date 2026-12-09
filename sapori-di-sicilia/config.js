const STORE_CONFIG = {
  preset: "B2",
  business: {
    name: "Sapori di Sicilia",
    logoText: "SAPORI DI SICILIA",
    logoSub: "GASTRONOMIA & SPECIALITÀ SICILIANE · FERRARA",
    tagline: "Arancini artigianali, rosticceria siciliana, piatti pronti della tradizione, cannoli riempiti al momento e prodotti tipici a Ferrara.",
    phoneDisplay: "333 113 3348",
    whatsappNumber: "39333113348",
    address: "Ferrara (FE)",
    mapsEmbedUrl: "https://www.google.com/maps?q=Ferrara+FE&output=embed",
    currency: "€",
    enableDelivery: false,
    pickupTimeEstimate: "Ritiro in gastronomia a Ferrara all'orario concordato",
    serviceInfoText: "Prenota arancini caldi, vassoi di rosticceria siciliana, primi al forno o cannoli freschi direttamente su WhatsApp al 333 113 3348 per trovare tutto pronto al banco."
  },

  labels: {
    searchPlaceholder: "Cerca arancini, parmigiana, cannoli, cassate, conserve...",
    cartButtonLabel: "Prenota",
    navHome: "Home",
    navCatalog: "Banco & Specialità",
    navOffers: "Vassoi & Feste",
    navInfo: "Orari & Contatti",
    drawerTitle: "La tua Prenotazione al Banco",
    pickupBannerText: "Ritiro in Gastronomia a Ferrara",
    customerNamePlaceholder: "Il tuo Nome e Cognome",
    notesPlaceholder: "Giorno e orario di ritiro, gusti arancini o richieste...",
    whatsappBtnText: "Invia Prenotazione su WhatsApp",
    addBtnText: "+ Prenota",
    detailAddBtnText: "Aggiungi alla Prenotazione",
    emptyCartTitle: "Nessuna specialità selezionata",
    emptyCartSub: "Scegli dal banco qui sotto arancini, piatti pronti, dolci siciliani o cesti tipici.",
    catalogKicker: "Gastronomia Artigianale a Ferrara",
    catalogTitle: "Rosticceria, Piatti Pronti & Dolci Siciliani — Sapori di Sicilia",
    infoKicker: "Ferrara (FE)",
    infoTitle: "Orari & Dove Siamo",
    infoServiceBoxTitle: "🍊 Prenotazione Banco, Vassoi & Rosticceria Calda",
    footerNote: "Sapori di Sicilia — Gastronomia & Specialità Siciliane, Ferrara (FE)."
  },

  homeSections: {
    bestKicker: "Valutazione 4.8/5 a Ferrara",
    bestTitle: "Il Banco del Giorno & Le Specialità Siciliane",
    bestCta: "Vedi tutto il banco →",
    novKicker: "Pasticceria Siciliana",
    novTitle: "Cannoli Riempiti al Momento & Cassate",
    novCta: "Scopri i dolci →",
    offKicker: "Cene, Feste & Idee Regalo",
    offTitle: "Vassoi Rosticceria & Confezioni Tipiche",
    offCta: "Vedi proposte →"
  },

  announcements: [
    { text: "🍊 Valutazione 4.8/5 a Ferrara — Arancini, rosticceria e cannoli siciliani artigianali", link: "catalogo.html" },
    { text: "📲 Prenota il ritiro al banco su WhatsApp al 333 113 3348 senza attesa", link: "info.html" }
  ],

  heroSlides: [
    {
      badge: "BOTTEGA & GASTRONOMIA SICILIANA · FERRARA",
      title: "I veri sapori della Sicilia preparati ogni giorno a Ferrara.",
      subtitle: "Dagli arancini dorati alla parmigiana al forno fino ai cannoli riempiti espressi: scegli dal banco e prenota su WhatsApp.",
      ctaText: "Sfoglia il Banco →",
      ctaLink: "catalogo.html",
      secondaryText: "Orari & Contatti",
      secondaryLink: "info.html",
      image: "./images/hero-sicilia.jpg"
    }
  ],

  categories: [
    {
      id: "arancini-rosticceria",
      name: "Arancini & Rosticceria Calda",
      description: "Preparazioni fritte e al forno della tradizione siciliana.",
      subcategories: ["Arancini", "Pezzi di Rosticceria"]
    },
    {
      id: "piatti-gastronomia",
      name: "Piatti Pronti della Gastronomia",
      description: "Primi al forno, parmigiana, caponata e contorni tipici.",
      subcategories: ["Primi & Teglie", "Contorni Siciliani"]
    },
    {
      id: "dolci-tipici",
      name: "Cannoli, Cassate & Prodotti Tipici",
      description: "Ricotta di pecora fresca, pistacchio di Bronte, conserve e cesti.",
      subcategories: ["Dolci Freschi", "Dispensa & Regali"]
    }
  ],

  products: [
    {
      id: "sicilia-arancino-classico",
      category: "arancini-rosticceria",
      subcategory: "Arancini",
      section: "bestseller",
      badge: "Più Richiesto",
      name: "Arancino Siciliano Artigianale",
      price: 3.50,
      shortDesc: "Riso dorato e croccante fuori, cuore ricco e filante preparato secondo ricetta tradizionale.",
      fullDesc: "Disponibile al ragù classico, al burro e prosciutto, al pistacchio o alla norma.",
      images: ["./images/arancino.jpg"],
      variantsLabel: "Gusto / Formato",
      variants: [
        { name: "Al Ragù Classico", priceDelta: 0 },
        { name: "Prosciutto & Mozzarella (al Burro)", priceDelta: 0 },
        { name: "Pistacchio & Speck / Alla Norma", priceDelta: 0.50 },
        { name: "Box Degustazione 6 Arancini Misti", priceDelta: 16.50 }
      ]
    },
    {
      id: "sicilia-parmigiana-caponata",
      category: "piatti-gastronomia",
      subcategory: "Primi & Teglie",
      section: "bestseller",
      badge: "Dal Banco",
      name: "Parmigiana di Melanzane o Caponata Siciliana",
      price: 7.50,
      shortDesc: "Melanzane selezionate, salsa di pomodoro lenta, basilico e formaggi filanti; ideale pronta da gustare.",
      fullDesc: "Porzione gastronomia oppure teglia su ordinazione per pranzi e cene in famiglia.",
      images: ["./images/parmigiana.jpg"],
      variantsLabel: "Porzione",
      variants: [
        { name: "Porzione Singola (circa 300g)", priceDelta: 0 },
        { name: "Vaschetta Famiglia (circa 750g)", priceDelta: 9.50 }
      ]
    },
    {
      id: "sicilia-cannolo-espresso",
      category: "dolci-tipici",
      subcategory: "Dolci Freschi",
      section: "novelty",
      badge: "Riempito al Momento",
      name: "Cannolo Siciliano con Ricotta Fresca",
      price: 3.80,
      shortDesc: "Cialda croccante riempita al momento con crema di ricotta lavorata e granella di pistacchio o gocce di cioccolato.",
      fullDesc: "Riempito solo al momento del ritiro per mantenere intatta tutta la croccantezza della scorza.",
      images: ["./images/cannolo.jpg"],
      variantsLabel: "Finitura",
      variants: [
        { name: "Granella di Pistacchio", priceDelta: 0 },
        { name: "Gocce di Cioccolato & Scorzetta", priceDelta: 0 },
        { name: "Vassoio 6 Cannoli Assortiti", priceDelta: 18.00 }
      ]
    },
    {
      id: "sicilia-vassoio-rosticceria-feste",
      category: "arancini-rosticceria",
      subcategory: "Pezzi di Rosticceria",
      section: "offer",
      badge: "Per Feste & Aperitivi",
      name: "Vassoio Misto Rosticceria Siciliana (12 Pezzi)",
      price: 22.00,
      shortDesc: "Assortimento caldo di mini arancini, pezzi di rosticceria, sfoglie e calzoncini al forno.",
      fullDesc: "Perfetto per aperitivi, compleanni e buffet salati; da prenotare con qualche ora di anticipo.",
      images: ["./images/rosticceria.jpg"],
      variantsLabel: "Dimensione Vassoio",
      variants: [
        { name: "Vassoio Medio (12 pezzi)", priceDelta: 0 },
        { name: "Vassoio Grande (24 pezzi)", priceDelta: 20.00 }
      ]
    }
  ],

  hours: [
    { day: "Lunedì", time: "Chiuso" },
    { day: "Martedì – Sabato", time: "09:30 – 14:00 / 16:30 – 20:00" },
    { day: "Domenica", time: "09:30 – 13:30" }
  ]
};