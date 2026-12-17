// Testi delle pagine di servizi, settori e città.
// Regola: solo cose vere che JM NextWeb fa davvero. Niente clienti, numeri o prezzi inventati.

export type Section = { h2: string; p?: string[]; list?: string[] };
export type Page = {
  slug: string;
  title: string;
  description: string;
  kicker: string;
  h1: string;
  lead: string;
  sections: Section[];
  faq: [string, string][];
  related: { href: string; label: string }[];
  service?: string; // nome del servizio per schema.org
  wa: string; // messaggio WhatsApp già scritto
};

const REL_SERVIZI = [
  { href: '/servizi/siti-web/', label: 'Siti web su misura' },
  { href: '/servizi/e-commerce/', label: 'E-commerce' },
  { href: '/servizi/prenotazioni-online/', label: 'Prenotazioni online' },
  { href: '/servizi/assistenti-ai/', label: 'Assistenti AI e automazioni' }
];
const others = (slug: string) => REL_SERVIZI.filter(r => !r.href.includes(slug));

export const SERVIZI: Page[] = [
  {
    slug: 'siti-web',
    service: 'Siti web su misura',
    title: 'Siti web su misura a Bergamo e Brescia | JM NextWeb',
    description: 'Siti web professionali, veloci da telefono e pensati per farsi trovare su Google. Per piccole imprese, saloni e professionisti di Bergamo e Brescia.',
    kicker: 'Servizio',
    h1: 'Siti web su misura per la tua attività',
    lead: 'Un sito che spiega in pochi secondi cosa fai, dove sei e come prenotarti. Disegnato da zero sulla tua immagine, veloce dal telefono e pronto per Google.',
    sections: [
      { h2: 'Cosa ottieni', list: [
        'Design creato da zero sulla tua immagine, niente modelli già visti',
        'Pagine veloci e perfette da telefono, dove arriva la maggior parte dei clienti',
        'Testi chiari che spiegano servizi, orari e come contattarti',
        'Pulsanti per chiamarti, scriverti su WhatsApp o prenotare',
        'Collegamento con la tua scheda Google e con Maps',
        'Hosting e piccole modifiche inclusi nei pacchetti'
      ] },
      { h2: 'Perché un sito, se ho già i social', p: [
        'I social sono utili, ma non sono tuoi e non rispondono alle ricerche su Google. Chi cerca "parrucchiere vicino a me" o "estetista a Bergamo" trova schede Google e siti, non post.',
        'Un sito fatto bene raccoglie in un posto solo le informazioni che il cliente cerca prima di scegliere: servizi, prezzi, foto, recensioni e il modo più veloce per prenotare.'
      ] },
      { h2: 'Come lavoriamo', list: [
        'Consulenza gratuita: capiamo la tua attività e cosa ti serve davvero',
        'Preventivo scritto con tempi e costi, prima di iniziare',
        'Anteprime da provare dal tuo telefono mentre costruiamo',
        'Messa online, spiegazione semplice e un referente unico anche dopo'
      ] },
      { h2: 'Hai già un sito?', p: [
        'Non sempre serve rifarlo. Spesso basta migliorare velocità, testi e pulsanti di contatto, oppure aggiungere le prenotazioni online al sito che hai già. In consulenza ti diciamo cosa conviene.'
      ] }
    ],
    faq: [
      ['Quante pagine ha il sito?', 'Dipende da cosa ti serve. Il pacchetto Presenza arriva fino a 5 pagine, che per molte attività locali sono sufficienti. Se servono più pagine lo vediamo insieme.'],
      ['Potrò modificare il sito da solo?', 'Le piccole modifiche sono incluse e le facciamo noi. Se preferisci gestire tu alcune parti, ne parliamo in consulenza.'],
      ['Quanto costa un sito?', 'Il prezzo è su misura e lo ricevi per iscritto dopo la consulenza gratuita, con tempi e costi chiari prima di iniziare.']
    ],
    related: others('siti-web'),
    wa: 'Ciao JM NextWeb, vorrei informazioni su un sito web per la mia attività.'
  },
  {
    slug: 'e-commerce',
    service: 'E-commerce',
    title: 'E-commerce per negozi e attività locali | JM NextWeb',
    description: 'Negozi online su misura per vendere prodotti, buoni regalo e servizi. Per attività di Bergamo e Brescia che vogliono vendere anche online.',
    kicker: 'Servizio',
    h1: 'E-commerce per vendere anche online',
    lead: 'Un negozio online semplice da usare per te e per i tuoi clienti. Per vendere prodotti, buoni regalo o pacchetti di servizi anche quando il negozio è chiuso.',
    sections: [
      { h2: 'Per chi è', list: [
        'Negozi che vogliono vendere i loro prodotti anche online',
        'Saloni e centri estetici che vendono prodotti, buoni regalo o pacchetti',
        'Professionisti che vendono consulenze o servizi a pacchetto'
      ] },
      { h2: 'Cosa ottieni', list: [
        'Catalogo prodotti chiaro, con foto e descrizioni curate',
        'Pagamento online e conferma automatica dell\'ordine',
        'Pagine veloci e facili da usare dal telefono',
        'Collegamento con il tuo sito e con i tuoi canali social',
        'Spiegazione semplice per gestire ordini e prodotti'
      ] },
      { h2: 'Partire in piccolo', p: [
        'Non serve aprire subito un grande negozio online. Spesso conviene partire con pochi prodotti o con i buoni regalo, vedere come risponde la tua clientela e crescere dopo.',
        'In consulenza guardiamo cosa vendi, a chi e come lo spedisci o consegni, e ti proponiamo la soluzione più semplice per iniziare.'
      ] }
    ],
    faq: [
      ['Posso vendere i buoni regalo del mio salone online?', 'Sì, è uno dei modi più semplici per iniziare a vendere online, soprattutto nei periodi di festa.'],
      ['Devo avere un magazzino?', 'No. Possiamo partire con servizi, pacchetti o pochi prodotti che hai già in negozio.'],
      ['Quanto costa un e-commerce?', 'Dipende da quanti prodotti hai e da come gestisci pagamenti e spedizioni. Ricevi un preventivo scritto dopo la consulenza gratuita.']
    ],
    related: others('e-commerce'),
    wa: 'Ciao JM NextWeb, vorrei informazioni su un e-commerce per la mia attività.'
  },
  {
    slug: 'prenotazioni-online',
    service: 'Prenotazioni online',
    title: 'Prenotazioni online senza commissioni | JM NextWeb Bergamo e Brescia',
    description: 'Prenotazioni online per parrucchieri, centri estetici e professionisti: i clienti prenotano da soli, promemoria automatici e nessuna commissione sulle prenotazioni.',
    kicker: 'Servizio',
    h1: 'Prenotazioni online, senza commissioni',
    lead: 'I clienti scelgono giorno e ora da soli, anche di sera. Tu ritrovi l\'agenda già piena e meno telefonate da gestire mentre lavori.',
    sections: [
      { h2: 'Cosa ottieni', list: [
        'Calendario sempre aggiornato, anche con più collaboratori',
        'Conferma immediata al cliente',
        'Promemoria automatici il giorno prima, via WhatsApp o email',
        'Disdette che liberano il posto per un altro cliente',
        'Richiamo dei clienti che non tornano da tempo',
        'Richiesta di recensione Google dopo l\'appuntamento'
      ] },
      { h2: 'Funziona anche sul sito che hai già', p: [
        'Nella maggior parte dei casi non serve rifare il sito: aggiungiamo le prenotazioni a quello che hai, senza cambiarne l\'aspetto. Il pulsante "Prenota" può stare anche sulla scheda Google e sui social.'
      ] },
      { h2: 'Perché senza commissioni', p: [
        'Molte piattaforme di prenotazione trattengono una parte del prezzo o mettono i tuoi clienti accanto ai concorrenti. Con un sistema tuo, i clienti restano tuoi e non paghi una commissione su ogni appuntamento.'
      ] },
      { h2: 'Quanto tempo ti restituisce', p: [
        'Ogni messaggio per fissare, spostare o confermare un appuntamento ti porta via qualche minuto. Moltiplicato per tutti i giorni, sono ore al mese. Nella home trovi un calcolatore per fare una stima con i tuoi numeri.'
      ] }
    ],
    faq: [
      ['I miei clienti più anziani riusciranno a prenotare?', 'Chi preferisce telefonare può continuare a farlo. Le prenotazioni online si aggiungono, non tolgono niente.'],
      ['Posso decidere io orari e servizi prenotabili?', 'Sì: scegli tu orari, durata dei servizi, pause e collaboratori.'],
      ['Ci sono commissioni sulle prenotazioni?', 'No. Il costo è concordato nel preventivo, senza percentuali sui tuoi appuntamenti.']
    ],
    related: others('prenotazioni-online'),
    wa: 'Ciao JM NextWeb, vorrei informazioni sulle prenotazioni online per la mia attività.'
  },
  {
    slug: 'assistenti-ai',
    service: 'Assistenti AI e automazioni',
    title: 'Assistenti AI e automazioni per piccole imprese | JM NextWeb',
    description: 'Assistenti AI che rispondono ai clienti con le informazioni della tua attività, anche di notte, e automazioni per promemoria e messaggi ripetitivi. Bergamo e Brescia.',
    kicker: 'Servizio',
    h1: 'Assistenti AI e automazioni che lavorano per te',
    lead: 'Un assistente che risponde ai clienti con le informazioni della tua attività, anche quando sei chiuso. E messaggi ripetitivi che partono da soli, al momento giusto.',
    sections: [
      { h2: 'Cosa fa l\'assistente', list: [
        'Conosce orari, prezzi e servizi della tua attività',
        'Risponde su sito e WhatsApp, anche di sera e nei festivi',
        'Prenota direttamente nel calendario',
        'Ti passa la conversazione quando serve una persona'
      ] },
      { h2: 'Automazioni utili', list: [
        'Promemoria degli appuntamenti il giorno prima',
        'Richiamo dei clienti che non tornano da tempo',
        'Richiesta di recensione dopo il servizio',
        'Riepilogo semplice di richieste e prenotazioni'
      ] },
      { h2: 'Dove non usiamo l\'AI', p: [
        'Le decisioni restano tue. Impostiamo l\'assistente solo sulle informazioni della tua attività e gli diciamo quando fermarsi e passare a te. Dietro ogni progetto ci siamo noi, Jessica e Michele.'
      ] },
      { h2: 'Farsi trovare dagli assistenti AI', p: [
        'Sempre più persone chiedono consigli a ChatGPT, Gemini o Perplexity. Pagine chiare, scheda Google curata e informazioni coerenti aiutano questi assistenti a capire chi sei e a citarti.'
      ] }
    ],
    faq: [
      ['L\'assistente può sbagliare con i miei clienti?', 'Lo impostiamo solo sulle informazioni della tua attività e gli diciamo quando passare la conversazione a te. Le decisioni importanti restano sempre tue.'],
      ['Serve essere pratici di tecnologia?', 'No. Lo prepariamo noi e ti spieghiamo tutto con parole semplici.'],
      ['Posso provarlo prima?', 'Sì: nella home, nella scheda Assistente AI, trovi una prova con un esempio di attività su appuntamento.']
    ],
    related: others('assistenti-ai'),
    wa: 'Ciao JM NextWeb, vorrei informazioni su un assistente AI per la mia attività.'
  }
];

const REL_SETTORI = [
  { href: '/settori/parrucchieri/', label: 'Parrucchieri e barbieri' },
  { href: '/settori/centri-estetici/', label: 'Centri estetici e beauty salon' },
  { href: '/settori/professionisti/', label: 'Professionisti e studi' }
];

export const SETTORI: Page[] = [
  {
    slug: 'parrucchieri',
    title: 'Sito e prenotazioni online per parrucchieri | JM NextWeb Bergamo e Brescia',
    description: 'Sito web, prenotazioni online, promemoria e recensioni Google per parrucchieri e barbieri di Bergamo e Brescia. Meno telefonate, agenda più piena.',
    kicker: 'Settore',
    h1: 'Sito e prenotazioni online per parrucchieri e barbieri',
    lead: 'Hai le mani impegnate tutto il giorno e il telefono che squilla. Ti aiutiamo a far prenotare i clienti da soli e a farti trovare da chi cerca un salone in zona.',
    sections: [
      { h2: 'I problemi che risolviamo', list: [
        'Telefonate e messaggi per prenotare mentre stai lavorando',
        'Clienti che non si presentano o disdicono all\'ultimo',
        'Clienti abituali che smettono di venire senza che te ne accorga',
        'Poche recensioni recenti su Google rispetto ai saloni vicini'
      ] },
      { h2: 'Cosa ti proponiamo', list: [
        'Sito su misura con servizi, prezzi, foto dei lavori e pulsante Prenota',
        'Prenotazioni online senza commissioni, anche con più collaboratori',
        'Promemoria automatici il giorno prima',
        'Richiamo dei clienti che non tornano da tempo',
        'Richiesta di recensione Google dopo ogni appuntamento',
        'Assistente che risponde ai messaggi anche a salone chiuso'
      ] },
      { h2: 'Una sera tipo, con noi', p: [
        'Sono le 21:47, il salone è chiuso. Una cliente scrive per sapere se domani c\'è posto. L\'assistente le propone due orari, lei sceglie, la prenotazione entra nel calendario e il giorno prima le arriva il promemoria. Tu lo scopri la mattina.'
      ] }
    ],
    faq: [
      ['Devo cambiare il gestionale che uso?', 'Non sempre. In consulenza guardiamo cosa usi oggi e ti diciamo se conviene collegarlo o sostituirlo.'],
      ['Funziona anche per un barbiere da solo?', 'Sì. Anzi, chi lavora da solo è quello che risparmia più tempo al telefono.'],
      ['Quanto costa?', 'Ricevi un preventivo su misura e scritto dopo la consulenza gratuita.']
    ],
    related: [...REL_SETTORI.filter(r => !r.href.includes('parrucchieri')), { href: '/servizi/prenotazioni-online/', label: 'Prenotazioni online' }],
    wa: 'Ciao JM NextWeb, ho un salone e vorrei informazioni su sito e prenotazioni online.'
  },
  {
    slug: 'centri-estetici',
    title: 'Sito e prenotazioni per centri estetici e beauty salon | JM NextWeb',
    description: 'Sito web, prenotazioni online, vendita di pacchetti e buoni regalo e recensioni Google per centri estetici e beauty salon di Bergamo e Brescia.',
    kicker: 'Settore',
    h1: 'Sito e prenotazioni per centri estetici e beauty salon',
    lead: 'Trattamenti diversi, durate diverse, cabine e collaboratrici da organizzare. Ti aiutiamo a far prenotare le clienti da sole e a vendere pacchetti anche online.',
    sections: [
      { h2: 'I problemi che risolviamo', list: [
        'Agenda complicata da gestire tra trattamenti, cabine e collaboratrici',
        'Messaggi continui per chiedere prezzi e disponibilità',
        'Buchi in agenda per disdette dell\'ultimo momento',
        'Pacchetti e buoni regalo venduti solo in negozio'
      ] },
      { h2: 'Cosa ti proponiamo', list: [
        'Sito su misura con trattamenti, prezzi e foto curate',
        'Prenotazioni online per trattamento, durata e operatrice',
        'Promemoria automatici e disdette che liberano il posto',
        'Vendita online di pacchetti e buoni regalo',
        'Richiesta di recensione Google dopo il trattamento',
        'Assistente che risponde alle domande più comuni'
      ] },
      { h2: 'Il vantaggio di vendere online', p: [
        'Buoni regalo e pacchetti di trattamenti si vendono bene anche online, soprattutto nei periodi di festa. La cliente paga, riceve il buono e tu ritrovi l\'incasso senza aver risposto a un messaggio.'
      ] }
    ],
    faq: [
      ['Le clienti possono scegliere l\'operatrice?', 'Sì, se lo vuoi. Possiamo impostare le prenotazioni per trattamento, durata e operatrice.'],
      ['Posso vendere i buoni regalo online?', 'Sì, è una delle prime cose che consigliamo ai centri estetici.'],
      ['Quanto costa?', 'Ricevi un preventivo su misura e scritto dopo la consulenza gratuita.']
    ],
    related: [...REL_SETTORI.filter(r => !r.href.includes('centri-estetici')), { href: '/servizi/e-commerce/', label: 'E-commerce' }],
    wa: 'Ciao JM NextWeb, ho un centro estetico e vorrei informazioni su sito e prenotazioni online.'
  },
  {
    slug: 'professionisti',
    title: 'Siti web per professionisti e studi | JM NextWeb Bergamo e Brescia',
    description: 'Siti web chiari e professionali per commercialisti, consulenti, studi medici e professionisti di Bergamo e Brescia, con appuntamenti online e richieste ordinate.',
    kicker: 'Settore',
    h1: 'Siti web per professionisti e studi',
    lead: 'Chi ti cerca vuole capire subito di cosa ti occupi e se sei la persona giusta. Ti aiutiamo a spiegarlo bene e a ricevere richieste già ordinate.',
    sections: [
      { h2: 'Per chi è', list: [
        'Commercialisti, consulenti e studi professionali',
        'Studi medici, dentisti, fisioterapisti e terapisti',
        'Personal trainer, coach e liberi professionisti'
      ] },
      { h2: 'Cosa ti proponiamo', list: [
        'Sito chiaro che spiega servizi, metodo e chi sei',
        'Prenotazione online di appuntamenti o prime consulenze',
        'Modulo di richiesta che raccoglie già le informazioni utili',
        'Promemoria automatici degli appuntamenti',
        'Scheda Google curata e coerente con il sito'
      ] },
      { h2: 'Fiducia prima di tutto', p: [
        'Per un professionista il sito è spesso il primo incontro. Testi semplici, una foto vera, il tuo modo di lavorare e le domande frequenti fanno più di mille effetti speciali.'
      ] }
    ],
    faq: [
      ['Posso far prenotare solo la prima consulenza?', 'Sì. Puoi decidere quali appuntamenti sono prenotabili online e quali no.'],
      ['Il sito rispetta la privacy dei clienti?', 'Raccogliamo solo i dati che servono per ricontattare, con informativa privacy chiara.'],
      ['Quanto costa?', 'Ricevi un preventivo su misura e scritto dopo la consulenza gratuita.']
    ],
    related: [...REL_SETTORI.filter(r => !r.href.includes('professionisti')), { href: '/servizi/siti-web/', label: 'Siti web su misura' }],
    wa: 'Ciao JM NextWeb, sono un professionista e vorrei informazioni su un sito web.'
  }
];

export const CITTA: Page[] = [
  {
    slug: 'web-agency-bergamo',
    title: 'Web agency a Bergamo: siti, prenotazioni online e AI | JM NextWeb',
    description: 'JM NextWeb, web agency per Bergamo e provincia: siti web su misura, e-commerce, prenotazioni online e assistenti AI per saloni, centri estetici e piccole imprese.',
    kicker: 'Bergamo e provincia',
    h1: 'Web agency per attività di Bergamo e provincia',
    lead: 'Siamo Jessica e Michele. Aiutiamo parrucchieri, centri estetici, professionisti e piccole imprese di Bergamo e provincia a farsi trovare online e a lavorare con meno telefonate.',
    sections: [
      { h2: 'Cosa facciamo per le attività bergamasche', list: [
        'Siti web su misura, veloci e pensati per le ricerche della tua zona',
        'Prenotazioni online senza commissioni',
        'E-commerce per vendere prodotti, pacchetti e buoni regalo',
        'Assistenti AI e automazioni per i messaggi ripetitivi',
        'Scheda Google curata, per comparire su Maps quando ti cercano vicino'
      ] },
      { h2: 'Perché la ricerca locale conta', p: [
        'Chi cerca un parrucchiere, un\'estetista o un professionista lo fa quasi sempre vicino a casa o al lavoro: in città, nelle valli o nella bassa. Google mostra prima le attività con scheda curata, recensioni recenti e un sito chiaro.',
        'Lavoriamo su tutti e tre insieme, perché da soli funzionano a metà.'
      ] },
      { h2: 'Come iniziamo', list: [
        'Consulenza gratuita di 30 minuti per capire la tua attività',
        'Preventivo scritto con tempi e costi',
        'Anteprime da provare dal telefono, poi messa online',
        'Un referente unico anche dopo il lancio'
      ] }
    ],
    faq: [
      ['Lavorate solo a Bergamo città?', 'No, seguiamo attività di Bergamo e di tutta la provincia, oltre alla provincia di Brescia.'],
      ['Quanto tempo serve per avere il sito online?', 'Dipende da cosa ti serve: i tempi sono scritti nel preventivo, prima di iniziare.'],
      ['La consulenza è davvero gratuita?', 'Sì, senza impegno. Ti ricontattiamo entro 24 ore lavorative per fissarla.']
    ],
    related: [{ href: '/web-agency-brescia/', label: 'Web agency a Brescia' }, ...REL_SERVIZI.slice(0, 2), { href: '/settori/parrucchieri/', label: 'Parrucchieri e barbieri' }],
    wa: 'Ciao JM NextWeb, ho un\'attività in provincia di Bergamo e vorrei una consulenza gratuita.'
  },
  {
    slug: 'web-agency-brescia',
    title: 'Web agency a Brescia: siti, prenotazioni online e AI | JM NextWeb',
    description: 'JM NextWeb, web agency per Brescia e provincia: siti web su misura, e-commerce, prenotazioni online e assistenti AI per saloni, centri estetici e piccole imprese.',
    kicker: 'Brescia e provincia',
    h1: 'Web agency per attività di Brescia e provincia',
    lead: 'Siamo Jessica e Michele. Aiutiamo parrucchieri, centri estetici, professionisti e piccole imprese di Brescia e provincia a ricevere più prenotazioni e a perdere meno tempo.',
    sections: [
      { h2: 'Cosa facciamo per le attività bresciane', list: [
        'Siti web su misura, chiari e veloci dal telefono',
        'Prenotazioni online con promemoria automatici',
        'E-commerce per prodotti, pacchetti e buoni regalo',
        'Assistenti AI che rispondono anche fuori orario',
        'Scheda Google e recensioni, per farti scegliere tra le attività vicine'
      ] },
      { h2: 'Farsi scegliere in zona', p: [
        'Da Brescia città ai paesi della provincia, i clienti confrontano le attività vicine in pochi secondi: foto, recensioni, orari e quanto è facile prenotare. Ti aiutiamo a vincere quel confronto.',
        'Partiamo da quello che hai già e aggiungiamo solo ciò che serve davvero.'
      ] },
      { h2: 'Come iniziamo', list: [
        'Consulenza gratuita di 30 minuti per capire la tua attività',
        'Preventivo scritto con tempi e costi',
        'Anteprime da provare dal telefono, poi messa online',
        'Un referente unico anche dopo il lancio'
      ] }
    ],
    faq: [
      ['Lavorate solo a Brescia città?', 'No, seguiamo attività di Brescia e di tutta la provincia, oltre alla provincia di Bergamo.'],
      ['Posso tenere il sito che ho già?', 'Spesso sì: possiamo migliorarlo o aggiungere le prenotazioni online senza rifarlo.'],
      ['La consulenza è davvero gratuita?', 'Sì, senza impegno. Ti ricontattiamo entro 24 ore lavorative per fissarla.']
    ],
    related: [{ href: '/web-agency-bergamo/', label: 'Web agency a Bergamo' }, ...REL_SERVIZI.slice(2), { href: '/settori/centri-estetici/', label: 'Centri estetici' }],
    wa: 'Ciao JM NextWeb, ho un\'attività in provincia di Brescia e vorrei una consulenza gratuita.'
  }
];

export const HUB_SERVIZI = REL_SERVIZI;
export const HUB_SETTORI = REL_SETTORI;
