const SITE_DATA = {
  preset: "A2",
  brandHTML: 'SCABY <span>GOMME</span>',
  plainName: 'Scaby Gomme',
  tagline: 'Gommista & Assistenza Pneumatici a Bondeno (FE)',
  whatsappNumber: '393386375055',
  phoneDisplay: '338 637 5055',
  address: 'Via Antonio Pironi 138/F — 44012 Bondeno (FE)',
  mapEmbedUrl: 'https://www.google.com/maps?q=Via+Antonio+Pironi+138%2FF+44012+Bondeno+FE&output=embed',

  openDays: [1, 2, 3, 4, 5],
  openHour: 8,
  closeHour: 20,
  statusOpenText: 'Officina aperta ora • Orario continuato fino alle 20:00',
  statusClosedText: 'Officina chiusa • Prenota cambio gomme 24/7',

  yearsExp: 15,
  clientsCount: 1800,
  durationLabel: 'Tempo stimato',
  serviceSelectCta: 'Prenota →',

  nav: {
    home: 'Home',
    servizi: 'Servizi & Prezzi',
    galleria: 'Officina',
    contatti: 'Prenota Cambio Gomme',
    ctaButton: 'Prenota Ora'
  },

  home: {
    heroTitle: 'Cambio gomme rapido, equilibratura e sicurezza su strada.',
    heroSub: 'In Via Antonio Pironi 138/F a Bondeno: pneumatici estivi, invernali e 4 stagioni per auto, SUV e furgoni, con orario continuato Lun–Ven 08:00–20:00.',
    heroCtaPrimary: 'Prenota Cambio Gomme',
    heroCtaSecondary: 'Vedi Servizi & Tariffe',
    heroImage: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=900&q=80',
    floatingCard: {
      label: 'Orario Continuato',
      title: 'Lun – Ven 08:00 – 20:00',
      cta: 'Fissa Ora →'
    },
    stats: [
      { value: '08–20', label: 'Orario continuato Lun–Ven' },
      { value: '1800+', counter: 'clientsCount', label: 'Veicoli serviti a Bondeno' },
      { value: '30 min', label: 'Tempo medio cambio treno' }
    ],
    servicesSection: {
      eyebrow: 'Servizi Principali',
      title: 'Interventi rapidi in officina',
      sub: 'Scegli il servizio e blocca la fascia oraria su WhatsApp senza attese.',
      cta: 'Tutti i servizi e listino →'
    },
    teamSection: {
      eyebrow: 'La Nostra Officina',
      title: 'Attrezzatura moderna e precisione',
      sub: 'Smontagomme di ultima generazione ed equilibratura elettronica per cerchi in lega e acciaio.'
    },
    reviewsSection: {
      eyebrow: 'Recensioni Clienti',
      title: 'Chi si affida a Scaby Gomme'
    }
  },

  servicesPage: {
    eyebrow: 'Listino Officina',
    title: 'Servizi & Assistenza Pneumatici',
    sub: 'Cambio stagionale, equilibratura, riparazione forature e fornitura pneumatici delle migliori marche.',
    faqEyebrow: 'Domande Frequenti',
    faqTitle: 'Info utili prima di venire in officina'
  },

  galleryPage: {
    eyebrow: 'In Officina',
    title: 'Lavorazioni, Cerchi & Pneumatici',
    sub: 'Attrezzatura professionale in Via Antonio Pironi 138/F, Bondeno.'
  },

  booking: {
    eyebrow: 'Zero Attese',
    title: 'Prenota il tuo intervento',
    sub: 'Indica il servizio, la misura delle gomme (se la conosci) e il giorno preferito: invierai subito il messaggio WhatsApp.',
    operatorLabel: 'Tipo di veicolo',
    operatorWhatsappLabel: 'Veicolo',
    operatorOptions: ['Auto / Utilitaria', 'SUV / Crossover', 'Furgone / Veicolo commerciale', 'Altro'],
    serviceLabel: 'Servizio richiesto',
    notesLabel: 'Misura pneumatici / Modello auto (opzionale)',
    notesPlaceholder: 'Es. 205/55 R16 - Golf, oppure richiesta preventivo 4 gomme...',
    submitText: 'Invia Prenotazione su WhatsApp →',
    timeSlots: [
      'Mattina presto (08:00 - 10:30)',
      'Tarda mattina (10:30 - 13:00)',
      'Primo pomeriggio (13:00 - 16:30)',
      'Tardo pomeriggio / Dopo lavoro (16:30 - 20:00)'
    ]
  },

  serviceCategories: [
    { id: 'all', label: 'Tutti i servizi' },
    { id: 'cambio', label: 'Cambio Stagionale' },
    { id: 'manutenzione', label: 'Equilibratura & Riparazioni' },
    { id: 'fornitura', label: 'Pneumatici Nuovi' }
  ],

  services: [
    { id: 'cambio-stagionale', category: 'cambio', name: 'Cambio Gomme Stagionale + Equilibratura', price: 'da €35', duration: '30–40 min', featured: true, desc: 'Smontaggio, montaggio pneumatici su cerchio, equilibratura elettronica su tutte e 4 le ruote e controllo pressione.' },
    { id: 'cambio-cerchi', category: 'cambio', name: 'Cambio Ruote Complete (Già su Cerchio)', price: 'da €25', duration: '20 min', featured: true, desc: 'Sostituzione rapida treno completo estivo/invernale, controllo equilibratura e serraggio dinamometrico.' },
    { id: 'riparazione-foratura', category: 'manutenzione', name: 'Riparazione Foratura Professionale', price: 'da €15', duration: '20 min', featured: true, desc: 'Smontaggio pneumatico, ispezione interna della carcassa e riparazione certificata a regola d’arte.' },
    { id: 'equilibratura', category: 'manutenzione', name: 'Equilibratura Elettronica Ruote', price: 'da €20', duration: '25 min', featured: false, desc: 'Eliminazione vibrazioni al volante ad alte velocità con bilanciatura di precisione.' },
    { id: 'inversione-gomme', category: 'manutenzione', name: 'Inversione & Controllo Usura Pneumatici', price: 'da €20', duration: '25 min', featured: false, desc: 'Rotazione anteriore/posteriore per uniformare il consumo del battistrada e allungare la vita delle gomme.' },
    { id: 'fornitura-gomme', category: 'fornitura', name: 'Preventivo & Montaggio Gomme Nuove', price: 'Su preventivo', duration: '40 min', featured: false, desc: 'Pneumatici Estivi, Invernali e All Season delle migliori marche per ogni budget, montati ed equilibrati.' }
  ],

  team: [
    { name: 'Cambio Rapido Senza Attese', role: 'Orario Continuato 08:00–20:00', bio: 'Aperti anche in pausa pranzo e fino alle 20:00 dal lunedì al venerdì per venire incontro a chi lavora.', img: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=600&q=80' },
    { name: 'Cura dei Cerchi in Lega', role: 'Smontagomme Professionale', bio: 'Attrezzatura dedicata per lavorare in sicurezza anche su cerchi in lega di grandi dimensioni e pneumatici ribassati.', img: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=600&q=80' },
    { name: 'Consulenza onesta sul battistrada', role: 'Sicurezza Prima di Tutto', bio: 'Ti consigliamo la soluzione migliore tra inversione, riparazione o sostituzione senza costi inutili.', img: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=600&q=80' }
  ],

  reviews: [
    { author: 'Marco B.', role: 'Cliente a Bondeno', text: 'Velocissimi, onesti e super disponibili anche dopo le 18:00. Cambio gomme fatto in mezz’ora.' },
    { author: 'Luca F.', role: 'Cliente abituale', text: 'Prezzi ottimi sugli pneumatici nuovi e lavoro fatto con grande attenzione ai cerchi.' },
    { author: 'Alessandro T.', role: 'Automobilista', text: 'Foratura sistemata al volo senza farmi perdere la giornata di lavoro. Consigliatissimo.' }
  ],

  galleryCategories: [
    { id: 'all', label: 'Tutte le foto' },
    { id: 'officina', label: 'Officina' },
    { id: 'pneumatici', label: 'Pneumatici & Cerchi' }
  ],

  gallery: [
    { cat: 'officina', title: 'Montaggio ed equilibratura di precisione', img: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=800&q=80' },
    { cat: 'pneumatici', title: 'Pneumatici Estivi, Invernali e 4 Stagioni', img: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80' },
    { cat: 'officina', title: 'Controllo pressione e serraggio dinamometrico', img: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=800&q=80' },
    { cat: 'pneumatici', title: 'Assistenza per auto, SUV e veicoli commerciali', img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80' }
  ],

  faqs: [
    { q: 'Posso venire anche in pausa pranzo o dopo le 18:00?', a: 'Sì! Dal lunedì al venerdì facciamo orario continuato dalle 08:00 alle 20:00.' },
    { q: 'Come faccio a sapere la misura delle mie gomme?', a: 'La trovi scritta sul fianco dello pneumatico (es. 205/55 R16 91V) oppure sul libretto di circolazione. Puoi anche mandarci una foto su WhatsApp.' },
    { q: 'Quanto tempo richiede un cambio gomme completo?', a: 'In media 30–40 minuti inclusa l’equilibratura elettronica su tutte e 4 le ruote.' }
  ],

  hoursSchedule: [
    { day: 'Lunedì – Venerdì', time: '08:00 – 20:00 (Continuato)' },
    { day: 'Sabato', time: 'Su appuntamento' },
    { day: 'Domenica', time: 'Chiuso' }
  ]
};