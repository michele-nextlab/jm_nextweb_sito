// Dati dell'agenzia: un solo posto. Se cambia un numero, si cambia qui (e in public/assets/app.js e chat.js per la home).
export const BIZ = {
  name: 'JM NextWeb',
  slogan: 'Il tuo valore, la nostra missione.',
  site: 'https://jmnextweb.it',
  email: 'info.jmnextweb@gmail.com',
  whatsapp: '393384424011',
  phones: [
    { label: 'Michele', tel: '+393384424011', show: '+39 338 442 4011' },
    { label: 'Jessica', tel: '+393930897204', show: '+39 393 089 7204' }
  ],
  founders: ['Michele Peroni', 'Jessica Castellano'],
  areas: 'province di Bergamo e Brescia',
  piva: '' // da inserire quando JM NextWeb la comunica
};

export const waLink = (text: string) => `https://wa.me/${BIZ.whatsapp}?text=${encodeURIComponent(text)}`;
