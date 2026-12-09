const SITE_DATA = {
  preset: "A1",
  brandHTML: 'EUROIMPIANTI <span>B.M.G.</span>',
  plainName: 'Euroimpianti B.M.G.',
  tagline: 'Impiantistica Elettrica Civile & Industriale a Bondeno (FE)',
  whatsappNumber: '390532894351',
  phoneDisplay: '0532 894351',
  address: 'Via Virgiliana 5a — 44012 Bondeno (FE)',
  mapEmbedUrl: 'https://www.google.com/maps?q=Via+Virgiliana+5+44012+Bondeno+FE&output=embed',

  openDays: [1, 2, 3, 4, 5],
  openHour: 8,
  closeHour: 18,
  statusOpenText: 'Attivi • Impianti e assistenza elettrica a Bondeno',
  statusClosedText: 'Chiusi al momento • Richiedi un preventivo su WhatsApp',

  yearsExp: 15,
  clientsCount: 1100,
  durationLabel: 'Tempistiche',
  serviceSelectCta: 'Richiedi →',

  nav: {
    home: 'Home',
    servizi: 'Impianti & Servizi',
    galleria: 'Lavorazioni',
    contatti: 'Preventivi',
    ctaButton: 'Chiedi Preventivo'
  },

  home: {
    heroTitle: 'Impianti elettrici sicuri, a norma e realizzati a regola d’arte a Bondeno.',
    heroSub: 'In Via Virgiliana 5a: realizzazione, adeguamento e manutenzione di impianti elettrici civili, commerciali e artigianali, quadri elettrici, illuminazione e ricerca guasti con valutazione piena.',
    heroCtaPrimary: 'Richiedi un Preventivo',
    heroCtaSecondary: 'Vedi i Servizi',
    heroImage: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1000&q=80',
    floatingCard: {
      label: 'Punteggio Pieno su Google',
      title: 'Lun–Ven 8:30–12:30 / 14:00–18:00',
      cta: 'Contatta Ora →'
    },
    stats: [
      { value: '5.0 / 5', label: 'Valutazione piena su Google' },
      { value: '1100+', counter: 'clientsCount', label: 'Interventi e impianti seguiti' },
      { value: 'Bondeno', label: 'Presenza diretta in Via Virgiliana 5a' }
    ],
    servicesSection: {
      eyebrow: 'Servizi Elettrici',
      title: 'Soluzioni chiare per casa, negozi e capannoni',
      sub: 'Seleziona il tipo di intervento o impianto e invia i dettagli su WhatsApp per ricevere un riscontro mirato.',
      cta: 'Tutti i servizi →'
    },
    teamSection: {
      eyebrow: 'Affidabilità sul Campo',
      title: 'Sicurezza, ordine e rispetto delle normative',
      sub: 'Lavoriamo con materiali certificati, cablaggi ordinati e spiegazioni trasparenti prima e dopo ogni intervento.'
    },
    reviewsSection: {
      eyebrow: 'Riscontri',
      title: 'Chi si affida a Euroimpianti B.M.G.'
    }
  },

  servicesPage: {
    eyebrow: 'Impiantistica Elettrica',
    title: 'Nuovi Impianti, Adeguamenti, Quadri & Guasti',
    sub: 'Interventi puntuali per abitazioni private, attività commerciali, uffici e realtà produttive a Bondeno e dintorni.',
    faqEyebrow: 'Domande Frequenti',
    faqTitle: 'Informazioni pratiche per clienti e aziende'
  },

  galleryPage: {
    eyebrow: 'Esperienza & Tecnica',
    title: 'Impianti, Quadri & Dettagli di Lavoro',
    sub: 'Via Virgiliana 5a, 44012 Bondeno (FE).'
  },

  booking: {
    eyebrow: 'Preventivo Rapido',
    title: 'Descrivi il tuo intervento elettrico',
    sub: 'Indica la tipologia di immobile, il servizio richiesto e la fascia oraria preferita: potrai inviare subito i dettagli su WhatsApp.',
    operatorLabel: 'Contesto dell’intervento',
    operatorWhatsappLabel: 'Contesto',
    operatorOptions: ['Abitazione privata', 'Negozio / Ufficio', 'Capannone / Attività artigianale', 'Ricerca guasto / Urgenza'],
    serviceLabel: 'Servizio richiesto',
    notesLabel: 'Dettagli sull’impianto o sul problema (opzionale)',
    notesPlaceholder: 'Es. Aggiunta punti luce, salvavita che scatta, rifacimento quadro o preventivo ristrutturazione...',
    submitText: 'Invia Richiesta su WhatsApp →',
    timeSlots: [
      'Mattina (08:30 - 12:30)',
      'Pomeriggio (14:00 - 18:00)',
      'Da concordare'
    ]
  },

  serviceCategories: [
    { id: 'all', label: 'Tutti i servizi' },
    { id: 'impianti', label: 'Nuovi Impianti & Ristrutturazioni' },
    { id: 'sicurezza', label: 'Quadri, Protezioni & Guasti' },
    { id: 'illuminazione', label: 'Illuminazione & Efficienza' }
  ],

  services: [
    { id: 'impianto-civile-ristrutturazione', category: 'impianti', name: 'Realizzazione & Rifacimento Impianto Elettrico Civile', price: 'Su preventivo', duration: 'Su sopralluogo', featured: true, desc: 'Progettazione esecutiva, posa corrugati e cavi, punti prese/luce, predisposizioni e certificazione finale per abitazioni e ristrutturazioni.' },
    { id: 'impianti-commerciali-artigianali', category: 'impianti', name: 'Impianti Elettrici per Uffici, Negozi & Capannoni', price: 'Su preventivo', duration: 'Su sopralluogo', featured: true, desc: 'Distribuzione trifase e monofase, linee dedicate per macchinari e attrezzature, continuità di servizio e sicurezza sul lavoro.' },
    { id: 'quadri-elettrici-guasti', category: 'sicurezza', name: 'Quadri Elettrici, Salvavita & Ricerca Guasti', price: 'Su preventivo', duration: 'Rapido / Sopralluogo', featured: true, desc: 'Aggiornamento quadri, installazione differenziali/magnetotermici, messa a terra e individuazione guasti su impianti esistenti.' },
    { id: 'illuminazione-led-esterni', category: 'illuminazione', name: 'Illuminazione Interna, LED & Esterni / Giardini', price: 'Su preventivo', duration: 'Da concordare', featured: false, desc: 'Soluzioni luminose efficienti per interni, vetrine, cortili, vialetti e sensori crepuscolari o di movimento.' },
    { id: 'manutenzione-verifiche', category: 'sicurezza', name: 'Manutenzione Periodica & Adeguamenti', price: 'Su preventivo', duration: 'Su appuntamento', featured: false, desc: 'Controllo periodico dell’efficienza, sistemazione prese/interruttori e adeguamento alle esigenze attuali dell’immobile.' }
  ],

  team: [
    { name: 'Qualità Costruttiva', role: 'Lavoro a Regola d’Arte', bio: 'Attenzione alle sezioni dei cavi, alla separazione delle linee e alla leggibilità dei quadri elettrici nel tempo.', img: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80' },
    { name: 'Trasparenza sul Preventivo', role: 'Zero Sorprese', bio: 'Valutiamo insieme le reali necessità dell’impianto prima di partire con i lavori.', img: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80' },
    { name: 'Presenza sul Territorio', role: 'Bondeno (FE)', bio: 'Operativi in Via Virgiliana 5a con un servizio diretto, affidabile e vicino a chi ha bisogno.', img: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=600&q=80' }
  ],

  reviews: [
    { author: 'Cliente Locale', role: 'Bondeno (FE)', text: 'Puntualità, competenza e massima serietà. Lavoro pulito e ben fatto, da cinque stelle piene.' },
    { author: 'Cliente Privato', role: 'Impianto Civile', text: 'Disponibili, chiari nelle spiegazioni e precisi nei tempi. Una garanzia a Bondeno.' },
    { author: 'Attività di Zona', role: 'Manutenzione & Quadri', text: 'Intervento rapido e risolutivo con grande attenzione alla sicurezza.' }
  ],

  galleryCategories: [
    { id: 'all', label: 'Tutte le foto' },
    { id: 'impianti', label: 'Impianti & Quadri' },
    { id: 'cantiere', label: 'Lavorazioni' }
  ],

  gallery: [
    { cat: 'impianti', title: 'Componentistica e cablaggi curati', img: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80' },
    { cat: 'cantiere', title: 'Verifica e manutenzione tecnica', img: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80' },
    { cat: 'cantiere', title: 'Interventi civili e artigianali', img: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=800&q=80' },
    { cat: 'impianti', title: 'Efficienza e sicurezza degli impianti', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80' }
  ],

  faqs: [
    { q: 'Come viene definito il costo di un impianto o di una riparazione?', a: 'Dipende dalla metratura, dalla complessità dell’impianto e dai materiali richiesti: invia i dettagli qui o fissa un sopralluogo per un preventivo chiaro.' },
    { q: 'Intervenite sia su case private che su attività commerciali o capannoni?', a: 'Sì, ci occupiamo sia dell’ambito civile residenziale sia di negozi, uffici e realtà produttive/artigianali.' },
    { q: 'Quali sono gli orari di riferimento?', a: 'Dal lunedì al venerdì dalle 08:30 alle 12:30 e dalle 14:00 alle 18:00.' }
  ],

  hoursSchedule: [
    { day: 'Lunedì – Venerdì', time: '08:30 – 12:30 / 14:00 – 18:00' },
    { day: 'Sabato – Domenica', time: 'Chiuso' }
  ]
};