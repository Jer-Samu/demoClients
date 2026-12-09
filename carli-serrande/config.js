const SITE_DATA = {
  preset: "A1",
  brandHTML: 'CARLI <span>SERRANDE</span>',
  plainName: 'CARLI SERRANDE S.N.C.',
  tagline: 'Serrande, Basculanti, Automazioni & Pronto Intervento a Ferrara e Provincia',
  whatsappNumber: '39336903131',
  phoneDisplay: '336 903 131',
  address: 'Via Mozart 8 — Ferrara e Provincia (FE)',
  mapEmbedUrl: 'https://www.google.com/maps?q=Via+Mozart+8+Ferrara+FE&output=embed',

  openDays: [1, 2, 3, 4, 5, 6],
  openHour: 8,
  closeHour: 19,
  statusOpenText: 'Operativi • Interventi e assistenza serrande a Ferrara e provincia',
  statusClosedText: 'Richieste attive 24/7 • Invia foto o dettagli su WhatsApp',

  yearsExp: 20,
  clientsCount: 2400,
  durationLabel: 'Intervento',
  serviceSelectCta: 'Richiedi →',

  nav: {
    home: 'Home',
    servizi: 'Serrande & Servizi',
    galleria: 'Realizzazioni',
    contatti: 'Pronto Intervento',
    ctaButton: 'Chiama / WhatsApp'
  },

  home: {
    heroTitle: 'Serrande, basculanti e automazioni: sblocco rapido e installazioni su misura.',
    heroSub: 'CARLI SERRANDE S.N.C. di Zagatti Maurizio e Alessandro: pronto intervento, sostituzione molle e motori, installazione serrande avvolgibili e portoni basculanti a Ferrara e in tutta la provincia.',
    heroCtaPrimary: 'Richiedi Intervento / Preventivo',
    heroCtaSecondary: 'Vedi i Servizi',
    heroImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1000&q=80',
    floatingCard: {
      label: 'Decine di Recensioni 5 Stelle',
      title: 'Pronto Intervento Ferrara e Provincia • 336 903 131',
      cta: 'Scrivi su WhatsApp →'
    },
    stats: [
      { value: '5.0 / 5', label: 'Decine di recensioni 5 stelle' },
      { value: '2400+', counter: 'clientsCount', label: 'Serrande e basculanti assistiti' },
      { value: 'Diretto', label: 'Contatto immediato con i titolari' }
    ],
    servicesSection: {
      eyebrow: 'Assistenza & Installazione',
      title: 'Soluzioni complete per negozi, garage e aziende',
      sub: 'Che si tratti di una serranda bloccata o di un nuovo portone motorizzato, seleziona l’intervento e inviaci i dettagli su WhatsApp.',
      cta: 'Tutti i servizi →'
    },
    teamSection: {
      eyebrow: 'Esperienza Artigiana',
      title: 'Maurizio e Alessandro Zagatti: lavoro diretto senza intermediari',
      sub: 'Dalla diagnosi al montaggio o alla riparazione sul posto, operiamo direttamente con ricambi robusti e collaudati.'
    },
    reviewsSection: {
      eyebrow: 'Clienti Soddisfatti',
      title: 'Perché privati e commercianti ci danno 5 stelle'
    }
  },

  servicesPage: {
    eyebrow: 'Serrande, Basculanti & Automazioni',
    title: 'Riparazione Urgente, Motorizzazione & Nuove Installazioni',
    sub: 'Interventi rapidi su serrande commerciali, basculanti da garage, tapparelle blindate e cancelli a Ferrara e provincia.',
    faqEyebrow: 'Domande Frequenti',
    faqTitle: 'Informazioni utili per guasti e preventivi'
  },

  galleryPage: {
    eyebrow: 'Lavori & Componenti',
    title: 'Chiusure Metalliche, Motori & Sicurezza',
    sub: 'Ferrara e Provincia (FE).'
  },

  booking: {
    eyebrow: 'Contatto Immediato',
    title: 'Richiedi intervento o sopralluogo',
    sub: 'Indica se è un’urgenza o un preventivo e il tipo di chiusura: invierai subito il messaggio diretto su WhatsApp al 336 903 131.',
    operatorLabel: 'Urgenza / Tipologia',
    operatorWhatsappLabel: 'Priorità',
    operatorOptions: ['Pronto intervento / Serranda bloccata', 'Preventivo motorizzazione', 'Nuova installazione', 'Manutenzione / Ricambi'],
    serviceLabel: 'Intervento richiesto',
    notesLabel: 'Zona (es. Ferrara, Bondeno, Cento) e descrizione del problema',
    notesPlaceholder: 'Es. Serranda negozio bloccata a metà corsa, molla rotta o basculante garage da motorizzare...',
    submitText: 'Invia Richiesta su WhatsApp →',
    timeSlots: [
      'Il prima possibile (Urgenza)',
      'Mattina (08:30 - 12:30)',
      'Pomeriggio (14:30 - 18:30)'
    ]
  },

  serviceCategories: [
    { id: 'all', label: 'Tutti i servizi' },
    { id: 'riparazioni', label: 'Pronto Intervento & Riparazioni' },
    { id: 'automazioni', label: 'Motorizzazioni & Automazioni' },
    { id: 'installazioni', label: 'Nuove Serrande & Basculanti' }
  ],

  services: [
    { id: 'pronto-intervento-serrande', category: 'riparazioni', name: 'Pronto Intervento Sblocco Serrande & Basculanti', price: 'Su richiesta', duration: 'Intervento rapido', featured: true, desc: 'Sblocco serrande inceppate, fuori guida o con molle rotte per negozi, garage, magazzini e box auto a Ferrara e provincia.' },
    { id: 'sostituzione-molle-cavi', category: 'riparazioni', name: 'Sostituzione Molle, Cavi, Serrature & Gruppi di Sicurezza', price: 'Su preventivo', duration: 'In giornata', featured: true, desc: 'Ripristino meccanico completo con molle calibrate, cavi d’acciaio, serrature blindate e blindature antisollevamento.' },
    { id: 'motorizzazione-serrande', category: 'automazioni', name: 'Motorizzazione Serrande & Portoni Basculanti Esistenti', price: 'Su preventivo', duration: 'Su appuntamento', featured: true, desc: 'Installazione motori centrali o laterali, centraline, selettori a chiave e telecomandi su chiusure già installate.' },
    { id: 'nuove-serrande-avvolgibili', category: 'installazioni', name: 'Fornitura e Posa Serrande Avvolgibili Cieche o Microforate', price: 'Su preventivo', duration: 'Su misura', featured: false, desc: 'Serrande zincate o verniciate su misura per vetrine commerciali, laboratori e autorimesse con elevata resistenza.' },
    { id: 'portoni-basculanti-garage', category: 'installazioni', name: 'Portoni Basculanti per Garage & Box Condominiali', price: 'Su preventivo', duration: 'Su misura', featured: false, desc: 'Installazione e sostituzione basculanti manuali o motorizzati con predisposizione porta pedonale e aerazione.' }
  ],

  team: [
    { name: 'Intervento Diretto dei Titolari', role: 'Maurizio & Alessandro Zagatti', bio: 'Parli direttamente con chi viene ad eseguire il lavoro: niente call center, diagnosi precisa e risoluzione concreta.', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=600&q=80' },
    { name: 'Ricambi Affidabili', role: 'Durata nel Tempo', bio: 'Utilizziamo molle, motori e componenti selezionati per garantire apertura fluida e sicurezza quotidiana.', img: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=600&q=80' },
    { name: 'Copertura Ferrara e Provincia', role: 'Rapidità sul Territorio', bio: 'Operiamo su Ferrara città e nei comuni della provincia con mezzi attrezzati per risolvere spesso già al primo uscita.', img: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80' }
  ],

  reviews: [
    { author: 'Commerciante Ferrara', role: 'Pronto Intervento Serranda', text: 'Serranda del negozio bloccata la mattina presto: arrivati velocemente, lavoro pulito e risolto subito. Cinque stelle meritate.' },
    { author: 'Cliente Privato', role: 'Motorizzazione Garage', text: 'Professionali, puntuali e onesti. Hanno motorizzato la basculante del garage in modo impeccabile.' },
    { author: 'Cliente Provincia FE', role: 'Sostituzione Molle', text: 'Serietà e competenza artigiana ormai rare. Consigliatissimi.' }
  ],

  galleryCategories: [
    { id: 'all', label: 'Tutte le foto' },
    { id: 'serrande', label: 'Serrande & Basculanti' },
    { id: 'automazioni', label: 'Motori & Sicurezza' }
  ],

  gallery: [
    { cat: 'serrande', title: 'Serrande commerciali e chiusure metalliche', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80' },
    { cat: 'automazioni', title: 'Manutenzione meccanica e motorizzazioni', img: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=800&q=80' },
    { cat: 'serrande', title: 'Assistenza per negozi, capannoni e box auto', img: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80' },
    { cat: 'automazioni', title: 'Controllo guide, molle e sistemi di blocco', img: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80' }
  ],

  faqs: [
    { q: 'Cosa devo fare se la serranda del negozio o del garage è bloccata?', a: 'Evita di forzare il motore o tirare con violenza per non danneggiare le guide: scrivici su WhatsApp al 336 903 131 (anche mandando una foto) o chiamaci subito.' },
    { q: 'Potete motorizzare una basculante o serranda manuale già esistente?', a: 'Sì, nella maggior parte dei casi è possibile installare l’automazione verificando prima lo stato di molle, cavi e bilanciamento.' },
    { q: 'Operate solo a Ferrara città o anche in provincia?', a: 'Operiamo a Ferrara e in tutta la provincia.' }
  ],

  hoursSchedule: [
    { day: 'Lunedì – Venerdì', time: '08:00 – 19:00' },
    { day: 'Sabato', time: 'Su chiamata / Urgenze' },
    { day: 'Domenica', time: 'Chiuso' }
  ]
};