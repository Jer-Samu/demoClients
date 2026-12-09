const SITE_DATA = {
  preset: "A3",
  brandHTML: 'BOUTIQUE <span>DEL BENESSERE</span>',
  plainName: 'Boutique del Benessere',
  tagline: 'Estetica, Cura della Persona & Relax a Bondeno (FE)',
  whatsappNumber: '393492855720',
  phoneDisplay: '349 285 5720',
  address: 'Via Antonio Pironi 110/C — 44012 Bondeno (FE)',
  mapEmbedUrl: 'https://www.google.com/maps?q=Via+Antonio+Pironi+110+44012+Bondeno+FE&output=embed',

  openDays: [1, 2, 3, 4, 5, 6],
  openHour: 9,
  closeHour: 19,
  statusOpenText: 'Centro aperto • Trattamenti e consulenze su appuntamento',
  statusClosedText: 'Centro chiuso • Prenota il tuo trattamento su WhatsApp',

  yearsExp: 10,
  clientsCount: 1200,
  durationLabel: 'Durata',
  serviceSelectCta: 'Prenota →',

  nav: {
    home: 'Home',
    servizi: 'Trattamenti',
    galleria: 'Il Centro',
    contatti: 'Prenota',
    ctaButton: 'Prenota Ora'
  },

  home: {
    heroTitle: 'Il tuo momento di cura, armonia e bellezza a Bondeno.',
    heroSub: 'In Via Antonio Pironi 110/C: trattamenti viso e corpo, manicure, pedicure e momenti dedicati al benessere, con prenotazione rapida direttamente su WhatsApp.',
    heroCtaPrimary: 'Prenota un Trattamento',
    heroCtaSecondary: 'Scopri i Servizi',
    heroImage: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80',
    floatingCard: {
      label: 'Prenotazioni Dirette',
      title: 'Lun–Sab su appuntamento • Via Pironi 110/C',
      cta: 'Scrivi Ora →'
    },
    stats: [
      { value: '1200+', counter: 'clientsCount', label: 'Clienti seguiti con cura' },
      { value: 'Lun–Sab', label: 'Fasce orarie flessibili' },
      { value: '100%', label: 'Attenzione e riservatezza' }
    ],
    servicesSection: {
      eyebrow: 'Menu Trattamenti',
      title: 'Cura del viso, del corpo e dei dettagli',
      sub: 'Scegli il trattamento desiderato e invia subito la richiesta per il giorno e l’orario che preferisci.',
      cta: 'Vedi tutti i trattamenti →'
    },
    teamSection: {
      eyebrow: 'La Filosofia',
      title: 'Un ambiente curato dove staccare davvero',
      sub: 'Ogni seduta è pensata per offrirti risultati visibili e una pausa autentica dalla routine.'
    },
    reviewsSection: {
      eyebrow: 'Recensioni',
      title: 'Chi sceglie Boutique del Benessere'
    }
  },

  servicesPage: {
    eyebrow: 'Trattamenti Estetici',
    title: 'Estetica Base, Viso, Corpo & Benessere',
    sub: 'Soluzioni personalizzate per la cura quotidiana o per un’occasione speciale.',
    faqEyebrow: 'Domande Frequenti',
    faqTitle: 'Info utili per prenotare'
  },

  galleryPage: {
    eyebrow: 'Atmosfera & Dettagli',
    title: 'Benessere & Cura in Via Pironi',
    sub: 'Via Antonio Pironi 110/C, 44012 Bondeno (FE).'
  },

  booking: {
    eyebrow: 'Appuntamento Rapido',
    title: 'Prenota il tuo trattamento',
    sub: 'Indica il servizio, il giorno e la fascia oraria: invierai subito il messaggio su WhatsApp al numero 349 285 5720.',
    operatorLabel: 'Preferenza operatrice / fascia',
    operatorWhatsappLabel: 'Preferenza',
    operatorOptions: ['Prima disponibilità', 'Mattina', 'Pomeriggio'],
    serviceLabel: 'Trattamento richiesto',
    notesLabel: 'Note o richieste particolari (opzionale)',
    notesPlaceholder: 'Es. Preferenza giorno, evento speciale o richieste specifiche...',
    submitText: 'Invia Richiesta su WhatsApp →',
    timeSlots: [
      'Mattina (09:00 - 12:30)',
      'Pomeriggio (14:30 - 18:30)'
    ]
  },

  serviceCategories: [
    { id: 'all', label: 'Tutti i trattamenti' },
    { id: 'mani-piedi', label: 'Mani & Piedi' },
    { id: 'viso-corpo', label: 'Viso & Corpo' },
    { id: 'epilazione', label: 'Epilazione & Dettagli' }
  ],

  services: [
    { id: 'manicure-gel-semipermanente', category: 'mani-piedi', name: 'Manicure & Semipermanente / Gel', price: 'da €30', duration: '45–60 min', featured: true, desc: 'Cura delle unghie, pulizia cuticole e applicazione smalto semipermanente o gel con finitura curata e duratura.' },
    { id: 'pedicure-estetico-curativo', category: 'mani-piedi', name: 'Pedicure Estetico & Cura del Piede', price: 'da €35', duration: '50–60 min', featured: true, desc: 'Trattamento completo per piedi leggeri e curati, con rimozione ispessimenti, idratazione e smalto a scelta.' },
    { id: 'trattamento-viso-illuminante', category: 'viso-corpo', name: 'Trattamento Viso Purificante & Illuminante', price: 'da €50', duration: '60 min', featured: true, desc: 'Detersione profonda, esfoliazione delicata, massaggio distensivo e maschera mirata per un incarnato luminoso.' },
    { id: 'massaggio-rilassante-corpo', category: 'viso-corpo', name: 'Massaggio Rilassante & Antistress', price: 'da €55', duration: '50 min', featured: false, desc: 'Manovre avvolgenti e decontratturanti per sciogliere le tensioni accumulate e ritrovare calma ed energia.' },
    { id: 'epilazione-cera-completa', category: 'epilazione', name: 'Epilazione Gambe, Inguine & Braccia', price: 'da €25', duration: '30–45 min', featured: false, desc: 'Epilazione delicata con cere selezionate per una pelle liscia e rispettata.' },
    { id: 'sopracciglia-baffetti', category: 'epilazione', name: 'Definizione Sopracciglia & Dettagli Viso', price: 'da €15', duration: '20 min', featured: false, desc: 'Pulizia e armonizzazione dell’arco sopraccigliare e rifinitura mirata.' }
  ],

  team: [
    { name: 'Cura Personalizzata', role: 'Approccio Dedicato', bio: 'Ogni trattamento viene adattato al tipo di pelle e alle esigenze del momento, mai di corsa.', img: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80' },
    { name: 'Igiene & Qualità', role: 'Standard Elevati', bio: 'Strumenti igienizzati, prodotti scelti con attenzione e ambienti accoglienti in centro a Bondeno.', img: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=600&q=80' },
    { name: 'Prenotazione Semplice', role: 'Direttamente su WhatsApp', bio: 'Scegli il servizio e chiedi disponibilità in pochi secondi senza dover aspettare al telefono.', img: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=80' }
  ],

  reviews: [
    { author: 'Cliente Soddisfatta', role: 'Bondeno (FE)', text: 'Ambiente accogliente, gentilezza e grande cura nei dettagli. Esco sempre soddisfatta e rilassata.' },
    { author: 'Cliente Abituale', role: 'Manicure & Trattamenti', text: 'Puntualità, professionalità e ottima mano. Una sicurezza qui a Bondeno.' },
    { author: 'Cliente di Zona', role: 'Cura Viso & Benessere', text: 'Attenzione vera verso la cliente e trattamenti sempre piacevoli. Consigliatissima.' }
  ],

  galleryCategories: [
    { id: 'all', label: 'Tutte le foto' },
    { id: 'benessere', label: 'Relax & Benessere' },
    { id: 'estetica', label: 'Cura & Dettagli' }
  ],

  gallery: [
    { cat: 'benessere', title: 'Momenti di relax e cura a Bondeno', img: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80' },
    { cat: 'estetica', title: 'Trattamenti viso e pelle luminosa', img: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80' },
    { cat: 'benessere', title: 'Massaggi e distensione muscolare', img: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=800&q=80' },
    { cat: 'estetica', title: 'Cura mani, piedi e dettagli', img: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80' }
  ],

  faqs: [
    { q: 'Come posso prenotare un appuntamento?', a: 'Puoi inviare una richiesta rapida tramite il modulo sul sito collegato al nostro WhatsApp (349 285 5720) oppure chiamare direttamente.' },
    { q: 'Quali sono gli orari di apertura?', a: 'Siamo aperti il lunedì 9–14, martedì–giovedì 9–19, venerdì 9–18:30 e sabato 9–15 (domenica chiuso).' },
    { q: 'Posso prenotare anche un trattamento come idea regalo?', a: 'Certo, puoi scriverci su WhatsApp per concordare il trattamento o il pacchetto più adatto.' }
  ],

  hoursSchedule: [
    { day: 'Lunedì', time: '09:00 – 14:00' },
    { day: 'Martedì – Giovedì', time: '09:00 – 19:00' },
    { day: 'Venerdì', time: '09:00 – 18:30' },
    { day: 'Sabato', time: '09:00 – 15:00' },
    { day: 'Domenica', time: 'Chiuso' }
  ]
};