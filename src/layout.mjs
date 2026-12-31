// The shell every page shares: head (SEO, share tags, JSON-LD), nav, closing band and footer.
import { contraBtn, esc, arrow, chev, ld } from './lib.mjs';
import { site, person, org, services } from './content/site.mjs';

const FONTS = 'https://fonts.googleapis.com/css2?family=Gabarito:wght@400..700&family=Figtree:wght@400..600&family=DM+Mono:wght@400;500&display=swap';

const PALETTE = `:root {
  --p-bg: #ffffff; --p-surface: #f2f2f2; --p-ink: #0a0a0a; --p-muted: #6b6b6b;
  --p-accent: #d92b21; --p-accent-ink: #ffffff; --p-action: #d92b21; --p-action-ink: #ffffff;
  --p-inv-bg: #000000; --p-inv-surface: #121212; --p-inv-ink: #ffffff; --p-inv-muted: #9e9e9e;
  --p-inv-accent: #d92b21; --p-inv-accent-ink: #ffffff; --p-inv-action: #d92b21; --p-inv-action-ink: #ffffff;
  --font-display: "Gabarito", system-ui, sans-serif;
  --font-text: "Figtree", system-ui, sans-serif;
  --font-mono: "DM Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  --display-weight: 400;
  --display-tracking: -0.03em;
  --display-tracking-xl: -0.04em;
  --ly-scale: 0.98;
}`;

/** Graph nodes every page carries: the person, the company and the website, cross-referenced by @id. */
export function baseGraph() {
  return [
    {
      '@type': 'Person',
      '@id': `${site.url}/#person`,
      name: person.name,
      jobTitle: person.jobTitle,
      description: person.description,
      url: `${site.url}/`,
      image: person.image ? `${site.url}${person.image}` : undefined,
      email: `mailto:${person.email}`,
      worksFor: { '@type': 'Organization', '@id': `${site.url}/#org`, name: org.legalName },
      founder: undefined,
      knowsAbout: person.knowsAbout,
      sameAs: person.sameAs,
      alumniOf: person.alumniOf ? { '@type': 'CollegeOrUniversity', name: person.alumniOf } : undefined,
    },
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': `${site.url}/#org`,
      name: org.name,
      legalName: org.legalName,
      url: org.url,
      logo: `${site.url}/img/impleko-logo.png`,
      description: org.description,
      foundingDate: org.foundingDate,
      founder: { '@id': `${site.url}/#person` },
      areaServed: org.areaServed,
      address: org.address ? { '@type': 'PostalAddress', ...org.address } : undefined,
      email: `mailto:${person.email}`,
      sameAs: org.sameAs,
      knowsAbout: person.knowsAbout.slice(0, 12),
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'AI implementation services',
        itemListElement: services.map(s => ({ '@type': 'Offer', itemOffered: { '@id': `${site.url}/services/${s.slug}/#service` } })),
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${site.url}/#website`,
      url: `${site.url}/`,
      name: site.name,
      publisher: { '@id': `${site.url}/#person` },
      inLanguage: 'en-US',
    },
  ];
}

export function breadcrumbs(trail) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, item: `${site.url}${t.path}` })),
  };
}

const navItems = () => [
  { href: '/services/', label: 'Services', menu: true },
  { href: '/platforms/', label: 'Platforms' },
  { href: '/work/', label: 'Work' },
  { href: '/insights/', label: 'Insights' },
  { href: '/about/', label: 'About' },
];

function nav(current) {
  const items = navItems().map(it => {
    const cur = current && current.startsWith(it.href) ? ' aria-current="page"' : '';
    if (!it.menu) return `<div class="nav__item"><a class="nav__link" href="${it.href}"${cur}>${it.label}</a></div>`;
    const left = services.slice(0, 4), right = services.slice(4);
    const col = list => list.map(s => `<a href="/services/${s.slug}/">${esc(s.navName)}<span>${esc(s.navLine)}</span></a>`).join('');
    return `<div class="nav__item">
        <a class="nav__link" href="${it.href}"${cur}>${it.label} ${chev}</a>
        <div class="nav__menu"><div class="wrap grid">
          <div class="menu-col span-4"><p class="t-label">Plan and build</p>${col(left)}</div>
          <div class="menu-col span-4"><p class="t-label">Agents and automations</p>${col(right)}<a href="/white-label-ai-agents/">White label AI agents<span>Resell our agents under your brand</span></a></div>
          <a class="menu-card span-3 start-10" href="/ai-readiness-assessment/">
            <div class="panel menu-card__score" aria-hidden="true"><span class="mono">AI readiness</span><b>7<small>/10</small></b></div>
            <span class="t-card">AI readiness scorecard</span>
            <span class="t-small muted">Ten questions, a score and the first three things to automate.</span>
          </a>
        </div></div>
      </div>`;
  }).join('\n      ');
  return `<header class="nav nav--centre">
  <div class="wrap nav__bar">
    <a class="skip-link" href="#top">Skip to content</a>
    <a class="nav__logo nav__logo--lockup" href="/" aria-label="${esc(person.name)} of Impleko, home"><img class="nav__impleko nav__impleko--dark" src="/img/impleko-logo-dark.svg" alt="" width="66" height="21"><img class="nav__impleko nav__impleko--light" src="/img/impleko-logo.svg" alt="" width="66" height="21"><span>${esc(person.name)}</span></a>
    <nav class="nav__links" aria-label="Main">
      <span class="nav__pill" aria-hidden="true"></span>
      ${items}
    </nav>
    <div class="nav__actions">
      <a class="btn btn--primary nav__cta" href="${site.bookUrl}"${site.bookExternal ? ' target="_blank" rel="noopener"' : ''}><span>${site.primaryAction}</span><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
    </div>
    <button class="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
    </button>
  </div>
</header>`;
}

function footer({ close = true } = {}) {
  const col = (title, links) => `<div class="span-2 footer__col"><h3>${title}</h3><ul>${links.map(([h, l]) => `<li><a href="${h}">${esc(l)}</a></li>`).join('')}</ul></div>`;
  const year = new Date().getFullYear();
  const closeBlock = close ? `<div class="closing__cta close--word">
      <div class="section-head--split">
        <div><h2 id="close-h">${esc(site.closeHeading)}</h2><p class="t-lead">${esc(site.closeLine)}</p></div>
        <a class="btn btn--primary" href="${site.bookUrl}"${site.bookExternal ? ' target="_blank" rel="noopener"' : ''}>${site.primaryAction}${arrow}</a>
      </div>
      <p class="close__word" aria-hidden="true">Impleko</p>
    </div>` : '';
  return `<footer class="footer closing ground-inverse" id="contact"${close ? ' aria-labelledby="close-h"' : ''}>
  <div class="wrap">
    ${closeBlock}
    <div class="closing__links">
      <div class="grid">
        <div class="span-4 stack-4">
          <a class="nav__logo" href="/">${esc(person.name)}</a>
          <p class="footer__lede">${esc(site.footerLede)}</p>
          <p class="t-small"><a class="link" href="mailto:${person.email}">Email ${esc(person.name.split(' ')[0])}</a></p>
          ${contraBtn()}
        </div>
        ${col('Services', services.slice(0, 4).map(s => [`/services/${s.slug}/`, s.navName]))}
        ${col('Agents', [...services.slice(4).map(s => [`/services/${s.slug}/`, s.navName]), ['/white-label-ai-agents/', 'White label AI agents']])}
        ${col('Company', [['/work/', 'Client work'], ['/platforms/', 'Platforms we build on'], ['/about/', 'About Sarmed'], ['/forward-deployed-ai-engineer/', 'Forward deployed AI engineer'], ['/insights/', 'Insights'], ['/ai-readiness-assessment/', 'AI readiness scorecard']])}
        ${col('Elsewhere', site.elsewhere)}
      </div>
      <div class="footer__legal">
        <span>&copy; ${year} ${esc(org.legalName)} &nbsp; <a href="/privacy/">Privacy</a></span>
        <a class="credits" href="/credits/">Photographs via Freepik</a>
      </div>
    </div>
  </div>
</footer>`;
}

/**
 * Render a full page.
 * @param {object} p
 * @param {string} p.path      URL path, e.g. "/services/"
 * @param {string} p.title     <title>
 * @param {string} p.description meta description
 * @param {string} p.body      the <main> inner HTML
 * @param {object[]} [p.graph] extra JSON-LD nodes
 * @param {string[]} [p.moments] dealt moment ids used on this page
 * @param {boolean} [p.diagrams] page has data-diagram cards
 * @param {string} [p.ogType]
 * @param {string} [p.image] share image path
 * @param {boolean} [p.close] show the closing band
 */
export function page(p) {
  const url = `${site.url}${p.path}`;
  const image = `${site.url}${p.image || '/img/share.jpg'}`;
  const moments = p.moments || [];
  const graph = { '@context': 'https://schema.org', '@graph': [...baseGraph(), ...(p.graph || [])] };
  return `<!doctype html>
<html lang="en" data-type="software" data-radius="soft" data-buttons="solid" data-motion>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<meta name="author" content="${esc(person.name)}">
<meta property="og:type" content="${p.ogType || 'website'}">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(p.ogTitle || p.title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:image" content="${image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(p.ogTitle || p.title)}">
<meta name="twitter:description" content="${esc(p.description)}">
<meta name="twitter:image" content="${image}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="icon" href="/favicon-48.png" sizes="48x48" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<script>document.documentElement.classList.add(matchMedia("(prefers-reduced-motion: reduce)").matches?"sx-still":"sx")</script>
<link rel="alternate" type="text/plain" title="LLM summary" href="/llms.txt">
<link rel="alternate" type="application/rss+xml" title="Insights" href="/insights/rss.xml">
<meta name="theme-color" content="#ffffff">
<meta name="site-kind" content="software">
<meta name="page-type" content="software">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="${FONTS}" rel="stylesheet">
<link rel="stylesheet" href="/assets/system.css">
<link rel="stylesheet" href="/assets/motion/motion.css">
<link rel="stylesheet" href="/assets/backgrounds/backgrounds.css">
<link rel="stylesheet" href="/assets/layout/layout.css">
<link rel="stylesheet" href="/assets/icons/icon.css">
<style>
${PALETTE}
</style>
${p.diagrams ? '<link rel="stylesheet" href="/assets/diagrams/diagram.css">' : ''}
<link rel="stylesheet" href="/site.css">
<script>document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)</script>
<script src="/assets/backgrounds/backgrounds.js"></script>
${moments.length ? `<script>document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)</script>
<link rel="modulepreload" href="/assets/moments/moments.js">
<link rel="modulepreload" href="/assets/moments/lib.js">
${moments.map(m => `<link rel="modulepreload" href="/assets/moments/${m}/moment.js">`).join('\n')}` : ''}
${ld(graph)}
</head>
<body>
<!-- type: software (AI implementation consultancy that also ships its own agent product)
     deal: hero product (the live agent console as the product), nav nav-centre, close close-word, footer footer-columns,
     rhythm space, buttons solid, mark initial, palette white-signal-red, type gabarito
     moments: ${moments.join(', ') || 'none'} -->
${nav(p.path)}
<main id="top">
${p.body}
</main>
${footer({ close: p.close !== false })}
<nav class="actionbar" aria-label="Quick actions">
  <a class="btn btn--primary" href="${site.bookUrl}"${site.bookExternal ? ' target="_blank" rel="noopener"' : ''}>${site.primaryAction}</a>
</nav>
<script type="module" src="/assets/system.js"></script>
<script type="module" src="/assets/motion/motion.js"></script>
${p.diagrams ? '<script type="module" src="/assets/diagrams/mount.js"></script>' : ''}
<script type="module" src="/site.js"></script>
</body>
</html>
`;
}
