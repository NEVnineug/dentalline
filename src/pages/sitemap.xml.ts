import type { APIRoute } from 'astro';
import { services } from '../data/services';
import { cases } from '../data/portfolio';
import { doctors } from '../data/doctors';

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const paths = [
    '/',
    ...services.map((s) => `/${s.slug}/`),
    '/price/',
    '/portf/',
    ...cases.map((c) => `/portfolio/${c.slug}/`),
    '/likari/',
    ...doctors.map((d) => `/likar/${d.slug}/`),
    '/kontakty/',
    '/polityka-konfedenczijnosti/',
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
    .map((p) => `  <url><loc>${new URL(base + p, site).href}</loc></url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
