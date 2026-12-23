/* Le 5 attività aggiunte il 23/12/2026: tutti i dati stanno nella scheda in pri/ */
module.exports = ['beauty-green', 'daniela-corda', 'alissa', 'meraki', 'eleganza-assoluta'].map(n => { const m = require('../pri/' + n + '.js'); return { slug: m.slug, ...m.dati }; });
