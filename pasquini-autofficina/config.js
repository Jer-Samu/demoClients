const SITE_DATA = {
  preset: "A2",
  brandHTML: 'AUTOFFICINA <span>PASQUINI</span>',
  plainName: 'Pasquini Simone Autofficina',
  tagline: 'Riparazioni Auto, Tagliandi & Diagnosi Elettronica a Bondeno (FE)',
  whatsappNumber: '390532894283',
  phoneDisplay: '0532 894283',
  address: 'Via Antonio Pironi 124 — 44012 Bondeno (FE)',
  mapEmbedUrl: 'https://www.google.com/maps?q=Via+Antonio+Pironi+124+44012+Bondeno+FE&output=embed',

  openDays: [1, 2, 3, 4, 5, 6],
  openHour: 8,
  closeHour: 19,
  statusOpenText: 'Officina aperta • Meccanica e assistenza su appuntamento',
  statusClosedText: 'Officina chiusa • Prenota un intervento online 24/7',

  yearsExp: 18,
  clientsCount: 1600,
  durationLabel: 'Tempistiche',
  serviceSelectCta: 'Prenota →',

  nav: {
    home: 'Home',
    servizi: 'Interventi & Listino',
    galleria: 'Officina',
    contatti: 'Prenota Intervento',
    ctaButton: 'Prenota Ora'
  },

  home: {
    heroTitle: 'Meccanica precisa, diagnosi chiara e auto sempre efficiente.',
    heroSub: 'In Via Antonio Pironi 124 a Bondeno: tagliandi completi, freni, distribuzione, climatizzazione e diagnosi elettronica per auto e veicoli commerciali, con oltre 160 recensioni di clienti della zona.',
    heroCtaPrimary: 'Prenota in Officina',
    heroCtaSecondary: 'Vedi Interventi & Stime',
    heroImage: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=80',
    floatingCard: {
      label: 'Oltre 160 Recensioni',
      title: 'Lun–Ven 8–12:30 / 14:30–19 · Sab 8:30–12:30',
      cta: 'Richiedi Posto →'
    },
    stats: [
      { value: '160+', label: 'Recensioni positive su Google' },
      { value: '1600+', counter: 'clientsCount', label: 'Interventi eseguiti a Bondeno' },
      { value: 'Sabato', label: 'Aperto anche la mattina 8:30–12:30' }
    ],
    servicesSection: {
      eyebrow: 'Officina Meccanica',
      title: 'Manutenzione e riparazioni su misura',
      sub: 'Seleziona il tipo di intervento e invia la richiesta con targa/modello auto direttamente su WhatsApp.',
      cta: 'Tutti gli interventi →'
    },
    teamSection: {
      eyebrow: 'Metodo di Lavoro',
      title: 'Chiarezza prima di mettere le mani sul mezzo',
      sub: 'Ti spieghiamo cosa serve davvero, cosa può aspettare e quali ricambi vengono montati.'
    },
    reviewsSection: {
      eyebrow: 'Chi Ci Sceglie',
      title: 'La fiducia costruita giorno dopo giorno a Bondeno'
    }
  },

  servicesPage: {
    eyebrow: 'Servizi Autofficina',
    title: 'Manutenzione Ordinaria, Diagnosi & Riparazioni',
    sub: 'Interventi programmati e risoluzione guasti per viaggiare in sicurezza tutto l’anno.',
    faqEyebrow: 'Domande Frequenti',
    faqTitle: 'Informazioni utili per chi porta l’auto in officina'
  },

  galleryPage: {
    eyebrow: 'In Officina',
    title: 'Attrezzatura, Motori & Dettagli di Lavorazione',
    sub: 'Via Antonio Pironi 124, Bondeno (FE).'
  },

  booking: {
    eyebrow: 'Prenotazione Rapida',
    title: 'Richiedi un appuntamento o un preventivo',
    sub: 'Indica l’intervento necessario, il modello del mezzo e la fascia oraria preferita: apriremo subito il messaggio su WhatsApp.',
    operatorLabel: 'Tipologia veicolo',
    operatorWhatsappLabel: 'Veicolo',
    operatorOptions: ['Auto / Utilitaria', 'Station Wagon / SUV', 'Furgone / Veicolo commerciale', 'Altro'],
    serviceLabel: 'Intervento richiesto',
    notesLabel: 'Modello auto, alimentazione o sintomi del problema',
    notesPlaceholder: 'Es. Fiat Panda 1.2 benzina, spia motore accesa o tagliando dei 90.000 km...',
    submitText: 'Invia Richiesta su WhatsApp →',
    timeSlots: [
      'Mattina (08:00 - 12:30)',
      'Pomeriggio (14:30 - 19:00)',
      'Sabato Mattina (08:30 - 12:30)'
    ]
  },

  serviceCategories: [
    { id: 'all', label: 'Tutti gli interventi' },
    { id: 'tagliandi', label: 'Tagliandi & Freni' },
    { id: 'motore', label: 'Motore, Diagnosi & Clima' },
    { id: 'sospensioni', label: 'Assetto, Sospensioni & Pre-Revisione' }
  ],

  services: [
    { id: 'tagliando-completo', category: 'tagliandi', name: 'Tagliando Completo (Olio + Filtri)', price: 'da €130', duration: '1–1,5 ore', featured: true, desc: 'Sostituzione olio motore, filtro olio, filtro aria, filtro abitacolo, azzeramento service e controllo generale livelli e sicurezza.' },
    { id: 'freni-dischi', category: 'tagliandi', name: 'Freni: Pastiglie e/o Dischi Anteriori/Posteriori', price: 'da €90', duration: '1–2 ore', featured: true, desc: 'Controllo spessore, sostituzione componenti usurati, pulizia pinze e verifica efficienza impianto frenante.' },
    { id: 'diagnosi-elettronica', category: 'motore', name: 'Diagnosi Elettronica Centraline & Spie', price: 'da €35', duration: '30–45 min', featured: true, desc: 'Lettura codici errore, verifica sensori, impianto di alimentazione e individuazione mirata del guasto.' },
    { id: 'climatizzatore-clima', category: 'motore', name: 'Ricarica & Controllo Impianto Climatizzazione', price: 'da €60', duration: '45 min', featured: false, desc: 'Recupero gas, verifica tenuta, vuoto e ricarica climatizzatore per aria fresca e pulita in abitacolo.' },
    { id: 'distribuzione-pompa', category: 'motore', name: 'Kit Distribuzione & Pompa Acqua', price: 'Su preventivo', duration: 'Su appuntamento', featured: false, desc: 'Sostituzione cinghia o catena di distribuzione, tendicinghia e pompa acqua secondo le scadenze del costruttore.' },
    { id: 'pre-revisione-sospensioni', category: 'sospensioni', name: 'Controllo Pre-Revisione, Braccetti & Ammortizzatori', price: 'da €40', duration: '45 min', featured: false, desc: 'Verifica giochi sospensioni, cuffie, silent block, luci, tergicristalli e componenti soggetti a controllo revisione.' }
  ],

  team: [
    { name: 'Diagnosi Senza Tiro a Indovinare', role: 'Approccio Tecnico', bio: 'Prima di sostituire un pezzo verifichiamo la causa reale così eviti spese inutili e riparazioni ripetute.', img: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=600&q=80' },
    { name: 'Manutenzione Preventiva', role: 'Affidabilità nel Tempo', bio: 'Ti segnaliamo con onestà cosa va fatto subito per la sicurezza e cosa può attendere il prossimo controllo.', img: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=600&q=80' },
    { name: 'Comodità Anche il Sabato', role: 'Orari Vicini a Chi Lavora', bio: 'Aperti dal lunedì al venerdì con pausa pranzo e anche il sabato mattina fino alle 12:30.', img: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=600&q=80' }
  ],

  reviews: [
    { author: 'Cliente Locale', role: 'Bondeno (FE)', text: 'Officina seria, competente e trasparente. Ti dicono sempre le cose come stanno e lavorano con cura.' },
    { author: 'Automobilista', role: 'Tagliando & Manutenzione', text: 'Punto di riferimento in Via Pironi da anni: lavori fatti bene, tempi rispettati e prezzi onesti.' },
    { author: 'Cliente Abituale', role: 'Diagnosi & Riparazione', text: 'Problema risolto velocemente senza inutili giri di parole. Una garanzia qui a Bondeno.' }
  ],

  galleryCategories: [
    { id: 'all', label: 'Tutte le foto' },
    { id: 'meccanica', label: 'Meccanica & Motori' },
    { id: 'officina', label: 'Area Lavoro' }
  ],

  gallery: [
    { cat: 'meccanica', title: 'Controllo e manutenzione meccanica su auto', img: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=800&q=80' },
    { cat: 'officina', title: 'Interventi su ruote, freni e assetto', img: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=800&q=80' },
    { cat: 'meccanica', title: 'Verifica componenti e affidabilità su strada', img: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80' },
    { cat: 'officina', title: 'Assistenza per auto di famiglia e lavoro', img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80' }
  ],

  faqs: [
    { q: 'Devo prendere appuntamento prima di passare?', a: 'Per tagliandi e interventi programmati è sempre meglio fissare giorno e ora così ti garantiamo i tempi giusti senza farti aspettare.' },
    { q: 'Fate anche controlli prima della revisione periodica?', a: 'Sì, controlliamo luci, freni, gomme, sospensioni e spie in modo da arrivare alla revisione senza sorprese.' },
    { q: 'Siete aperti anche il sabato?', a: 'Sì, siamo aperti anche il sabato mattina dalle 08:30 alle 12:30.' }
  ],

  hoursSchedule: [
    { day: 'Lunedì – Venerdì', time: '08:00 – 12:30 / 14:30 – 19:00' },
    { day: 'Sabato', time: '08:30 – 12:30' },
    { day: 'Domenica', time: 'Chiuso' }
  ]
};