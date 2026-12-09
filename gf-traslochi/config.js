const SITE_DATA = {
  preset: "A1",
  brandHTML: 'GF <span>TRASLOCHI</span>',
  plainName: 'GF traslochi e trasporti',
  tagline: 'Traslochi Casa, Uffici & Trasporti Dedicati a Ferrara e Provincia',
  whatsappNumber: '393405243786',
  phoneDisplay: '340 524 3786',
  address: 'Ferrara e Provincia (FE)',
  mapEmbedUrl: 'https://www.google.com/maps?q=Ferrara+FE&output=embed',

  openDays: [1, 2, 3, 4, 5, 6],
  openHour: 8,
  closeHour: 20,
  statusOpenText: 'Operativi • Traslochi e trasporti a Ferrara e provincia',
  statusClosedText: 'Preventivi aperti • Scrivici su WhatsApp per data e sopralluogo',

  yearsExp: 12,
  clientsCount: 1400,
  durationLabel: 'Organizzazione',
  serviceSelectCta: 'Preventivo →',

  nav: {
    home: 'Home',
    servizi: 'Servizi Trasloco',
    galleria: 'Mezzi & Lavoro',
    contatti: 'Chiedi Preventivo',
    ctaButton: 'Preventivo Rapido'
  },

  home: {
    heroTitle: 'Traslochi e trasporti senza stress a Ferrara e in tutta la provincia.',
    heroSub: '56 recensioni a 5 stelle: imballaggi protetti, smontaggio e rimontaggio arredi, mezzi dedicati e gestione puntuale per abitazioni, uffici e spostamenti mirati.',
    heroCtaPrimary: 'Richiedi Preventivo Gratuito',
    heroCtaSecondary: 'Scopri i Servizi',
    heroImage: 'https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=1000&q=80',
    floatingCard: {
      label: '56 Recensioni · 5.0 / 5',
      title: 'Lun–Sab 08:00–20:00 • 340 524 3786',
      cta: 'Scrivi su WhatsApp →'
    },
    stats: [
      { value: '5.0 / 5', label: '56 recensioni tutte a 5 stelle' },
      { value: '1400+', counter: 'clientsCount', label: 'Traslochi e trasporti completati' },
      { value: 'Lun–Sab', label: 'Operativi dalle 08:00 alle 20:00' }
    ],
    servicesSection: {
      eyebrow: 'Servizi Operativi',
      title: 'Dal singolo trasporto al trasloco chiavi in mano',
      sub: 'Scegli il servizio più vicino alle tue esigenze e invia dettagli, piani e zona su WhatsApp.',
      cta: 'Vedi tutti i servizi →'
    },
    teamSection: {
      eyebrow: 'Come Lavoriamo',
      title: 'Cura dei mobili, puntualità e zero improvvisazioni',
      sub: 'Ogni oggetto viene protetto e movimentato con metodo, rispettando tempi concordati e spazi.'
    },
    reviewsSection: {
      eyebrow: 'Valutazioni Reali',
      title: 'Cosa dicono i clienti a Ferrara e provincia'
    }
  },

  servicesPage: {
    eyebrow: 'Traslochi & Trasporti',
    title: 'Soluzioni Complete per Casa, Uffici & Merci',
    sub: 'Organizzazione su misura in base al volume degli arredi, ai piani e alla distanza.',
    faqEyebrow: 'Domande Frequenti',
    faqTitle: 'Tutto quello che serve sapere prima di traslocare'
  },

  galleryPage: {
    eyebrow: 'Sul Campo',
    title: 'Movimentazione, Imballaggio & Logistica',
    sub: 'Ferrara e Provincia (FE).'
  },

  booking: {
    eyebrow: 'Preventivo Veloce',
    title: 'Chiedi una stima per il tuo trasloco o trasporto',
    sub: 'Compila i dettagli principali: prepareremo il messaggio da inviare subito su WhatsApp al 340 524 3786.',
    operatorLabel: 'Tipologia servizio',
    operatorWhatsappLabel: 'Servizio',
    operatorOptions: ['Trasloco appartamento / casa', 'Trasloco ufficio / attività', 'Trasporto mobili / colli dedicati', 'Sgombero / movimentazione'],
    serviceLabel: 'Formula richiesta',
    notesLabel: 'Partenza, arrivo, piano/ascensore e data indicativa',
    notesPlaceholder: 'Es. Da Ferrara a Bondeno, 2° piano senza ascensore, camera da letto + cucina + scatoloni...',
    submitText: 'Invia Richiesta su WhatsApp →',
    timeSlots: [
      'Mattina (08:00 - 12:30)',
      'Pomeriggio (14:00 - 19:00)',
      'Data da concordare'
    ]
  },

  serviceCategories: [
    { id: 'all', label: 'Tutti i servizi' },
    { id: 'traslochi', label: 'Traslochi Casa & Uffici' },
    { id: 'trasporti', label: 'Trasporti & Consegne' },
    { id: 'arredi', label: 'Smontaggio, Montaggio & Imballo' }
  ],

  services: [
    { id: 'trasloco-completo-casa', category: 'traslochi', name: 'Trasloco Completo Abitazioni & Appartamenti', price: 'Su preventivo', duration: 'Su sopralluogo', featured: true, desc: 'Gestione organizzata del trasloco domestico a Ferrara e provincia, con protezione degli arredi e trasporto sicuro fino alla nuova casa.' },
    { id: 'trasloco-uffici-attivita', category: 'traslochi', name: 'Trasloco Uffici, Studi & Locali Commerciali', price: 'Su preventivo', duration: 'Pianificato', featured: true, desc: 'Spostamento ordinato di scrivanie, archivi, attrezzature e postazioni di lavoro riducendo al minimo il fermo attività.' },
    { id: 'trasporto-dedicato', category: 'trasporti', name: 'Trasporti Dedicati & Consegne Regionali/Locali', price: 'Su preventivo', duration: 'Rapido', featured: true, desc: 'Trasporto mirato di mobili, elettrodomestici, bancali o carichi singoli con mezzo dedicato senza attese inutili.' },
    { id: 'smontaggio-rimontaggio-imballo', category: 'arredi', name: 'Smontaggio, Rimontaggio Mobili & Imballaggio', price: 'Su preventivo', duration: 'Su misura', featured: false, desc: 'Smontaggio accurato, imballaggio protettivo con pluriball/cartoni e rimontaggio finale degli arredi.' },
    { id: 'movimentazione-interna', category: 'arredi', name: 'Movimentazione Arredi Pesanti o Singoli Pezzi', price: 'Su preventivo', duration: 'Su richiesta', featured: false, desc: 'Spostamento sicuro tra piani o stanze di arredi ingombranti, cucine, armadi o attrezzature.' }
  ],

  team: [
    { name: 'Massima Cura dei Beni', role: 'Protezione & Attenzione', bio: 'Trattiamo ogni mobile e ogni scatolone come se fosse nostro, riducendo al minimo il rischio di urti o graffi.', img: 'https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=600&q=80' },
    { name: 'Rispetto dei Tempi', role: 'Puntualità Operativa', bio: 'Pianifichiamo insieme giorni, orari e accessi così sai sempre cosa aspettarti.', img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80' },
    { name: 'Contatto Diretto', role: '340 524 3786', bio: 'Parli direttamente con chi organizza ed esegue il lavoro, senza passaggi burocratici.', img: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=600&q=80' }
  ],

  reviews: [
    { author: 'Cliente Ferrara', role: 'Trasloco Appartamento', text: 'Puntuali, educati e super attenti con tutti i mobili. Trasloco filato liscio senza un graffio.' },
    { author: 'Cliente Provincia FE', role: 'Trasloco & Montaggio', text: 'Cinque stelle meritate: veloci, precisi e disponibili. Li richiamerei ad occhi chiusi.' },
    { author: 'Privato', role: 'Trasporto Dedicato', text: 'Servizio serio e affidabile, prezzo chiaro e lavoro svolto con grande cura.' }
  ],

  galleryCategories: [
    { id: 'all', label: 'Tutte le foto' },
    { id: 'logistica', label: 'Trasporti & Mezzi' },
    { id: 'casa', label: 'Traslochi & Arredi' }
  ],

  gallery: [
    { cat: 'logistica', title: 'Organizzazione e trasporto su misura', img: 'https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=800&q=80' },
    { cat: 'casa', title: 'Cura degli spazi e degli arredi domestici', img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80' },
    { cat: 'logistica', title: 'Movimentazione e carico protetto', img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80' },
    { cat: 'casa', title: 'Assistenza in tutta la provincia di Ferrara', img: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=800&q=80' }
  ],

  faqs: [
    { q: 'Come viene calcolato il preventivo per un trasloco?', a: 'Dipende dal volume degli arredi, dall’eventuale smontaggio/rimontaggio, dai piani/ascensore e dalla distanza: scrivici su WhatsApp al 340 524 3786 con i dettagli.' },
    { q: 'Lavorate solo a Ferrara città?', a: 'No, operiamo a Ferrara e in tutta la provincia.' },
    { q: 'Posso chiedere anche solo un trasporto specifico?', a: 'Sì, puoi richiedere sia un trasloco completo sia trasporti o movimentazioni mirate.' }
  ],

  hoursSchedule: [
    { day: 'Lunedì – Sabato', time: '08:00 – 20:00' },
    { day: 'Domenica', time: 'Chiuso' }
  ]
};