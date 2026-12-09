const SITE_DATA = {
  preset: "A1",
  brandHTML: 'BOSTON <span>SOLARE</span>',
  plainName: 'Boston Solare S.R.L.',
  tagline: 'Impianti Fotovoltaici, Accumulo & Efficienza Energetica a Bondeno (FE)',
  whatsappNumber: '390532897129',
  phoneDisplay: '0532 897129',
  address: 'Via Arianuova 15 — 44012 Bondeno (FE)',
  mapEmbedUrl: 'https://www.google.com/maps?q=Via+Arianuova+15+44012+Bondeno+FE&output=embed',

  openDays: [1, 2, 3, 4, 5],
  openHour: 8,
  closeHour: 18,
  statusOpenText: 'Ufficio Tecnico aperto • Sopralluoghi su appuntamento',
  statusClosedText: 'Ufficio chiuso • Richiedi un sopralluogo online',

  yearsExp: 12,
  clientsCount: 350,
  durationLabel: 'Tempistiche',
  serviceSelectCta: 'Richiedi Info →',

  nav: {
    home: 'Home',
    servizi: 'Impianti & Soluzioni',
    galleria: 'Realizzazioni',
    contatti: 'Richiedi Sopralluogo',
    ctaButton: 'Preventivo Gratuito'
  },

  home: {
    heroTitle: 'Energia solare su misura per casa e azienda, chiavi in mano.',
    heroSub: 'Progettazione, installazione e manutenzione di impianti fotovoltaici ad alta efficienza e sistemi di accumulo a Bondeno e in tutta la provincia di Ferrara.',
    heroCtaPrimary: 'Richiedi Sopralluogo Tecnico',
    heroCtaSecondary: 'Scopri le Soluzioni',
    heroImage: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80',
    floatingCard: {
      label: 'Valutazione Google',
      title: '5.0 / 5 ★ Clienti Soddisfatti',
      cta: 'Parla con noi →'
    },
    stats: [
      { value: '5.0 ★', label: 'Media recensioni clienti' },
      { value: '350+', counter: 'clientsCount', label: 'Impianti e interventi eseguiti' },
      { value: '100%', label: 'Gestione pratiche e iter GSE' }
    ],
    servicesSection: {
      eyebrow: 'Le Nostre Soluzioni',
      title: 'Fotovoltaico, Accumulo & Ricarica',
      sub: 'Dallo studio di fattibilità alla connessione in rete, seguiamo ogni fase senza intermediari.',
      cta: 'Esplora tutte le soluzioni →'
    },
    teamSection: {
      eyebrow: 'Metodo Boston Solare',
      title: 'Qualità costruttiva e assistenza reale',
      sub: 'Componenti certificati Tier-1, installazione a regola d’arte e supporto tecnico diretto a Bondeno.'
    },
    reviewsSection: {
      eyebrow: 'Dicono di Noi',
      title: 'L’affidabilità scelta dalle famiglie e imprese'
    }
  },

  servicesPage: {
    eyebrow: 'Soluzioni Energetiche',
    title: 'Impianti Fotovoltaici & Tecnologie',
    sub: 'Sistemi residenziali, industriali, batterie di accumulo e manutenzione programmata.',
    faqEyebrow: 'Domande Frequenti',
    faqTitle: 'Tutto quello che c’è da sapere prima di installare'
  },

  galleryPage: {
    eyebrow: 'Portfolio Impianti',
    title: 'Installazioni & Componentistica',
    sub: 'Soluzioni integrate su tetti residenziali, capannoni e strutture agricole.'
  },

  booking: {
    eyebrow: 'Consulenza Diretta',
    title: 'Richiedi un sopralluogo gratuito',
    sub: 'Compila i campi qui sotto per prenotare una verifica tecnica o ricevere una stima di producibilità.',
    operatorLabel: 'Tipologia immobile',
    operatorWhatsappLabel: 'Immobile',
    operatorOptions: ['Abitazione privata / Villetta', 'Condominio', 'Azienda / Capannone', 'Azienda Agricola'],
    serviceLabel: 'Soluzione di interesse',
    notesLabel: 'Consumo annuo stimato o note (opzionale)',
    notesPlaceholder: 'Es. Bolletta bimestrale circa 250€, tetto a falde esposto a sud...',
    submitText: 'Invia Richiesta Sopralluogo →',
    timeSlots: [
      'Mattina (09:00 - 12:30)',
      'Primo pomeriggio (14:30 - 16:30)',
      'Tardo pomeriggio (16:30 - 18:30)'
    ]
  },

  serviceCategories: [
    { id: 'all', label: 'Tutte le soluzioni' },
    { id: 'residenziale', label: 'Residenziale' },
    { id: 'accumulo', label: 'Accumulo & Ricarica' },
    { id: 'aziende', label: 'Aziende & Manutenzione' }
  ],

  services: [
    { id: 'fv-residenziale', category: 'residenziale', name: 'Impianto Fotovoltaico Residenziale Chiavi in Mano', price: 'Su sopralluogo', duration: '2–3 giorni posa', featured: true, desc: 'Moduli monocristallini ad altissimo rendimento, inverter smart con app di monitoraggio e gestione completa pratiche ENEL/GSE.' },
    { id: 'accumulo-batterie', category: 'accumulo', name: 'Sistemi di Accumulo & Batterie Litio', price: 'Su sopralluogo', duration: '1 giorno posa', featured: true, desc: 'Immagazzina l’energia prodotta di giorno per usarla la sera e ridurre fino all’80% il prelievo dalla rete.' },
    { id: 'fv-aziendale', category: 'aziende', name: 'Impianti Fotovoltaici Aziendali & Agricoli', price: 'Su progetto', duration: 'Su misura', featured: true, desc: 'Soluzioni ad alta potenza per abbattere i costi energetici di capannoni, laboratori e aziende agricole.' },
    { id: 'wallbox-ev', category: 'accumulo', name: 'Colonnine di Ricarica Auto Elettrica (Wallbox)', price: 'Su preventivo', duration: '1 giorno', featured: false, desc: 'Ricarica intelligente integrata con l’impianto fotovoltaico per viaggiare a costo quasi zero.' },
    { id: 'manutenzione-fv', category: 'aziende', name: 'Check-up, Pulizia & Revamping Impianti Esistenti', price: 'Su richiesta', duration: 'Mezza giornata', featured: false, desc: 'Verifica stringhe, termografia, sostituzione inverter datati e ripristino massima resa produttiva.' }
  ],

  team: [
    { name: 'Sopralluogo & Dimensionamento', role: 'Fase 1 • Analisi Tecnica', bio: 'Analizziamo esposizione, ombreggiamenti e consumi reali in bolletta per proporre solo la taglia corretta.', img: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=600&q=80' },
    { name: 'Installazione Certificata', role: 'Fase 2 • Posa a Regola d’Arte', bio: 'Squadre tecniche qualificate, fissaggi sicuri e cablaggi ordinati nel pieno rispetto delle normative.', img: 'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=600&q=80' },
    { name: 'Pratiche GSE & Monitoraggio', role: 'Fase 3 • Chiavi in Mano', bio: 'Ci occupiamo noi di tutta la burocrazia di allaccio e configuriamo l’app sul tuo smartphone.', img: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=600&q=80' }
  ],

  reviews: [
    { author: 'Cliente Verificato', role: 'Impianto Residenziale • Bondeno', text: 'Professionalità impeccabile dall’inizio alla fine. Impianto installato nei tempi promessi e resa superiore alle aspettative.' },
    { author: 'Cliente Verificato', role: 'Fotovoltaico + Accumulo', text: 'Chiari nelle spiegazioni, precisi nel lavoro sul tetto e sempre disponibili anche dopo l’accensione.' },
    { author: 'Cliente Verificato', role: 'Impresa Locale • Ferrara', text: 'Azienda seria e strutturata del territorio, zero sorprese e assistenza puntuale.' }
  ],

  galleryCategories: [
    { id: 'all', label: 'Tutte le installazioni' },
    { id: 'tetti', label: 'Tetti Residenziali' },
    { id: 'tecnologia', label: 'Inverter & Accumulo' }
  ],

  gallery: [
    { cat: 'tetti', title: 'Impianto residenziale ad alta efficienza', img: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80' },
    { cat: 'tetti', title: 'Posa moduli monocristallini su copertura a falde', img: 'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=800&q=80' },
    { cat: 'tecnologia', title: 'Sistemi di accumulo e gestione smart', img: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=800&q=80' },
    { cat: 'tetti', title: 'Impianti per aziende e strutture produttive', img: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=800&q=80' }
  ],

  faqs: [
    { q: 'Quanto tempo serve per installare un impianto domestico?', a: 'La posa fisica richiede in genere 2–3 giorni lavorativi. Seguiamo noi anche tutta la pratica di connessione con il distributore.' },
    { q: 'Conviene aggiungere le batterie di accumulo?', a: 'Sì, soprattutto se i consumi principali avvengono la sera o di notte: permettono di massimizzare l’autoconsumo dell’energia prodotta.' },
    { q: 'Il sopralluogo iniziale è impegnativo?', a: 'Assolutamente no: veniamo a verificare il tetto e i consumi per fornirti un preventivo chiaro e gratuito.' }
  ],

  hoursSchedule: [
    { day: 'Lunedì – Venerdì', time: '08:30 – 12:30 / 14:30 – 18:30' },
    { day: 'Sabato', time: 'Su appuntamento' },
    { day: 'Domenica', time: 'Chiuso' }
  ]
};