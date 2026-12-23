module.exports = {
  slug: 'tropical-island-cedcba',
  dati: {
    nome: 'Tropical Island', tipo: 'Solarium ed estetica', tel: '351 546 4050',
    col: { bg: '#fff3e4', ink: '#12302f', acc: '#b1460a', on: '#ffffff', alt: '#ffd0ac', card: '#fffaf3' },
    h1: 'Tre isole, a due passi da casa', sub: 'Solarium, estetica e massaggi in Via Chiassi, in Via San Polo e a Villanuova sul Clisi. Aperti dal lunedì al sabato.', cta: 'Prenota la seduta', cta2: 'Apri la tessera', hs: 'Minuti e prezzi, senza sorprese',
    storia: ['Da più di quindici anni, tre isole'], fonte: 'Sedi, orari e prezzi dal sito attuale tropicalisland.it; tutto da confermare.',
    tool: { t: 'tessera', h: 'La tessera dell’isola', p: 'Ogni seduta un timbro, tutto nel telefono. E ti ricorda di lasciar passare almeno 48 ore.', cfg: { pacchetti: [['Scalo', 5], ['Vacanza', 10], ['Residente', 15]], nota: 'Tra una seduta e l’altra servono almeno 48 ore: la prenotazione ne tiene conto.' } },
    pren: [['Doccia solare', '20 minuti'], ['Lettino', '30 minuti'], ['Viso', '15 minuti'], ['Abbronzatura spray', '30 minuti'], ['Massaggio', '50 minuti'], ['Epilazione', '40 minuti'], ['Unghie', '75 minuti'], ['Trattamento corpo', '45 minuti']],
    faq: [['In quale sede prenoto?', 'In quella che ti è più comoda: Via Chiassi 19, Via San Polo 325 o Villanuova sul Clisi. Gli orari sono gli stessi.'], ['Posso fare la lampada a sedici anni?', 'No. In Italia il solarium è vietato ai minori di 18 anni, e anche in gravidanza.'], ['Quanto deve passare tra due sedute?', 'Almeno 48 ore, meglio qualche giorno. E mai nello stesso giorno in cui hai preso il sole.'], ['Alta pressione o alta potenza?', 'Cambiano le lampade, i tempi e il prezzo. L’operatore sceglie in base al fototipo, non alla fretta.'], ['Lo spray macchia i vestiti?', 'Nelle prime ore sì. Vieni con abiti scuri e larghi e non fare la doccia fino al giorno dopo.'], ['I prezzi sono uguali in tutte le sedi?', 'Per la ricostruzione unghie possono cambiare da un centro all’altro. Chiedi alla sede scelta.']]
  },
  frasi: { prezzi: 'Prezzi letti sul sito attuale. Li ricontrolliamo con ogni sede.', tempo: 'Quanto stai sull’isola', sed: ['Si fa così', 'Atterraggio morbido', 'I tre passi'], voci: 'Minuti e prezzi', pren: 'Scegli cosa, giorno e ora. La sede si conferma per telefono:', domande: 'Prima di accendere', orari: 'Orari dal sito attuale, uguali per le tre sedi. Da confermare.' },
  regia: {
    nomi: ['Le isole', 'Servizi'], a: 'cerchio colma', f: 'baia', m: 'striscia', ft: 'mare', fc: 'foglia', o: 1, r: [16, 28], or: { 0: null, 1: [600, 1200], 2: [600, 1200], 3: [600, 1200], 4: [600, 1200], 5: [600, 1200], 6: [540, 1140] },
    q: [['coda', 'Tangenziale, ore 18.', 'Fuori sono quattro gradi.'], ['palma', 'Uscita: isola.', 'Ce ne sono tre. Una è di strada.', 'centro'], ['lettino', 'Un po’ di caldo, minuti contati.', 'Occhialini, musica, e il telefono fuori.', 1], ['ombrellone', 'La tangenziale è ancora lì. Tu no.', '']],
    chi: ['Paolo Agostini ha acceso la prima insegna più di quindici anni fa. Oggi i centri sono tre: due a Brescia, uno a Villanuova sul Clisi.', 'Non serve l’aereo. Serve trovare parcheggio.'],
    casaT: 'Prima di partire', casa: [['le-tre-sedi', 'occhiali', 'Dove siamo e chi chiamare'], ['sole-con-testa', '', 'Regole chiare per una pelle che dura'], ['listino', 'giallo', 'Solarium, estetica, benessere']],
    ins: 'Quale isola ti viene comoda?', ins2: 'Si apre alle dieci, il sabato alle nove', vc: 'Scopri le tre isole', pt: 'A che ora atterri?', scegli: 'Scegli il tuo clima', pn: 'la seduta'
  },
  centro: `
[sedi] Dove atterrare
- Brescia, Via Chiassi :: Via Chiassi 19, Brescia :: 351 546 4050 :: Lunedì-venerdì 10-20, sabato 9-19
- Brescia, San Polo :: Via San Polo 325, Brescia :: 353 303 6463 / 327 871 4936 :: Sede ampliata. Lunedì-venerdì 10-20, sabato 9-19
- Villanuova sul Clisi :: Viale Martiri della Libertà 27, Villanuova sul Clisi :: 388 259 5344 :: Lunedì-venerdì 10-20, sabato 9-19
[griglia] Uguale dappertutto
- Orari :: Dal lunedì al sabato, senza pausa pranzo.
- Dispositivi :: Certificati e controllati.
- Tessera :: Pensata per valere in tutte e tre le sedi: lo decidete voi.`,
  testo: `
# Doccia solare | luce spalla 0 | {"tono":"sole","nota":"Muovi la luce sulla spalla: in piedi il colore arriva uniforme."}
In piedi, pochi minuti. Alta potenza o alta pressione.
> Ti prepari :: Pelle pulita, niente profumo, occhialini.
> Entri :: Il tempo lo imposta l’operatore, dopo aver guardato il fototipo.
> Esci :: Crema, acqua, e almeno 48 ore di pausa.
! Si parte corti :: Le prime volte bastano i tempi più bassi del listino. Una scottatura non abbronza, rovina.
* Alta potenza, 10 minuti :: 7 €
* Alta potenza, 12 minuti :: 8 €
* Alta potenza, 14 minuti :: 9 €
* Alta potenza, 17 minuti :: 11 €
* Alta pressione :: 10 o 12 €
# Lettino | lettino lettino 1 | {"F":[[0,"Spento. Prima quattro domande sulla tua pelle.","Spento"],[1,"Si comincia sempre da qui: pochi minuti, anche se ti sembrano niente.","Prime volte"],[8,"Ci si arriva dopo qualche seduta. Con pelle chiarissima, forse mai.","Pelle abituata"],[14,"I tempi lunghi li decide l’operatore. Il cursore serve solo a farsi un’idea.","Solo con l’operatore"]],"on":["Vietato ai minori e in gravidanza","I raggi UV invecchiano la pelle e aumentano il rischio di tumori. Se hai molti nei, pelle chiarissima o prendi farmaci, chiedi prima al medico."]}
Sdraiata, con la musica. Alta potenza o alta pressione, da sei a trenta minuti.
> Il fototipo :: Si guarda prima di tutto: colore di occhi, capelli, pelle.
> Il tempo :: Scelto e scritto. Nessuno allunga di nascosto.
> La pausa :: Due giorni almeno, prima di tornare.
* Alta potenza, 10 minuti :: 8 €
* Alta potenza, 14 minuti :: 10 €
* Alta potenza, 20 minuti :: 13 €
* Alta pressione, 26 minuti :: 13 €
* Alta pressione, 30 minuti :: 14 €
# Viso trifacciale ed esafacciale | luce pelle 2 | {"tono":"accento","nota":"Tre lampade o sei: la luce arriva anche ai lati."}
Solo il viso. Quando il resto è sotto il maglione.
> Struccata :: Del tutto. Il mascara no, neanche quello.
> Occhialini :: Chiudere gli occhi non basta a proteggerli.
> Idratata :: Subito dopo, e di nuovo la sera.
! Il viso è quello che invecchia prima :: Usalo con misura e non saltare la protezione quando esci al sole vero.
* Trifacciale :: 5 €
* Esafacciale :: 6 €
# Abbronzatura spray | olio mare 3 | {"tono":"acqua","nota":"Tocca: una nuvola fine, e il colore arriva senza raggi."}
Body Paint: colore senza raggi UV, in mezz’ora.
> Prima :: Scrub il giorno prima, niente crema il giorno stesso.
> Durante :: Uno spruzzo fine, in piedi, girandosi piano.
> Dopo :: Vestiti scuri e larghi. Doccia dal giorno dopo.
! È la scelta furba per un evento :: Niente raggi, niente ciclo di sedute. Dura qualche giorno, poi se ne va da solo.
* Parte superiore :: 15 €
* Tutto il corpo :: 25 €
# Massaggi | massaggio giallo 4 | {"dove":"apre","scena":"luce","tono":"sole","nota":"Muovi la luce: la faccia di chi esce da qui è più o meno questa."}
Venti, trenta o cinquanta minuti. Anche con la pressoterapia insieme.
> Venti minuti :: Collo e spalle, tra un impegno e l’altro.
> Trenta :: Schiena intera, oppure pressoterapia e mani insieme.
> Cinquanta :: Tutto il corpo, senza fretta.
! Il sabato si riempie :: Per i cinquanta minuti chiama qualche giorno prima. Per i venti spesso c’è posto.
* Massaggio 20 minuti :: da 25 €
* Massaggio 30 minuti :: da 35 €
* Massaggio 50 minuti :: da 50 €
* Presso-massaggio 30 minuti :: da 30 €
# Trattamenti corpo | corpo foglia 7 | {"tono":"accento","nota":"Tocca la foglia: qui i trattamenti sanno di verde e di argilla."}
Fanghi, bendaggi, peeling. Per gambe e pelle spenta.
> Il peeling :: Toglie lo strato secco: anche il colore, dopo, viene più uniforme.
> Il fango :: Solo gambe o corpo intero, avvolta e al caldo.
> Il bendaggio :: Fresco e leggero, ideale d’estate.
! Prima il peeling, poi il sole :: Mai nello stesso giorno. Lascia passare almeno un giorno tra uno e l’altro.
* Peeling corpo :: 30 €
* Fango gambe :: 15 €
* Fango intero :: 25 €
* Bendaggio :: 20 €
* Corpo specifico :: da 70 €
* Pulizia schiena :: 35 €
* Viso specifico :: da 60 €
# Epilazione donna e uomo | ciclo tulip 5 | {"stato":{"date":[["3","mar","Gambe",1],["31","mar","Sopracciglia",0],["28","apr","Gambe",0],["26","mag","Tutto",0],["20","giu","Mare",1]]},"notap":"Esempio: una data ogni quattro settimane."}
Dai baffetti alla schiena. Con un prezzo unico per chi fa tutto.
~ Quattro settimane e si torna :: Se le date sono già segnate, a giugno sei pronta senza corse.
> Prima :: Uno scrub due giorni prima, nessuna crema quel giorno.
> Durante :: Una zona dopo l’altra, senza pause.
> Dopo :: Niente lampada per almeno 24 ore, meglio 48.
! Il solarium dopo la ceretta no :: La pelle è scoperta e si irrita. Fai la lampada prima, o aspetta due giorni.
* Donna, completa :: 40 €
* Gamba intera :: 20 €
* Mezza gamba :: 13 €
* Inguine intero :: 10 €
* Sopracciglia :: 6 €
* Baffetti :: 5 €
* Uomo, gamba intera :: 25 €
* Uomo, braccia :: 12 €
# Unghie e pedicure | olio pediluvio 6 | {"tono":"acqua","nota":"Tocca l’acqua: i petali sono compresi nella pausa."}
Manicure, french, semipermanente, gel. Piedi compresi.
> La base :: Lima, cuticole, e una decisione sulla lunghezza.
> Il lavoro :: Semipermanente, copertura o allungamento con cartina.
> Il ritocco :: Refill quando la ricrescita comincia a vedersi.
! Un’unghia rotta costa cinque euro :: Non aspettare il prossimo appuntamento: passa e si ripara.
* Manicure con french :: 17 €
* Pedicure estetico :: da 25 €
* Semipermanente :: da 30 €
* Copertura gel :: da 40 €
* Allungamento con cartina :: da 50 €
* Riparazione unghia :: 5 €
# Dopo il sole | prodotti mare - | {"on":["La crema è metà del colore","Una pelle secca si spella e perde l’abbronzatura in pochi giorni. Mattina e sera, anche quando non ne hai voglia."]}
Creme e oli per far durare il colore.
~ Quanto dura il flacone? :: Trascina i giorni. Se dopo un mese è ancora pieno, ne stai usando poco.
> Prima :: Un acceleratore senza filtro non è una protezione: chiedi cosa stai comprando.
> Dopo :: Doposole o crema ricca, sulla pelle ancora tiepida.
> Al mare :: Protezione vera, anche se sei già abbronzata.

@ Le tre sedi | ombrellone | nav
Via Chiassi, San Polo, Villanuova
Tre centri, stessi orari: dal lunedì al venerdì dalle 10 alle 20, sabato dalle 9 alle 19. La domenica si riposa.
[sedi] Scegli la più vicina
- Via Chiassi :: Via Chiassi 19, Brescia :: 351 546 4050 :: tropicalislandchiassi@gmail.com
- San Polo :: Via San Polo 325, Brescia :: 353 303 6463 / 327 871 4936 :: tropicalislandbrescia@gmail.com
- Villanuova :: Viale Martiri della Libertà 27, Villanuova sul Clisi :: 388 259 5344 :: tropicalvillanuova@gmail.com
[foto occhiali] San Polo si è allargata
È la sede ampliata, quella che ha preso il posto del centro di Viale Sant’Eufemia.
=> contatti | Orari e contatti
@ Sole con testa | volto
Le regole prima dei minuti
Un solarium serio ti dice anche di no. Ecco quando.
[griglia] Quando non si fa
- Sotto i 18 anni :: È vietato dalla legge, senza eccezioni.
- In gravidanza :: Vietato anche questo.
- Fototipo 1 :: Pelle chiarissima, lentiggini, capelli rossi: ti scotti e basta.
- Con farmaci fotosensibili :: Alcuni antibiotici e antinfiammatori reagiscono alla luce. Chiedi al medico.
- Se hai molti nei :: Prima il dermatologo, poi eventualmente noi.
- Dopo una scottatura :: Si aspetta che la pelle sia tornata normale.
[testo] Perché lo scriviamo in grande
I raggi UV, del sole e delle lampade, invecchiano la pelle e aumentano il rischio di tumori. Per questo i tempi sono contati, gli occhialini obbligatori e le pause vere.
@ Listino | spalla
Quanto costa il caldo
Tutti i prezzi pubblicati oggi sul sito, in una pagina sola.
[listino] Solarium
* Trifacciale :: 5 €
* Esafacciale :: 6 €
* Doccia alta potenza, 10 minuti :: 7 €
* Doccia alta potenza, 17 minuti :: 11 €
* Lettino alta potenza, 6 o 8 minuti :: 7 €
* Lettino alta potenza, 17 minuti :: 12 €
* Lettino alta pressione, 30 minuti :: 14 €
* Spray corpo :: 25 €
[listino] Estetica e benessere
Per le unghie il prezzo può cambiare da una sede all’altra.
* Epilazione donna completa :: 40 €
* Fango intero :: 25 €
* Pulizia schiena :: 35 €
* Semipermanente :: da 30 €
* Massaggio 50 minuti :: da 50 €
* Presso-massaggio :: da 30 €`
};
