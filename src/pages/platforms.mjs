// /platforms/ and /platforms/<slug>/ - the tools Impleko builds on, one page per main platform.
import { core, coreSlugs } from '../content/platform-core.mjs';
import { learn, more, overview as ovFaqs } from '../content/platform-faqs.mjs';
import { esc, arrow } from '../lib.mjs';
import { page, breadcrumbs } from '../layout.mjs';
import { site, services, work } from '../content/site.mjs';
import { platforms, stack } from '../content/platforms.mjs';
import { caseCard } from '../ui.mjs';
import { logo, logoTile, logoKeys, logoCluster } from '../logos.mjs';
import { platformVisual, pfKey } from './platform-visuals.mjs';

const book = `href="${site.bookUrl}"`;
const workBy = s => work.find(x => x.slug === s);
const svcBy = s => services.find(x => x.slug === s);
const pfBy = s => platforms.find(x => x.slug === s);
const crumbs = trail => `<nav class="crumbs t-small" aria-label="Breadcrumb">${trail.map((t, i) => i < trail.length - 1 ? `<a href="${t.path}">${esc(t.name)}</a><span aria-hidden="true">/</span>` : `<span aria-current="page">${esc(t.name)}</span>`).join('')}</nav>`;
const faqGroup = (title, list) => list.length ? `<div class="faq-group"><h3 class="faq-group__h">${esc(title)}</h3><div class="faq faq--cols">${list.map(([q, a]) => `<div class="faq__item"><h4>${esc(q)}</h4><p>${esc(a)}</p></div>`).join('')}</div></div>` : '';
const faqLd = faqs => ({ '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });

export const orderedPlatforms = () => [...coreSlugs.map(sl => platforms.find(p => p.slug === sl)), ...platforms.filter(p => !coreSlugs.includes(p.slug))];

export function coreCards(level = 'h3') {
  return `<div class="grid pf-core">${coreSlugs.map(sl => { const p = platforms.find(x => x.slug === sl); const c = core[sl]; return `
    <article class="pf-core__card span-6">
      <div class="pf-core__v" aria-hidden="true">${platformVisual(p)}</div>
      <div class="pf-core__body stack-3">
        <p class="pf-core__k">${logoTile(pfKey(sl), 'lg-tile--sm')}<span>${esc(c.tag)}</span></p>
        <${level} class="pf-core__h"><a href="/platforms/${sl}/">${esc(p.h1)}</a></${level}>
        <p>${esc(c.pitch)}</p>
        <ul class="pf-core__pts">${c.points.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
        <a class="link pf-core__go" href="/platforms/${sl}/">Explore ${esc(p.name)} builds${arrow}</a>
      </div>
    </article>`; }).join('')}
  </div>`;
}

export function platformsIndex() {
  const trail = [{ name: 'Home', path: '/' }, { name: 'Platforms', path: '/platforms/' }];
  const faqs = [
    ['Which AI platforms does Impleko build on?', `Our main platforms are ${platforms.map(p => p.name).join(', ')}. Around them we use LiveKit, ElevenLabs, Deepgram, Supabase, HubSpot, Pinecone and other tools, chosen per build.`],
    ['Do you pick the platform or do we?', 'If you already run on a CRM or tool, we build around it. If not, we recommend the stack that fits the job, your volume and your budget, and explain why.'],
    ['Are you a certified partner of these platforms?', 'We are an independent agency. Our team trained on Anthropic\'s Claude courses and builds on these platforms daily, but we do not claim partner status we do not hold.'],
    ...ovFaqs,
  ];
  const body = `
<section class="hero hero--inner" data-enter aria-labelledby="hero-h">
  <div class="wrap stack-5">
    ${crumbs(trail)}
    <h1 id="hero-h">The platforms we build on</h1>
    <p class="t-lead measure">Impleko builds AI agents and automations on GoHighLevel and Claude first, plus ${platforms.filter(p => !coreSlugs.includes(p.slug)).slice(0, 5).map(p => p.name).join(', ')} and more. Each page below covers what we build on that platform, what it connects to, and the client work it runs today.</p>
  </div>
</section>
<section class="section" id="main" aria-labelledby="main-h">
  <div class="wrap">
    <div class="section-head"><h2 id="main-h">Our core platforms: GoHighLevel and Claude</h2><p>Most of our clients run on one or both. These are the platforms we know deepest.</p></div>
    ${coreCards()}
  </div>
</section>
<section class="section" id="more" aria-labelledby="more-h">
  <div class="wrap">
    <div class="section-head"><h2 id="more-h">Other platforms we build on</h2><p>Each has its own page with the builds, the integrations and the questions clients ask.</p></div>
    <div class="grid pf-grid pf-grid--4">
      ${platforms.filter(p => !coreSlugs.includes(p.slug)).map(p => `<article class="card pf-tile span-4"><a class="card__link" href="/platforms/${p.slug}/">${logoTile(pfKey(p.slug))}<h3>${esc(p.name)}</h3></a><p class="t-small muted">${esc(p.category)}</p><p>${esc(p.h1)}.</p><p class="svc-card__go">See ${esc(p.name)} work${arrow}</p></article>`).join('\n      ')}
    </div>
  </div>
</section>
<section class="section" id="stack" aria-labelledby="stack-h">
  <div class="wrap">
    <div class="section-head"><h2 id="stack-h">The full stack</h2><p>Every tool we use in client builds and our own products, grouped by the job it does.</p></div>
    <div class="pf-stack">
      ${stack.map(g => `<div class="pf-group"><div class="pf-group__head"><h3>${esc(g.group)}</h3><p class="t-small muted">${esc(g.line)}</p></div><ul class="pf-list">${g.tools.map(([n, d, slug]) => `<li><span class="pf-list__lg">${logoKeys(n).slice(0, 3).map(k => `<span class="lg-tile lg-tile--sm">${logo(k)}</span>`).join('')}</span><div>${slug ? `<a href="/platforms/${slug}/"><b>${esc(n)}</b>${arrow}</a>` : `<b>${esc(n)}</b>`}<span>${esc(d)}</span></div></li>`).join('')}</ul></div>`).join('\n      ')}
    </div>
  </div>
</section>
<section class="section" id="faq" aria-labelledby="faq-h">
  <div class="wrap">
    <div class="section-head"><h2 id="faq-h">Questions about our platforms</h2></div>
    <div class="faq faq--cols">${faqs.map(([q, a]) => `<div class="faq__item"><h3>${esc(q)}</h3><p>${esc(a)}</p></div>`).join('')}</div>
  </div>
</section>`;
  return page({
    path: '/platforms/',
    title: 'AI Platforms We Build On: GoHighLevel, Claude, n8n, Retell, Vapi | Impleko',
    description: 'The platforms Impleko builds AI agents and automations on, led by GoHighLevel and Claude, n8n, Retell AI, Vapi, OpenAI, Salesforce, Airtable, Zapier and Twilio, with the client work each runs.',
    body,
    graph: [
      breadcrumbs(trail),
      { '@type': 'CollectionPage', '@id': `${site.url}/platforms/#page`, name: 'The platforms we build on', url: `${site.url}/platforms/`, about: { '@id': `${site.url}/#org` },
        mainEntity: { '@type': 'ItemList', itemListElement: orderedPlatforms().map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.h1, url: `${site.url}/platforms/${p.slug}/` })) } },
      faqLd(faqs),
    ],
  });
}

export function platformDetail(p) {
  const ours = ([q]) => /\b(you|your|we|our|us)\b/i.test(q);
  const faqAbout = [...p.faqs.filter(f => !ours(f)), ...(learn[p.slug] || [])];
  const c = core[p.slug];
  const faqWork = [...p.faqs.filter(ours), ...(c ? c.faqs : []), ...(more[p.slug] || [])];
  const faqAll = [...faqAbout, ...faqWork];
  const trail = [{ name: 'Home', path: '/' }, { name: 'Platforms', path: '/platforms/' }, { name: p.name, path: `/platforms/${p.slug}/` }];
  const cases = p.work.map(workBy).filter(Boolean);
  const url = `${site.url}/platforms/${p.slug}/`;
  const body = `
<section class="hero hero--inner hero--svc" data-enter aria-labelledby="hero-h">
  <div class="wrap grid grid--middle">
    <div class="span-6 stack-5">
      ${crumbs(trail)}
      <p class="t-label pf-kicker">${logoTile(pfKey(p.slug), 'lg-tile--sm')}${esc(p.name)} · ${esc(p.category)}</p>
      <h1 id="hero-h">${esc(p.h1)}</h1>
      <p class="t-lead">${esc(p.lead)}</p>
      ${c ? `<p class="pf-corebadge"><span>${esc(c.tag)}</span>Most of our clients run on ${esc(p.name)}.</p>` : ''}
      <div class="btn-row"><a class="btn btn--primary" ${book}>Book ${/^[AEIOU]/.test(p.name) ? 'an' : 'a'} ${esc(p.name)} call${arrow}</a><a class="btn btn--secondary" href="#builds">What we build</a></div>
    </div>
    <div class="span-6 start-7 pf-hero-v">${platformVisual(p)}</div>
  </div>
</section>
<section class="section" id="builds" aria-labelledby="builds-h">
  <div class="wrap">
    <div class="section-head"><h2 id="builds-h">What we build on ${esc(p.name)}</h2></div>
    <div class="grid">
      ${p.builds.map(([h, d]) => `<div class="span-4 what-item"><h3>${esc(h)}</h3><p>${esc(d)}</p></div>`).join('\n      ')}
    </div>
  </div>
</section>
${c ? `<section class="section" id="who" aria-labelledby="who-h">
  <div class="wrap">
    <div class="section-head"><h2 id="who-h">Who we build ${esc(p.name)} systems for</h2></div>
    <div class="grid">
      ${c.audience.map(([h, d], i) => `<div class="span-4 what-item pf-aud"><span class="pf-aud__n mono">0${i + 1}</span><h3>${esc(h)}</h3><p>${esc(d)}</p></div>`).join('\n      ')}
    </div>
  </div>
</section>` : ''}
<section class="section" id="fit" aria-labelledby="fit-h">
  <div class="wrap grid grid--top">
    <div class="span-5"><h2 id="fit-h">How ${esc(p.name)} fits with the rest</h2><p class="t-lead muted">No platform runs alone. These are the tools we most often connect it to.</p></div>
    <ol class="how-rows span-6 start-7">
      ${p.pairs.map(([n, d]) => `<li><h3 class="pf-pair">${logoCluster(n)}${esc(n)}</h3><p>${esc(d)}</p></li>`).join('\n      ')}
    </ol>
  </div>
</section>
${c ? `<section class="section ground-inverse" id="fixes" aria-labelledby="fixes-h">
  <div class="wrap">
    <div class="section-head"><h2 id="fixes-h">${esc(c.fixesTitle)}</h2></div>
    <div class="grid pf-fixes">
      ${c.fixes.map(([h, d]) => `<div class="span-4 pf-fix"><h3>${esc(h)}</h3><p>${esc(d)}</p></div>`).join('\n      ')}
    </div>
  </div>
</section>` : ''}
<section class="section" id="when" aria-labelledby="when-h">
  <div class="wrap">
    <div class="section-head"><h2 id="when-h">When we use ${esc(p.name)}, and when we don't</h2></div>
    <div class="grid pf-when">
      <div class="span-6 pf-when__col"><h3>We pick it for</h3><p>${esc(p.use)}</p></div>
      <div class="span-6 pf-when__col pf-when__col--no"><h3>We pick something else for</h3><p>${esc(p.skip)}</p></div>
    </div>
  </div>
</section>
${c ? `<section class="section" id="steps" aria-labelledby="steps-h">
  <div class="wrap grid grid--top">
    <div class="span-5 stack-4"><h2 id="steps-h">How a ${esc(p.name)} build runs</h2><p class="t-lead muted">Four steps, the same on every project, with a working result to review at each one.</p><a class="btn btn--primary" ${book}>Start with a call${arrow}</a></div>
    <ol class="how-rows span-6 start-7">
      ${c.steps.map(([h, d]) => `<li><h3>${esc(h)}</h3><p>${esc(d)}</p></li>`).join('\n      ')}
    </ol>
  </div>
</section>` : ''}
${cases.length ? `<section class="section" id="work" aria-labelledby="work-h">
  <div class="wrap">
    <div class="section-head section-head--split"><h2 id="work-h">Client work on ${esc(p.name)}</h2><a class="link" href="/work/">All case studies</a></div>
    <div class="grid">
      ${cases.map(w => caseCard(w, { span: cases.length === 1 ? 6 : cases.length === 2 ? 6 : 4 })).join('\n      ')}
    </div>
  </div>
</section>` : `<section class="section" id="work" aria-labelledby="work-h">
  <div class="wrap grid grid--top">
    <div class="span-5"><h2 id="work-h">Where it runs today</h2></div>
    <div class="span-6 start-7 stack-4"><p class="t-lead">${esc(p.proof)}</p><p><a class="link" href="/work/">See the client case studies</a></p></div>
  </div>
</section>`}
<section class="section" id="faq" aria-labelledby="faq-h">
  <div class="wrap">
    <div class="section-head"><h2 id="faq-h">Questions about ${esc(p.name)}</h2><p>${faqAll.length} answers, from how ${esc(p.name)} works to how we build on it.</p></div>
    ${faqGroup(`About ${p.name}`, faqAbout)}
    ${faqGroup(`Working with Impleko on ${p.name}`, faqWork)}
  </div>
</section>
<section class="section section--related" aria-labelledby="rel-h">
  <div class="wrap">
    <div class="section-head section-head--split"><h2 id="rel-h">Often built together</h2><a class="link" href="/platforms/">All platforms</a></div>
    <div class="grid">
      ${p.related.map(pfBy).filter(Boolean).map(r => `<article class="card pf-tile span-4"><a class="card__link" href="/platforms/${r.slug}/">${logoTile(pfKey(r.slug))}<h3>${esc(r.name)}</h3></a><p>${esc(r.h1)}.</p><p class="svc-card__go">See ${esc(r.name)} work${arrow}</p></article>`).join('')}
    </div>
    <p class="pf-svc t-small muted">Related services: ${p.services.map(svcBy).filter(Boolean).map(s => `<a class="link" href="/services/${s.slug}/">${esc(s.navName)}</a>`).join(', ')}.</p>
  </div>
</section>`;
  return page({
    path: `/platforms/${p.slug}/`,
    title: p.metaTitle,
    description: p.metaDescription,
    body,
    graph: [
      breadcrumbs(trail),
      { '@type': 'WebPage', '@id': `${url}#page`, url, name: p.metaTitle, mainEntity: { '@id': `${url}#service` },
        about: { '@type': 'SoftwareApplication', name: p.name, applicationCategory: 'BusinessApplication', ...(p.vendor ? { publisher: { '@type': 'Organization', name: p.vendor } } : {}) } },
      {
        '@type': 'Service', '@id': `${url}#service`, name: p.h1, serviceType: p.keyword,
        description: p.metaDescription, provider: { '@id': `${site.url}/#org` }, areaServed: { '@type': 'Country', name: 'United States' }, url,
        ...(cases.length ? { subjectOf: cases.map(w => ({ '@type': 'CreativeWork', name: `${w.client}: ${w.title}`, url: `${site.url}/work/${w.slug}/` })) } : {}),
      },
      faqLd(faqAll),
    ],
  });
}
