const STORE_CONFIG = {
  preset: "B7",
  business: {
    name: "La Ricicletta",
    logoText: "LA RICICLETTA",
    logoSub: "NOLEGGIO BICI & CICLOFFICINA · FERRARA",
    tagline: "Noleggio biciclette per cittadini e turisti, ciclofficina rapida, ricambi e pacchetti manutenzione in Via Mario Poledrelli 21 a Ferrara.",
    phoneDisplay: "329 047 7971",
    whatsappNumber: "393290477971",
    address: "Via Mario Poledrelli 21 — 44121 Ferrara (FE)",
    mapsEmbedUrl: "https://www.google.com/maps?q=Via+Mario+Poledrelli+21+44121+Ferrara+FE&output=embed",
    currency: "€",
    enableDelivery: false,
    pickupTimeEstimate: "Ritiro e consegna mezzi in Via Mario Poledrelli 21 (zona Stazione / Centro Ferrara)",
    serviceInfoText: "Seleziona le biciclette da noleggiare (mezza giornata, giornata intera o weekend) oppure gli interventi di ciclofficina e invia la richiesta su WhatsApp al 329 047 7971 per bloccare la disponibilità."
  },

  labels: {
    searchPlaceholder: "Cerca city bike, e-bike, tandem, seggiolini o interventi officina...",
    cartButtonLabel: "Prenota",
    navHome: "Home",
    navCatalog: "Noleggio & Tariffe",
    navOffers: "Pacchetti & Weekend",
    navInfo: "Sede & Orari",
    drawerTitle: "Riepilogo Prenotazione",
    pickupBannerText: "Ritiro in Sede a Ferrara",
    customerNamePlaceholder: "Il tuo Nome e Cognome",
    notesPlaceholder: "Data e ora di ritiro, durata noleggio, altezza o richiesta caschi/seggiolini...",
    whatsappBtnText: "Blocca Disponibilità su WhatsApp",
    addBtnText: "+ Seleziona",
    detailAddBtnText: "Aggiungi alla Prenotazione",
    emptyCartTitle: "Nessun mezzo o servizio selezionato",
    emptyCartSub: "Scegli dal listino qui sotto per calcolare il totale e bloccare le bici su WhatsApp.",
    catalogKicker: "Listino Noleggio & Ciclofficina",
    catalogTitle: "Noleggio Bici, E-Bike & Riparazioni — La Ricicletta Ferrara",
    infoKicker: "Via Mario Poledrelli 21 · Ferrara",
    infoTitle: "Dove Siamo & Orari",
    infoServiceBoxTitle: "🚲 Prenotazione Noleggio Bici & Assistenza Rapida",
    footerNote: "La Ricicletta — Via Mario Poledrelli 21, 44121 Ferrara (FE)."
  },

  homeSections: {
    bestKicker: "Listino Ufficiale Ferrara",
    bestTitle: "Noleggio Bici, E-Bike & Officina",
    bestCta: "Vedi tutto il listino →",
    novKicker: "Accessori & Famiglie",
    novTitle: "Seggiolini, Lucchetti & Ricambi",
    novCta: "Vedi accessori →",
    offKicker: "Tariffe Speciali",
    offTitle: "Pacchetti Weekend & Gruppi",
    offCta: "Vedi pacchetti →"
  },

  announcements: [
    { text: "🚲 Noleggio bici a pochi minuti dalla Stazione e dalle Mura di Ferrara — Via Mario Poledrelli 21", link: "info.html" },
    { text: "📲 Blocca subito la disponibilità su WhatsApp al 329 047 7971", link: "catalogo.html" }
  ],

  heroSlides: [
    {
      badge: "NOLEGGIO BICI & CICLOFFICINA · FERRARA",
      title: "Gira Ferrara in bicicletta: noleggio rapido e ciclofficina in centro.",
      subtitle: "Scegli modello e durata dal listino, aggiungi eventuali seggiolini o caschi e invia la prenotazione direttamente su WhatsApp.",
      ctaText: "Vedi Listino Noleggio →",
      ctaLink: "catalogo.html",
      secondaryText: "Dove Siamo",
      secondaryLink: "info.html",
      image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=1400&q=80"
    }
  ],

  categories: [
    {
      id: "noleggio-bici",
      name: "Noleggio Biciclette",
      description: "City bike, bici da trekking, bici bimbo e soluzioni per visitare Ferrara.",
      subcategories: ["City Bike", "E-Bike & Trekking", "Bimbo & Famiglia"]
    },
    {
      id: "ciclofficina",
      name: "Ciclofficina & Tagliandi",
      description: "Riparazioni rapide, camere d'aria, freni e messa a punto.",
      subcategories: ["Interventi Rapidi", "Check-Up Completo"]
    },
    {
      id: "pacchetti-weekend",
      name: "Pacchetti Weekend & Gruppi",
      description: "Tariffe agevolate per più giorni o piccoli gruppi.",
      subcategories: ["Weekend", "Gruppi"]
    }
  ],

  products: [
    {
      id: "ricicletta-city-bike",
      category: "noleggio-bici",
      subcategory: "City Bike",
      section: "bestseller",
      badge: "NOLEGGIO 01",
      name: "City Bike Ferrara (Lucchetto incluso)",
      price: 12.00,
      shortDesc: "Bicicletta comoda e scorrevole per muoversi in centro e lungo le Mura Estensi, completa di lucchetto di sicurezza.",
      fullDesc: "Ideale per visitare il centro storico di Ferrara in libertà. Disponibile in diverse misure telaio.",
      images: ["https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Durata Noleggio",
      variants: [
        { name: "Giornata Intera (1 giorno)", priceDelta: 0 },
        { name: "Mezza Giornata (fino a 4 ore)", priceDelta: -4.00 },
        { name: "Formula Weekend (2 giorni)", priceDelta: 9.00 }
      ]
    },
    {
      id: "ricicletta-ebike-pedalata-assistita",
      category: "noleggio-bici",
      subcategory: "E-Bike & Trekking",
      section: "bestseller",
      badge: "NOLEGGIO 02",
      name: "E-Bike a Pedalata Assistita",
      price: 28.00,
      shortDesc: "Batteria ad ampia autonomia, ideale per escursioni lunghe, ciclovia Destra Po e percorsi fuori porta.",
      fullDesc: "Consegnata carica al 100% con lucchetto rinforzato e assistenza su misura.",
      images: ["https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Durata Noleggio",
      variants: [
        { name: "Giornata Intera", priceDelta: 0 },
        { name: "Formula Weekend (2 giorni)", priceDelta: 22.00 }
      ]
    },
    {
      id: "ricicletta-bici-bimbo-seggiolino",
      category: "noleggio-bici",
      subcategory: "Bimbo & Famiglia",
      section: "novelty",
      badge: "FAMIGLIA",
      name: "Bici Bambino o Seggiolino Omologato",
      price: 8.00,
      shortDesc: "Biciclette per bambini oppure montaggio seggiolino posteriore/anteriore omologato su bici adulto.",
      fullDesc: "Soluzione pratica per famiglie in visita a Ferrara; casco incluso su richiesta.",
      images: ["https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Opzione",
      variants: [
        { name: "Bici Bimbo (1 giorno)", priceDelta: 0 },
        { name: "Solo Seggiolino + Casco", priceDelta: -3.00 }
      ]
    },
    {
      id: "ricicletta-tagliando-ciclofficina",
      category: "ciclofficina",
      subcategory: "Check-Up Completo",
      section: "bestseller",
      badge: "OFFICINA",
      name: "Check-Up Completo & Registrazione Freni/Cambio",
      price: 20.00,
      shortDesc: "Controllo generale sicurezza, regolazione freni e cambio, gonfiaggio e lubrificazione trasmissione.",
      fullDesc: "Intervento rapido in ciclofficina per rimettere in perfetta efficienza la tua bici.",
      images: ["https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Intervento",
      variants: [
        { name: "Check-Up Base", priceDelta: 0 },
        { name: "Check-Up + Sostituzione Camera d'Aria", priceDelta: 8.00 }
      ]
    },
    {
      id: "ricicletta-pacchetto-coppia-weekend",
      category: "pacchetti-weekend",
      subcategory: "Weekend",
      section: "offer",
      badge: "OFFERTA",
      name: "Pacchetto Coppia: 2 City Bike per Tutto il Weekend",
      price: 38.00,
      oldPrice: 44.00,
      shortDesc: "Due biciclette city bike ritirabili il sabato mattina con riconsegna la domenica sera.",
      fullDesc: "Tariffa agevolata per coppie o amici che passano il fine settimana a Ferrara.",
      images: ["https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=900&q=80"],
      variantsLabel: "Extra",
      variants: [
        { name: "2 City Bike Standard", priceDelta: 0 },
        { name: "2 City Bike + 2 Caschi", priceDelta: 4.00 }
      ]
    }
  ],

  hours: [
    { day: "Lunedì – Sabato", time: "09:00 – 13:00 / 15:00 – 19:00" },
    { day: "Domenica", time: "Su prenotazione noleggio" }
  ]
};