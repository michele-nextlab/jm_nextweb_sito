import { SERVIZI, SETTORI, CITTA } from '../data/pages';
// Sitemap generata a ogni build: aggiungere qui le pagine nuove che non sono in pages.ts
export function GET(){
  const day = new Date().toISOString().slice(0, 10);
  const paths = ['/', '/servizi/', '/settori/', '/lavori/',
    ...SERVIZI.map(p => `/servizi/${p.slug}/`), ...SETTORI.map(p => `/settori/${p.slug}/`), ...CITTA.map(p => `/${p.slug}/`), '/privacy.html'];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map(p => `  <url><loc>https://jmnextweb.it${p}</loc><lastmod>${day}</lastmod></url>`).join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
