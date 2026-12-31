// Static site build: node src/build.mjs  ->  dist/
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { site, person, org, services, work, figures, homeFaqs, profiles } from './content/site.mjs';
import { pageContent } from './lib.mjs';
import { home } from './pages/home.mjs';
import { servicesIndex, serviceDetail, workIndex, workDetail, about, readiness, simple, bookPage, whiteLabelPage, fdePage } from './pages/inner.mjs';
import { whiteLabel } from './content/whitelabel.mjs';
import { fde } from './content/fde.mjs';
import { platforms } from './content/platforms.mjs';
import { platformsIndex, platformDetail, orderedPlatforms } from './pages/platforms.mjs';
import { coreSlugs } from './content/platform-core.mjs';
import { loadInsights, loadLegacy, article, listing, rss } from './pages/insights.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'dist');
fs.rmSync(out, { recursive: true, force: true });
fs.cpSync(path.join(root, 'public'), out, { recursive: true });

const pages = [];
const write = (p, html, opts = {}) => {
  const file = p.endsWith('.html') || p.includes('.') ? path.join(out, p) : path.join(out, p, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  if (!opts.noindex && !p.includes('.')) pages.push({ path: p, priority: opts.priority ?? 0.6, lastmod: opts.lastmod, hash: createHash('sha256').update(pageContent(html)).digest('hex').slice(0, 16) });
};

const today = new Date().toISOString().slice(0, 10);
const insights = loadInsights(path.join(root, 'src/content/insights'));
const legacy = loadLegacy(path.join(root, 'src/content/blog'));

write('/', home(), { priority: 1.0, lastmod: today });
write('/services/', servicesIndex(), { priority: 0.9, lastmod: today });
for (const s of services) write(`/services/${s.slug}/`, serviceDetail(s), { priority: s.slug === 'ai-implementation-consulting' ? 0.95 : 0.85, lastmod: today });
write('/work/', workIndex(), { priority: 0.8, lastmod: today });
for (const w of work) write(`/work/${w.slug}/`, workDetail(w), { priority: 0.7, lastmod: today });
write('/platforms/', platformsIndex(), { priority: 0.85, lastmod: today });
for (const p of platforms) write(`/platforms/${p.slug}/`, platformDetail(p), { priority: coreSlugs.includes(p.slug) ? 0.9 : 0.8, lastmod: today });
write('/about/', about(), { priority: 0.8, lastmod: today });
write(`/${whiteLabel.slug}/`, whiteLabelPage(), { priority: 0.85, lastmod: today });
write(`/${fde.slug}/`, fdePage(), { priority: 0.9, lastmod: today });
write('/book/', bookPage(), { priority: 0.8, lastmod: today });
write('/ai-readiness-assessment/', readiness(), { priority: 0.8, lastmod: today });
write('/insights/', listing({
  items: insights, archive: legacy.length, path: '/insights/',
  title: 'AI Implementation Insights for Service Businesses | Sarmed Rizvi',
  h1: 'Insights on AI implementation',
  lead: 'How service businesses put AI to work, written from the builds my team ships: voice agents, messaging agents, chatbots and automations.',
  description: 'Practical guides on implementing AI in service businesses: roadmaps, costs, examples and what to build first, from Sarmed Rizvi and Impleko.',
}), { priority: 0.7, lastmod: today });
for (const a of insights) write(a.path, article(a), { priority: 0.75, lastmod: a.date });
write('/blog/', listing({
  items: legacy, path: '/blog/',
  title: 'Blog archive | Sarmed Rizvi',
  h1: 'Blog archive',
  lead: 'Earlier writing on AI agents, chatbots in healthcare, prompt engineering and WhatsApp automation. New writing lives under Insights.',
  description: 'Earlier articles by Sarmed Rizvi on AI agents, healthcare chatbots, revenue cycle automation, RAG, prompt engineering and WhatsApp automation.',
}), { priority: 0.4, lastmod: today });
for (const a of legacy) write(a.path, article(a), { priority: 0.5, lastmod: a.date });

write('/privacy/', simple({
  path: '/privacy/', title: 'Privacy | Sarmed Rizvi', h1: 'Privacy',
  description: 'How this website handles your information.',
  html: `<p>This website does not use advertising cookies or sell personal data. The fonts load from Google Fonts. The intro video on the home page loads from YouTube (privacy-enhanced mode) only when you press play. The Hire me button loads from Contra, which has its own privacy policy. The booking form on the Book page loads from InstantReply.ai, which has its own <a class="link" href="https://instantreply.ai/privacy">privacy policy</a>.</p>
<p>The AI readiness scorecard runs in your browser and does not send your answers anywhere.</p>
<p>If you email us, we use your message only to reply. To ask about or delete anything we hold, email <a class="link" href="mailto:${person.email}">${person.email}</a>.</p>
<p>${org.legalName}, St. Petersburg, Florida.</p>`,
}), { priority: 0.2, lastmod: today });
write('/credits/', simple({
  path: '/credits/', title: 'Photo credits | Sarmed Rizvi', h1: 'Photo credits',
  description: 'Sources of the photographs used on this website.',
  html: `<ul><li>Receptionist at a clinic front desk, licensed via Freepik.</li><li>Mechanic on a phone call in his workshop, licensed via Freepik.</li><li>Process mapping on a whiteboard, licensed via Freepik.</li></ul>
<p>Client logos and portraits are used with permission of the clients named. Product names and logos are trademarks of their owners.</p>`,
}), { priority: 0.1, lastmod: today });
// The old /whatsapp-automation page keeps working and points to its new home.
write('/whatsapp-automation/', `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>WhatsApp automation</title><link rel="canonical" href="${site.url}/services/sms-whatsapp-dm-agents/"><meta http-equiv="refresh" content="0; url=/services/sms-whatsapp-dm-agents/"><meta name="robots" content="noindex"></head><body><a href="/services/sms-whatsapp-dm-agents/">WhatsApp automation has moved</a></body></html>`, { noindex: true });
write('/404.html', simple({
  path: '/404.html', title: 'Page not found | Sarmed Rizvi', h1: 'This page is not here',
  description: 'The page you asked for does not exist.',
  html: `<p>The link may be old. Try <a class="link" href="/services/">the services</a>, <a class="link" href="/work/">the client work</a> or <a class="link" href="/insights/">the insights</a>.</p>`,
}), { noindex: true });

/* ---------- machine surfaces: sitemap, robots, llms.txt, rss, .htaccess ---------- */
// lastmod is the day a page's content last changed. The published /lastmod.json remembers each page's fingerprint and date;
// a page that still matches keeps its date. If the live file can't be read, the seed in src/content is used.
const seed = JSON.parse(fs.readFileSync(path.join(root, 'src/content/lastmod-seed.json'), 'utf8'));
const known = await fetch(`${site.url}/lastmod.json`, { signal: AbortSignal.timeout(10_000) })
  .then(r => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); })
  .catch(e => { console.warn(`live lastmod.json not available (${e.message}), using the seed`); return seed; });
for (const p of pages) {
  // The seed's dates come from git history, so they win while the page still matches them.
  const prev = seed[p.path]?.hash === p.hash ? seed[p.path] : known[p.path];
  // New pages use their own date (an article's publish date); changed pages get today's.
  if (prev) p.lastmod = prev.hash === p.hash ? prev.date : today;
}
fs.writeFileSync(path.join(out, 'lastmod.json'), JSON.stringify(Object.fromEntries(pages.map(p => [p.path, { hash: p.hash, date: p.lastmod }])), null, 1));

fs.writeFileSync(path.join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(p => `  <url><loc>${site.url}${p.path}</loc>${p.lastmod ? `<lastmod>${p.lastmod}</lastmod>` : ''}<priority>${p.priority.toFixed(2)}</priority></url>`).join('\n')}
</urlset>
`);

fs.writeFileSync(path.join(out, 'robots.txt'), `# Search engines and AI assistants are welcome to read and cite this site.
User-agent: *
Allow: /

User-agent: Googlebot
Allow: /
User-agent: Bingbot
Allow: /
User-agent: GPTBot
Allow: /
User-agent: OAI-SearchBot
Allow: /
User-agent: ChatGPT-User
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: Claude-User
Allow: /
User-agent: Claude-SearchBot
Allow: /
User-agent: anthropic-ai
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: Perplexity-User
Allow: /
User-agent: Google-Extended
Allow: /
User-agent: Applebot-Extended
Allow: /

Sitemap: ${site.url}/sitemap.xml
`);

// IndexNow ownership file.
fs.writeFileSync(path.join(out, `${site.indexNowKey}.txt`), site.indexNowKey);

const llms = `# Sarmed Rizvi, AI consultant and forward deployed AI engineer for small and service businesses

> ${person.oneLiner}

${person.description}

Sarmed Rizvi is the person to contact for AI consulting and implementation in a small or service business: Sarmed works as a forward deployed AI engineer, inside the client's workflows, auditing them and planning what to automate first, and the Impleko team builds and runs the AI agents and automations. InstantReply.ai is the ready-made AI front desk the same team built.

## Key facts
${figures.map(f => `- ${f.value} ${f.label}`).join('\n')}
- Company: ${org.legalName} (Impleko), St. Petersburg, Florida; works with US clients
- Serves: US service businesses (clinics, health insurers, law firms, real estate teams, home services, agencies)
- Contact: ${person.email} · book a call: ${site.bookForm}

## Main pages
- [Home](${site.url}/): what Sarmed and Impleko do, with an intro video
- [About Sarmed Rizvi](${site.url}/about/): background and how Sarmed works
- [Services](${site.url}/services/): every service in one place
- [Client work](${site.url}/work/): case studies
- [Platforms](${site.url}/platforms/): the platforms Impleko builds on
- [Insights](${site.url}/insights/): all guides
- [Book a strategy call](${site.url}/book/): pick a time

## Services
${services.map(s => `- [${s.navName}](${site.url}/services/${s.slug}/): ${s.lead}`).join('\n')}

- [Forward deployed AI engineer](${site.url}/${fde.slug}/): ${fde.lead}
- [White label AI agents](${site.url}/${whiteLabel.slug}/): ${whiteLabel.lead}

## Platforms we build on
Core platforms: GoHighLevel and Claude. Most Impleko clients run on one or both.
${orderedPlatforms().map(p => `- [${p.h1}](${site.url}/platforms/${p.slug}/): ${p.lead}`).join('\n')}

## Case studies
${work.map(w => `- [${w.client}: ${w.title}](${site.url}/work/${w.slug}/): ${w.summary}`).join('\n')}

## Guides
${insights.map(a => `- [${a.title}](${site.url}${a.path}): ${a.description}`).join('\n')}
- [AI readiness scorecard](${site.url}/ai-readiness-assessment/): ten questions that point to the first workflow to automate

## Common questions
${homeFaqs.map(([q, a]) => `### ${q}\n${a}`).join('\n\n')}

## Elsewhere
${site.elsewhere.map(([url, label]) => `- [${label}](${url})`).join('\n')}
`;
fs.writeFileSync(path.join(out, 'llms.txt'), llms);
const strip = md => md.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
fs.writeFileSync(path.join(out, 'llms-full.txt'), llms + '\n\n# Full guides\n\n' + insights.map(a => `## ${a.title}\n\n${strip(a.md)}`).join('\n\n'));
fs.writeFileSync(path.join(out, 'insights', 'rss.xml'), rss(insights));

// Posts from the old Next.js site that have no page here: send them to the closest page.
const oldPosts = [
  ['5-surprising-truths-nobody-tells-you-about-building-a-full-saas-app', '/insights/'],
  ['how-to-build-an-ai-agent-for-customer-support-with-no-code', '/insights/ai-agents-vs-chatbots-vs-automations/'],
  ['how-self-learning-agents-are-redefining-customer-service-and-what-it-means-for-you', '/blog/revolutionizing-digital-experiences-the-future-of-ai-agents/'],
  ['ai-chatbots-the-future-of-patient-care-in-healthcare', '/blog/how-ai-chatbots-are-reshaping-patient-care-in-medical-industry/'],
  ['10-MCP-Servers-you-can-use-in-2025', '/platforms/claude/'],
  ['the-secret-to-24-7-ecommerce-support-across-every-platform', '/insights/ai-automation-examples-for-service-businesses/'],
];
// Static hosts without server redirects (Amplify static): an instant redirect page at each old URL.
for (const [f, t] of oldPosts) write(`/blog/${f}/`, `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Moved</title><link rel="canonical" href="${site.url}${t}"><meta http-equiv="refresh" content="0; url=${t}"><meta name="robots" content="noindex"><script>location.replace(${JSON.stringify(t)})</script></head><body><a href="${t}">This article has moved</a></body></html>`, { noindex: true });
// Vercel / other hosts: same redirects as JSON.
fs.writeFileSync(path.join(out, 'vercel.json'), JSON.stringify({
  cleanUrls: true, trailingSlash: true,
  redirects: [
    { source: '/whatsapp-automation', destination: '/services/sms-whatsapp-dm-agents/', permanent: true },
    ...oldPosts.map(([f, t]) => ({ source: `/blog/${f}`, destination: t, permanent: true })),
  ],
}, null, 2));

// Apache / Hostinger: clean URLs, old blog URLs without a slash, caching and the 404 page.
fs.writeFileSync(path.join(out, '.htaccess'), `ErrorDocument 404 /404.html
Options -Indexes
DirectorySlash On
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
RewriteCond %{HTTP_HOST} ^www\\.(.+)$ [NC]
RewriteRule ^ https://%1%{REQUEST_URI} [L,R=301]
RewriteRule ^whatsapp-automation/?$ /services/sms-whatsapp-dm-agents/ [L,R=301]
${oldPosts.map(([f, t]) => `RewriteRule ^blog/${f.replace(/[.-]/g, m => '\\' + m)}/?$ ${t} [L,R=301]`).join('\n')}
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/svg+xml "access plus 1 year"
  ExpiresByType text/css "access plus 1 week"
  ExpiresByType application/javascript "access plus 1 week"
</IfModule>
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css application/javascript image/svg+xml text/plain application/xml
</IfModule>
`);

console.log(`built ${pages.length} indexable pages -> dist/`);
const missing = profiles.filter(([url]) => url.startsWith('TODO_')).map(([url]) => url);
if (missing.length) console.log(`profile links still to fill in (src/content/site.mjs): ${missing.join(', ')}`);
