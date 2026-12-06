/**
 * JM NextWeb – Salva le richieste della chat nel foglio "Contatti e trattative"
 * e avvisa Jessica e Michele per email. Gratuito (Google Apps Script).
 *
 * Dove va: nel foglio "Contatti e trattative" > Estensioni > Apps Script.
 * Come si pubblica: Esegui > "prova" una volta (per dare i permessi),
 * poi Implementa > Nuova implementazione > App web,
 * "Esegui come: me", "Chi ha accesso: chiunque". L'indirizzo che finisce con /exec
 * va messo nel sito, in data-endpoint del file index.html.
 */
const IMPOSTAZIONI = {
  FOGLIO_ID: '1D05042nznXhW6WOpLd_GlQ8Ljm-fHVpPO24bTvDJdzE',
  AVVISA: ['info.jmnextweb@gmail.com'],   // aggiungere qui altre email (es. quella di Jessica), separate da virgola
  FUSO: 'Europe/Rome',
  MAX_AL_MINUTO: 20                       // protezione dallo spam
};

function doPost(e) {
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (!d.nome || !(d.telefono || d.email)) return risposta(false, 'dati mancanti');
    if (troppe()) return risposta(false, 'troppe richieste');
    salva(d);
    return risposta(true);
  } catch (err) {
    console.error(err);
    return risposta(false, 'errore');
  }
}

// Aprendo l'indirizzo nel browser si vede se lo script è attivo
function doGet() { return ContentService.createTextOutput('Chat JM NextWeb: attiva.'); }

function salva(d) {
  const ora = Utilities.formatDate(new Date(), IMPOSTAZIONI.FUSO, 'dd/MM/yyyy HH:mm');
  const c = v => pulisci(v);
  const riga = [
    c(d.attivita),                                         // Attività
    c(d.citta),                                            // Città
    c(d.settore),                                          // Settore
    c(d.email),                                            // Email
    c(d.telefono),                                         // Telefono
    'Richiesta dalla chat del sito',                       // Segnale
    'da contattare',                                       // Stato
    ora,                                                   // Data ultimo contatto
    'Ricontattare entro 24 ore via ' + c(d.preferenza),    // Prossimo passo
    'Nome: ' + c(d.nome) + '. Interessa: ' + c(d.esigenza) + (d.messaggio ? '. Messaggio: ' + c(d.messaggio) : '') // Note
  ];
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try { SpreadsheetApp.openById(IMPOSTAZIONI.FOGLIO_ID).getSheets()[0].appendRow(riga); }
  finally { lock.releaseLock(); }

  const t = v => String(v == null ? '' : v).trim().slice(0, 500);
  const corpo = [
    'Nuova richiesta dalla chat del sito (' + ora + ')', '',
    'Nome: ' + t(d.nome),
    'Attività: ' + t(d.attivita) + ' (' + t(d.settore) + '), ' + t(d.citta),
    'Interessa: ' + t(d.esigenza),
    d.messaggio ? 'Messaggio: ' + t(d.messaggio) : '',
    'Ricontattare via ' + t(d.preferenza) + ': ' + t(d.telefono || d.email), '',
    'È già nel foglio "Contatti e trattative" con stato "da contattare".'
  ].filter(function (x) { return x !== null; }).join('\n');
  const mail = { to: IMPOSTAZIONI.AVVISA.join(','), subject: 'Nuova richiesta dalla chat: ' + t(d.attivita || d.nome), body: corpo, name: 'Chat JM NextWeb' };
  if (/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(d.email || '')) mail.replyTo = d.email;
  MailApp.sendEmail(mail);
}

// Toglie spazi in eccesso, taglia i testi troppo lunghi e impedisce che un testo diventi una formula nel foglio
function pulisci(v) {
  let s = String(v == null ? '' : v).replace(/\s+/g, ' ').trim().slice(0, 500);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function troppe() {
  const cache = CacheService.getScriptCache(), k = 'conta';
  const n = Number(cache.get(k) || 0) + 1;
  cache.put(k, String(n), 60);
  return n > IMPOSTAZIONI.MAX_AL_MINUTO;
}

function risposta(ok, motivo) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok, motivo: motivo || '' })).setMimeType(ContentService.MimeType.JSON);
}

// Prova dall'editor: aggiunge una riga di esempio e manda l'email. Poi cancellate la riga di prova dal foglio.
function prova() {
  salva({ nome: 'Prova Chat', attivita: 'Centro Prova', citta: 'Torino', settore: 'Centro estetico', esigenza: 'Prenotazioni online', messaggio: 'Riga di prova, si può cancellare', preferenza: 'WhatsApp', telefono: '+390000000000' });
}
