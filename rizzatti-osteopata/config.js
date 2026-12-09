const SITE_DATA = {
  preset: "A4",
  brandHTML: 'STUDIO <span>RIZZATTI</span>',
  plainName: 'Giacomo Rizzatti - Osteopata AIOC/ICO',
  tagline: 'Osteopatia & Trattamenti Personalizzati a Bondeno (FE)',
  whatsappNumber: '393206257945',
  phoneDisplay: '320 625 7945',
  address: 'Via Teodoro Bonati 32 — 44012 Bondeno (FE)',
  mapEmbedUrl: 'https://www.google.com/maps?q=Via+Teodoro+Bonati+32+44012+Bondeno+FE&output=embed',

  openDays: [1, 2, 3, 4, 5],
  openHour: 9,
  closeHour: 20,
  statusOpenText: 'Studio attivo • Riceve su appuntamento a Bondeno',
  statusClosedText: 'Studio chiuso • Richiedi un appuntamento su WhatsApp',

  yearsExp: 8,
  clientsCount: 900,
  durationLabel: 'Durata seduta',
  serviceSelectCta: 'Prenota →',

  nav: {
    home: 'Home',
    servizi: 'Trattamenti',
    galleria: 'Lo Studio',
    contatti: 'Prenota Visita',
    ctaButton: 'Prenota Seduta'
  },

  home: {
    heroTitle: 'Ritrova mobilità, sollievo e benessere con un percorso osteopatico su misura.',
    heroSub: 'In Via Teodoro Bonati 32 a Bondeno: valutazione osteopatica e trattamenti mirati per disturbi muscolo-scheletrici, postura, tensioni e recupero funzionale, con approccio AIOC/ICO.',
    heroCtaPrimary: 'Prenota una Seduta',
    heroCtaSecondary: 'Scopri i Trattamenti',
    heroImage: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80',
    floatingCard: {
      label: 'Studio a Bondeno',
      title: 'Lun–Ven su appuntamento • Via T. Bonati 32',
      cta: 'Scrivi Ora →'
    },
    stats: [
      { value: 'AIOC/ICO', label: 'Formazione e standard osteopatici' },
      { value: '900+', counter: 'clientsCount', label: 'Pazienti seguiti tra Bondeno e provincia' },
      { value: '45–60m', label: 'Ascolto, valutazione e trattamento' }
    ],
    servicesSection: {
      eyebrow: 'Percorsi & Trattamenti',
      title: 'Interventi osteopatici mirati alla persona',
      sub: 'Ogni seduta parte dall’ascolto della storia clinica e dalla valutazione manuale per individuare l’origine del disturbo.',
      cta: 'Tutti i trattamenti →'
    },
    teamSection: {
      eyebrow: 'Metodo dello Studio',
      title: 'Ascolto, precisione manuale e continuità',
      sub: 'Un percorso chiaro e rispettoso dei tempi del corpo, pensato per adulti, sportivi e chi lavora molte ore alla scrivania o in piedi.'
    },
    reviewsSection: {
      eyebrow: 'Riscontri dei Pazienti',
      title: 'Chi si affida allo studio a Bondeno'
    }
  },

  servicesPage: {
    eyebrow: 'Trattamenti Osteopatici',
    title: 'Valutazione & Trattamenti su Misura',
    sub: 'Percorsi personalizzati per dolori articolari, rigidità, sovraccarichi posturali e recupero.',
    faqEyebrow: 'Domande Frequenti',
    faqTitle: 'Cosa sapere prima della prima seduta'
  },

  galleryPage: {
    eyebrow: 'Spazi & Approccio',
    title: 'Ambiente Riservato e Accogliente a Bondeno',
    sub: 'Via Teodoro Bonati 32, 44012 Bondeno (FE).'
  },

  booking: {
    eyebrow: 'Appuntamenti Diretti',
    title: 'Richiedi giorno e fascia oraria',
    sub: 'Seleziona il motivo della visita e la fascia oraria preferita: invierai subito il messaggio su WhatsApp allo studio.',
    operatorLabel: 'Profilo / Esigenza',
    operatorWhatsappLabel: 'Profilo',
    operatorOptions: ['Prima visita / Valutazione', 'Ritorno / Controllo', 'Lavoratore sedentario / Postura', 'Sportivo / Attività fisica'],
    serviceLabel: 'Tipo di trattamento',
    notesLabel: 'Sintomi principali o disponibilità oraria (opzionale)',
    notesPlaceholder: 'Es. Dolore lombare o cervicale da qualche settimana, preferenza pomeriggio...',
    submitText: 'Invia Richiesta su WhatsApp →',
    timeSlots: [
      'Mattina Mar / Gio (09:00 - 13:00)',
      'Pomeriggio Lun / Mer / Ven (14:00 - 17:00)',
      'Sera Lun / Mer / Ven (17:00 - 20:00)'
    ]
  },

  serviceCategories: [
    { id: 'all', label: 'Tutti i trattamenti' },
    { id: 'valutazione', label: 'Prima Visita & Dolori' },
    { id: 'postura', label: 'Postura & Lavoro' },
    { id: 'sport', label: 'Sport & Recupero' }
  ],

  services: [
    { id: 'prima-visita-osteopatica', category: 'valutazione', name: 'Prima Valutazione Osteopatica & Trattamento', price: 'Su richiesta', duration: '60 min', featured: true, desc: 'Anamnesi completa, test osteopatici, individuazione delle aree di restrizione e primo trattamento manuale mirato.' },
    { id: 'trattamento-colonna-cervicale', category: 'valutazione', name: 'Trattamento Cervicalgia, Dorsalgia & Lombalgia', price: 'Su richiesta', duration: '45–50 min', featured: true, desc: 'Tecniche manuali dolci e mirate per ridurre tensioni muscolari, rigidità vertebrale e fastidi ricorrenti.' },
    { id: 'postura-lavoro-stress', category: 'postura', name: 'Riarmonizzazione Posturale & Tensioni da Lavoro', price: 'Su richiesta', duration: '45–50 min', featured: true, desc: 'Indicato per chi passa molte ore al pc, alla guida o in piedi, con consigli pratici per la vita quotidiana.' },
    { id: 'trattamento-articolare-fasciale', category: 'postura', name: 'Trattamento Fasciale & Mobilità Articolare', price: 'Su richiesta', duration: '45 min', featured: false, desc: 'Lavoro sulle fasce e sulle articolazioni periferiche per migliorare fluidità di movimento e leggerezza.' },
    { id: 'supporto-sportivo-recupero', category: 'sport', name: 'Osteopatia per Sportivi & Recupero Funzionale', price: 'Su richiesta', duration: '45–60 min', featured: false, desc: 'Supporto alla mobilità, prevenzione dei sovraccarichi e accompagnamento nel recupero dopo sforzi o infortuni.' }
  ],

  team: [
    { name: 'Analisi Globale della Persona', role: 'Approccio Osteopatico', bio: 'Non ci limitiamo al punto che fa male: valutiamo come interagiscono postura, movimento e abitudini quotidiane.', img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=600&q=80' },
    { name: 'Trattamento Rispettoso e Mirato', role: 'Tecniche Manuali', bio: 'Ogni tecnica viene scelta in base alla persona, all’età e alla fase del disturbo, con spiegazioni chiare in ogni passaggio.', img: 'https://images.unsplash.com/photo-1519824145371-296894a0daa9?auto=format&fit=crop&w=600&q=80' },
    { name: 'Orari Chiari a Bondeno', role: 'Ricevimento su Appuntamento', bio: 'Studio in Via Teodoro Bonati 32, facilmente raggiungibile e con fasce orarie sia mattutine che pomeridiane/serali.', img: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=600&q=80' }
  ],

  reviews: [
    { author: 'Paziente Locale', role: 'Bondeno (FE)', text: 'Professionista attento, calmo e competente. Ti ascolta davvero e ti spiega con chiarezza cosa sta trattando.' },
    { author: 'Paziente Seguito', role: 'Cervicale & Postura', text: 'Già dopo le prime sedute ho sentito un miglioramento netto nella mobilità e nella qualità delle giornate.' },
    { author: 'Paziente di Zona', role: 'Trattamento Osteopatico', text: 'Studio curato, puntualità negli appuntamenti e grande serietà. Un punto di riferimento a Bondeno.' }
  ],

  galleryCategories: [
    { id: 'all', label: 'Tutte le foto' },
    { id: 'studio', label: 'Studio & Benessere' },
    { id: 'trattamenti', label: 'Movimento & Cura' }
  ],

  gallery: [
    { cat: 'studio', title: 'Valutazione e cura personalizzata a Bondeno', img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80' },
    { cat: 'trattamenti', title: 'Tecniche manuali per mobilità e sollievo', img: 'https://images.unsplash.com/photo-1519824145371-296894a0daa9?auto=format&fit=crop&w=800&q=80' },
    { cat: 'studio', title: 'Spazio tranquillo dedicato al paziente', img: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80' },
    { cat: 'trattamenti', title: 'Prevenzione e benessere quotidiano', img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80' }
  ],

  faqs: [
    { q: 'Cosa devo portare o indossare alla prima seduta?', a: 'È consigliabile indossare abbigliamento comodo (tuta, leggings o pantaloni elastici) ed eventualmente portare esami, referti o visite recenti se disponibili.' },
    { q: 'L’osteopatia sostituisce il medico o la fisioterapia?', a: 'No, l’osteopatia è un approccio manuale complementare che collabora con le altre figure sanitarie e mediche in base alle necessità del paziente.' },
    { q: 'Come posso prenotare o spostare un appuntamento?', a: 'Puoi scrivere direttamente su WhatsApp o chiamare al numero 320 625 7945 per concordare giorno e orario.' }
  ],

  hoursSchedule: [
    { day: 'Lunedì', time: '14:00 – 20:00' },
    { day: 'Martedì', time: '09:00 – 13:00' },
    { day: 'Mercoledì', time: '14:00 – 20:00' },
    { day: 'Giovedì', time: '09:00 – 13:00' },
    { day: 'Venerdì', time: '14:00 – 20:00' },
    { day: 'Sabato – Domenica', time: 'Chiuso' }
  ]
};