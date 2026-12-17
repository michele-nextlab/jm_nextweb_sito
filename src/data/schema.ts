import { BIZ } from './business';
import type { Page } from './pages';

const ORG = { '@type': 'ProfessionalService', '@id': `${BIZ.site}/#agenzia`, name: BIZ.name, url: `${BIZ.site}/` };
const AREA = [{ '@type': 'AdministrativeArea', name: 'Provincia di Bergamo' }, { '@type': 'AdministrativeArea', name: 'Provincia di Brescia' }];

export function pageSchema(p: Page, path: string) {
  const out: any[] = [ORG, {
    '@type': 'WebPage', '@id': `${BIZ.site}${path}#pagina`, url: `${BIZ.site}${path}`, name: p.title, description: p.description, inLanguage: 'it-IT',
    isPartOf: { '@id': `${BIZ.site}/#sito` }, about: { '@id': `${BIZ.site}/#agenzia` }
  }];
  if (p.service) out.push({ '@type': 'Service', name: p.service, description: p.description, provider: { '@id': `${BIZ.site}/#agenzia` }, areaServed: AREA, url: `${BIZ.site}${path}` });
  out.push({ '@type': 'FAQPage', mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  return out;
}
