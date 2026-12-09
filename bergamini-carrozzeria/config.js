const SITE_DATA = {
  preset: "A2",
  brandHTML: 'CARROZZERIA <span>BERGAMINI</span>',
  plainName: 'Bergamini Franco Carrozzeria',
  tagline: 'Riparazione Carrozzeria, Verniciatura & Gestione Sinistri a Bondeno (FE)',
  whatsappNumber: '390532892595',
  phoneDisplay: '0532 892595',
  address: 'Via Antonio Pironi 128 — 44012 Bondeno (FE)',
  mapEmbedUrl: 'https://www.google.com/maps?q=Via+Antonio+Pironi+128+44012+Bondeno+FE&output=embed',

  openDays: [1, 2, 3, 4, 5],
  openHour: 8,
  closeHour: 18,
  statusOpenText: 'Carrozzeria operativa • Riparazioni e preventivi a Bondeno',
  statusClosedText: 'Chiusa al momento • Invia foto del danno o richiesta su WhatsApp',

  yearsExp: 25,
  clientsCount: 2200,
  durationLabel: 'Lavorazione',
  serviceSelectCta: 'Preventivo →',

  nav: {
    home: 'Home',
    servizi: 'Lavorazioni',
    galleria: 'Risultati',
    contatti: 'Preventivi',
    ctaButton: 'Chiedi Preventivo'
  },

  home: {
    heroTitle: 'Carrozzeria, verniciatura e ripristino danni con cura artigiana a Bondeno.',
    heroSub: 'In Via Antonio Pironi 128: riparazione ammaccature, bolli e urti, verniciatura a forno, lucidatura, sostituzione cristalli e assistenza sulle pratiche di sinistro.',
    heroCtaPrimary: 'Richiedi un Preventivo',
    heroCtaSecondary: 'Vedi le Lavorazioni',
    heroImage: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80',
    floatingCard: {
      label: 'Carrozzeria Storica',
      title: 'Via Antonio Pironi 128 • Bondeno (FE)',
      cta: 'Contatta Ora →'
    },
    stats: [
      { value: '25+', label: 'Anni di esperienza sul territorio' },
      { value: '2200+', counter: 'clientsCount', label: 'Vetture riparate e ripristinate' },
      { value: 'Bondeno', label: 'Sede storica in Via A. Pironi 128' }
    ],
    servicesSection: {
      eyebrow: 'Servizi di Carrozzeria',
      title: 'Dal piccolo ritocco alla riparazione completa',
      sub: 'Seleziona il tipo di intervento o danno e invia i dettagli su WhatsApp per concordare valutazione e tempistiche.',
      cta: 'Tutte le lavorazioni →'
    },
    teamSection: {
      eyebrow: 'Metodo & Qualità',
      title: 'Precisione nelle tinte e rispetto delle linee dell’auto',
      sub: 'Ogni riparazione mira a restituire estetica, protezione dalla corrosione e valore al veicolo.'
    },
    reviewsSection: {
      eyebrow: 'Fiducia Locale',
      title: 'Chi affida la propria auto a Bergamini Franco'
    }
  },

  servicesPage: {
    eyebrow: 'Riparazione & Estetica Auto',
    title: 'Carrozzeria, Verniciatura, Cristalli & Sinistri',
    sub: 'Interventi accurati su autovetture e veicoli leggeri a Bondeno e dintorni.',
    faqEyebrow: 'Domande Frequenti',
    faqTitle: 'Informazioni utili prima di portare l’auto'
  },

  galleryPage: {
    eyebrow: 'Lavori & Dettagli',
    title: 'Finiture, Linee & Ripristino Estetico',
    sub: 'Via Antonio Pironi 128, 44012 Bondeno (FE).'
  },

  booking: {
    eyebrow: 'Valutazione Rapida',
    title: 'Richiedi un preventivo o fissa un passaggio',
    sub: 'Indica il tipo di intervento e il modello dell’auto: apriremo subito il messaggio su WhatsApp al numero 0532 892595.',
    operatorLabel: 'Tipo di pratica / danno',
    operatorWhatsappLabel: 'Pratica',
    operatorOptions: ['Sinistro assicurativo', 'Riparazione a carico cliente', 'Piccolo ritocco / graffio', 'Sostituzione cristalli / fanali'],
    serviceLabel: 'Lavorazione richiesta',
    notesLabel: 'Modello auto, colore e descrizione del danno',
    notesPlaceholder: 'Es. Paraurti anteriore strisciato o ammaccato, portiera da sistemare, eventuale sinistro...',
    submitText: 'Invia Richiesta su WhatsApp →',
    timeSlots: [
      'Mattina (08:30 - 12:30)',
      'Pomeriggio (14:30 - 18:00)',
      'Da concordare'
    ]
  },

  serviceCategories: [
    { id: 'all', label: 'Tutte le lavorazioni' },
    { id: 'carrozzeria', label: 'Riparazione Urti & Lamierati' },
    { id: 'verniciatura', label: 'Verniciatura & Lucidatura' },
    { id: 'sinistri', label: 'Sinistri, Cristalli & Dettagli' }
  ],

  services: [
    { id: 'riparazione-urti-ammaccature', category: 'carrozzeria', name: 'Riparazione Urti, Ammaccature & Lamierati', price: 'Su preventivo', duration: 'Su perizia/valutazione', featured: true, desc: 'Ripristino o sostituzione di paraurti, parafanghi, portiere e cofani con allineamento preciso delle fughe.' },
    { id: 'verniciatura-completa-parziale', category: 'verniciatura', name: 'Verniciatura Parziale o Completa & Ritocchi', price: 'Su preventivo', duration: 'Su appuntamento', featured: true, desc: 'Preparazione fondi, corrispondenza cromatica accurata e applicazione trasparente per una finitura uniforme e duratura.' },
    { id: 'lucidatura-fari-carrozzeria', category: 'verniciatura', name: 'Lucidatura Carrozzeria & Ripristino Fari Opachi', price: 'da €60', duration: '1–2 ore', featured: true, desc: 'Rimozione opacità, micrograffi superficiali e ripristino della trasparenza dei gruppi ottici per migliorare visibilità ed estetica.' },
    { id: 'gestione-sinistri-cristalli', category: 'sinistri', name: 'Assistenza Sinistri & Sostituzione Cristalli/Fanali', price: 'Su preventivo', duration: 'Da concordare', featured: false, desc: 'Supporto pratico nella gestione della riparazione in seguito a sinistro, con sostituzione parabrezza, vetri e proiettori.' }
  ],

  team: [
    { name: 'Esperienza sul Campo', role: 'Carrozzeria Storica', bio: 'Decenni di attività in Via Pironi con conoscenza pratica di materiali, vernici e strutture auto.', img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80' },
    { name: 'Cura dei Dettagli', role: 'Finitura & Allineamento', bio: 'Attenzione a sfumature, lucidatura e tenuta nel tempo affinché il lavoro non si noti.', img: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=600&q=80' },
    { name: 'Vicino a Casa', role: 'Bondeno (FE)', bio: 'Facile da raggiungere in Via Antonio Pironi 128 per un preventivo diretto o per lasciare la vettura.', img: 'https://images.unsplash.com/photo-1542362567-891b3e24d6e1?auto=format&fit=crop&w=600&q=80' }
  ],

  reviews: [
    { author: 'Automobilista Bondeno', role: 'Riparazione Carrozzeria', text: 'Lavoro pulito, serio e fatto come si deve. Auto tornata come nuova.' },
    { author: 'Cliente Locale', role: 'Via Pironi', text: 'Disponibilità, competenza e onestà. Una presenza storica affidabile qui a Bondeno.' },
    { author: 'Cliente Soddisfatto', role: 'Verniciatura & Ripristino', text: 'Tinta perfetta e tempi chiari. Consigliato.' }
  ],

  galleryCategories: [
    { id: 'all', label: 'Tutte le foto' },
    { id: 'auto', label: 'Linee & Carrozzeria' },
    { id: 'dettagli', label: 'Dettagli & Finiture' }
  ],

  gallery: [
    { cat: 'auto', title: 'Ripristino estetico e cura delle linee', img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80' },
    { cat: 'dettagli', title: 'Finiture brillanti e protezione superfici', img: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=800&q=80' },
    { cat: 'auto', title: 'Assistenza auto in Via Pironi a Bondeno', img: 'https://images.unsplash.com/photo-1542362567-891b3e24d6e1?auto=format&fit=crop&w=800&q=80' },
    { cat: 'dettagli', title: 'Controllo e ripristino esterno del veicolo', img: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80' }
  ],

  faqs: [
    { q: 'Posso passare per far vedere un danno senza appuntamento?', a: 'Puoi scrivere o chiamare allo 0532 892595 per concordare il momento migliore per una valutazione rapida.' },
    { q: 'Vi occupate anche di danni da grandine o piccoli graffi?', a: 'Sì, valutiamo sia piccoli ritocchi e lucidature sia interventi su ammaccature e carrozzeria più estesi.' },
    { q: 'Dove si trova la carrozzeria?', a: 'In Via Antonio Pironi 128 a Bondeno (FE).' }
  ],

  hoursSchedule: [
    { day: 'Lunedì – Venerdì', time: '08:00 – 18:00' },
    { day: 'Sabato – Domenica', time: 'Chiuso' }
  ]
};