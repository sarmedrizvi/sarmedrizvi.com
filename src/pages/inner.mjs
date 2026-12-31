import { esc, arrow, contraBtn } from '../lib.mjs';
import { page, breadcrumbs } from '../layout.mjs';
import { site, person, org, services, work, agents, tools } from '../content/site.mjs';
import { voiceCard, smsCard, pipelineCard, ragCard, caseCard } from '../ui.mjs';

const book = `href="${site.bookUrl}"`;
// case-study stack entries that have a platform page
const PF_LINK = [[/claude/i, 'claude'], [/vapi/i, 'vapi'], [/openai/i, 'openai'], [/retell/i, 'retell-ai'], [/twilio/i, 'twilio'], [/salesforce/i, 'salesforce'], [/gohighlevel|ghl/i, 'gohighlevel'], [/n8n/i, 'n8n'], [/zapier/i, 'zapier'], [/airtable/i, 'airtable']];
const svcBy = s => services.find(x => x.slug === s);
const workBy = s => work.find(x => x.slug === s);
const crumbs = trail => `<nav class="crumbs t-small" aria-label="Breadcrumb">${trail.map((t, i) => i < trail.length - 1 ? `<a href="${t.path}">${esc(t.name)}</a><span aria-hidden="true">/</span>` : `<span aria-current="page">${esc(t.name)}</span>`).join('')}</nav>`;
const faqBlock = (faqs, h = 'Questions') => `<section class="section" id="faq" aria-labelledby="faq-h">
  <div class="wrap">
    <div class="section-head"><h2 id="faq-h">${h}</h2></div>
    <div class="faq faq--cols">${faqs.map(([q, a]) => `<div class="faq__item"><h3>${esc(q)}</h3><p>${esc(a)}</p></div>`).join('')}</div>
  </div>
</section>`;
const faqLd = faqs => ({ '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });

const VISUAL = {
  'ai-voice-agents': voiceCard, 'sms-whatsapp-dm-agents': smsCard, 'crm-workflow-automation': pipelineCard,
  'custom-ai-agents-chatbots': ragCard, 'ai-lead-generation': smsCard, 'ai-implementation-consulting': pipelineCard,
  'ai-internal-tools': pipelineCard, 'ai-content-automation': ragCard,
};

/* ---------------- services ---------------- */

export function servicesIndex() {
  const trail = [{ name: 'Home', path: '/' }, { name: 'Services', path: '/services/' }];
  const body = `
<section class="hero hero--inner" data-enter aria-labelledby="hero-h">
  <div class="wrap stack-5">
    ${crumbs(trail)}
    <h1 id="hero-h">AI implementation services for service businesses</h1>
    <p class="t-lead measure">Everything my team at Impleko plans, builds and runs to optimize your operations and take repeated work off your team. Most clients start with the most expensive bottleneck and keep automating from there.</p>
  </div>
</section>
<section class="section" id="list" aria-labelledby="list-h">
  <div class="wrap">
    <h2 id="list-h" class="sr-only">All services</h2>
    <div class="grid svc-grid">
      ${services.map((s, i) => `<article class="card svc-card span-6">
        <a class="card__link" href="/services/${s.slug}/"><span class="mono svc-card__n">${String(i + 1).padStart(2, '0')}</span><h3>${esc(s.navName)}</h3></a>
        <p>${esc(s.lead)}</p>
        <p class="svc-card__go">See ${esc(s.navName.toLowerCase())}${arrow}</p>
      </article>`).join('\n      ')}
    </div>
  </div>
</section>`;
  return page({
    path: '/services/',
    title: 'AI Implementation Services: Voice, SMS, CRM & Custom AI Agents | Impleko',
    description: 'AI implementation services from Sarmed Rizvi and Impleko: consulting, voice agents, SMS, WhatsApp and DM agents, CRM automation, lead generation, chatbots, internal tools and content.',
    body,
    graph: [breadcrumbs(trail), { '@type': 'ItemList', itemListElement: services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: `${site.url}/services/${s.slug}/`, name: s.navName })) }],
  });
}

export function serviceDetail(s) {
  const trail = [{ name: 'Home', path: '/' }, { name: 'Services', path: '/services/' }, { name: s.navName, path: `/services/${s.slug}/` }];
  const cases = s.work.map(workBy).filter(Boolean);
  const body = `
<section class="hero hero--inner hero--svc" data-enter aria-labelledby="hero-h">
  <div class="wrap grid grid--middle">
    <div class="span-6 stack-5">
      ${crumbs(trail)}
      <h1 id="hero-h">${esc(s.title)}</h1>
      <p class="t-lead">${esc(s.lead)}</p>
      <div class="btn-row"><a class="btn btn--primary" ${book}>${site.primaryAction}${arrow}</a><a class="btn btn--secondary" href="#work">See the client work</a></div>
    </div>
    <div class="span-5 start-8"><div class="panel fx-panel fx-panel--hero">${VISUAL[s.slug]()}</div></div>
  </div>
</section>
<section class="section" id="what" aria-labelledby="what-h">
  <div class="wrap">
    <div class="section-head"><h2 id="what-h">What the build covers</h2></div>
    <div class="grid">
      ${s.what.map(([h, p]) => `<div class="span-3 what-item"><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('\n      ')}
    </div>
    <div class="grid fit-row">
      <div class="span-6"><h3>A good fit</h3><p>${esc(s.fit)}</p></div>
      <div class="span-6"><h3>Not a fit</h3><p>${esc(s.notFit)}</p></div>
    </div>
  </div>
</section>
${cases.length ? `<section class="section" id="work" aria-labelledby="work-h">
  <div class="wrap">
    <div class="section-head section-head--split"><h2 id="work-h">Client work for ${esc(s.navName.toLowerCase())}</h2><a class="link" href="/work/">All case studies</a></div>
    <div class="grid">
      ${cases.map(w => caseCard(w, { span: cases.length === 2 ? 6 : 4 })).join('\n      ')}
    </div>
  </div>
</section>` : ''}
${faqBlock(s.faqs, `Questions about ${s.keyword}s`.replace('consultants', 'consulting').replace('automations', 'automation').replace(/agentss$/, 'agents'))}
<section class="section section--related" aria-labelledby="rel-h">
  <div class="wrap">
    <div class="section-head"><h2 id="rel-h">Often built together</h2></div>
    <div class="grid">
      ${s.related.map(svcBy).map(r => `<article class="card svc-card span-6"><a class="card__link" href="/services/${r.slug}/"><h3>${esc(r.navName)}</h3></a><p>${esc(r.navLine)}.</p><p class="svc-card__go">See ${esc(r.navName.toLowerCase())}${arrow}</p></article>`).join('')}
    </div>
  </div>
</section>`;
  return page({
    path: `/services/${s.slug}/`,
    title: s.metaTitle,
    description: s.metaDescription,
    body,
    graph: [
      breadcrumbs(trail),
      {
        '@type': 'Service', '@id': `${site.url}/services/${s.slug}/#service`, name: s.navName, serviceType: s.keyword,
        description: s.metaDescription, provider: { '@id': `${site.url}/#org` }, areaServed: { '@type': 'Country', name: 'United States' },
        url: `${site.url}/services/${s.slug}/`,
      },
      faqLd(s.faqs),
    ],
  });
}

/* ---------------- work ---------------- */

export function workIndex() {
  const trail = [{ name: 'Home', path: '/' }, { name: 'Work', path: '/work/' }];
  const body = `
<section class="hero hero--inner" data-enter aria-labelledby="hero-h">
  <div class="wrap stack-5">
    ${crumbs(trail)}
    <h1 id="hero-h">AI implementation case studies</h1>
    <p class="t-lead measure">Voice agents, messaging agents, chatbots and internal tools built by Impleko for clinics, insurers, law firms, real estate teams and our own operations.</p>
  </div>
</section>
<section class="section" id="cases" aria-labelledby="cases-h">
  <div class="wrap">
    <h2 id="cases-h" class="sr-only">Case studies</h2>
    <div class="grid">
      ${work.map(w => caseCard(w, { industry: true })).join('\n      ')}
    </div>
  </div>
</section>
<section class="section" id="agents" aria-labelledby="agents-h">
  <div class="wrap grid grid--top">
    <div class="span-5 section-head"><h2 id="agents-h">More voice agents in production</h2><p>Part of the 50+ voice agents and chatbots Impleko has built across medical, legal, real estate, beauty, construction, home services and tax firms.</p></div>
    <ul class="rows agents-rows span-6 start-7">
      ${agents.map(([n, c, ind, job]) => `<li><span class="rows__name">${esc(n)}<small>${esc(c)} · ${esc(job)}</small></span><span class="rows__value mono">${esc(ind)}</span></li>`).join('')}
    </ul>
  </div>
</section>`;
  return page({
    path: '/work/',
    title: 'AI Implementation Case Studies: Voice, SMS & Chatbot Builds | Impleko',
    description: 'Case studies of AI voice agents, SMS and email agents, chatbots and internal tools built by Sarmed Rizvi and Impleko for US clinics, insurers, law firms and real estate teams.',
    body,
    graph: [breadcrumbs(trail), { '@type': 'ItemList', itemListElement: work.map((w, i) => ({ '@type': 'ListItem', position: i + 1, url: `${site.url}/work/${w.slug}/`, name: w.title })) }],
  });
}

export function workDetail(w) {
  const trail = [{ name: 'Home', path: '/' }, { name: 'Work', path: '/work/' }, { name: w.client, path: `/work/${w.slug}/` }];
  const others = work.filter(o => o.slug !== w.slug).slice(0, 3);
  const body = `
<section class="hero hero--inner" data-enter aria-labelledby="hero-h">
  <div class="wrap stack-5">
    ${crumbs(trail)}
    ${w.logo ? `<img class="case-hero__logo" src="${w.logo}" alt="${esc(w.client)}" height="40">` : ''}
    <h1 id="hero-h">${esc(w.title)}</h1>
    <p class="t-lead measure">${esc(w.summary)}</p>
    <dl class="case-facts">
      <div><dt>Client</dt><dd>${esc(w.client)}</dd></div>
      <div><dt>Industry</dt><dd>${esc(w.industry)}</dd></div>
      <div><dt>Channels</dt><dd>${w.channels.join(', ')}</dd></div>
      <div><dt>Built with</dt><dd>${w.stack.map(t => { const m = PF_LINK.find(([re]) => re.test(t)); return m ? `<a class="link" href="/platforms/${m[1]}/">${esc(t)}</a>` : esc(t); }).join(', ')}</dd></div>
    </dl>
  </div>
</section>
<section class="section" id="story" aria-labelledby="story-h">
  <div class="wrap grid grid--top">
    <div class="span-5 stack-4">
      <h2 id="story-h">The problem</h2>
      <p class="t-lead">${esc(w.problem)}</p>
      ${w.image ? `<div class="frame frame--photo"><img class="frame__img" src="${w.image}" alt="The configuration screen of the voice agent built for ${esc(w.client)}" loading="lazy"></div>` : ''}
    </div>
    <div class="span-6 start-7 stack-5">
      <div><h3>What we built</h3><ul class="checks">${w.build.map(b => `<li>${esc(b)}</li>`).join('')}</ul></div>
      <div><h3>What changed</h3><ul class="checks">${w.results.map(b => `<li>${esc(b)}</li>`).join('')}</ul></div>
      <p class="t-small">Services: ${w.services.map(svcBy).map(s => `<a class="link" href="/services/${s.slug}/">${esc(s.navName)}</a>`).join(', ')}</p>
    </div>
  </div>
</section>
${w.quote ? `<section class="section" id="quote" aria-labelledby="quote-h">
  <div class="wrap">
    <h2 id="quote-h" class="sr-only">What the client said</h2>
    <figure class="quote quote--lead">
      <blockquote>${esc(w.quote.text)}</blockquote>
      <div class="person"><img src="${w.quote.photo}" alt="${esc(w.quote.name)}" width="48" height="48"><span><span class="person__name">${esc(w.quote.name)}</span><span class="person__role">${esc(w.quote.role)}</span></span></div>
    </figure>
  </div>
</section>` : ''}
<section class="section section--related" aria-labelledby="more-h">
  <div class="wrap">
    <div class="section-head"><h2 id="more-h">More case studies</h2></div>
    <div class="grid">${others.map(o => `<article class="card case-card span-4"><a class="card__link" href="/work/${o.slug}/"><p class="case-card__client">${esc(o.client)}</p><h3>${esc(o.title)}</h3></a><p class="case-card__ch mono">${o.channels.join(' · ')}</p></article>`).join('')}</div>
  </div>
</section>`;
  return page({
    path: `/work/${w.slug}/`,
    title: `${w.client}: ${w.title} | Impleko case study`.slice(0, 110),
    description: w.summary,
    ogType: 'article',
    body,
    graph: [
      breadcrumbs(trail),
      {
        '@type': 'Article', headline: w.title, description: w.summary, author: { '@id': `${site.url}/#person` }, publisher: { '@id': `${site.url}/#org` },
        about: { '@type': 'Organization', name: w.client }, mainEntityOfPage: `${site.url}/work/${w.slug}/`,
      },
      ...(w.quote ? [{ '@type': 'Review', itemReviewed: { '@id': `${site.url}/#org` }, reviewBody: w.quote.text, author: { '@type': 'Person', name: w.quote.name, jobTitle: w.quote.role } }] : []),
    ],
  });
}

/* ---------------- about ---------------- */

export function about() {
  const trail = [{ name: 'Home', path: '/' }, { name: 'About', path: '/about/' }];
  const faqs = [
    ['Who is Sarmed Rizvi?', 'Sarmed Rizvi is an AI consultant and forward deployed AI engineer, and the co-founder of Impleko, an AI automation agency, and InstantReply.ai, an AI front desk for service businesses. Sarmed works with US clinics, insurers, law firms and real estate teams.'],
    ['Is Sarmed Rizvi a forward deployed engineer?', 'Sarmed works as a forward deployed AI engineer for small and service businesses: inside the client\'s workflows, building the AI agents and automations on the client\'s real systems, with the Impleko team running them after launch. Sarmed is independent and does not work for Anthropic, OpenAI or Palantir.'],
    ['What is Impleko?', 'Impleko is the AI automation agency Sarmed co-founded. Its team of about 15 builds and runs AI voice agents, messaging agents, chatbots, CRM automations and internal tools for service businesses.'],
    ['Where does Impleko operate?', 'Impleko LLC is registered in St. Petersburg, Florida, works with US clients and covers US business hours.'],
  ];
  const body = `
<section class="hero hero--inner" data-enter aria-labelledby="hero-h">
  <div class="wrap grid grid--middle">
    <div class="span-7 stack-5">
      ${crumbs(trail)}
      <h1 id="hero-h" class="about-h1"><span class="about-h1__k"><span>AI consultant</span><span class="about-h1__dot"> · </span><span>Forward deployed AI engineer</span><span class="about-h1__dot"> · </span><span>Co-founder of Impleko</span></span><span class="about-h1__n">Sarmed</span></h1>
      <p class="t-lead">I help businesses optimize how they operate: we find the repeated work across the business and automate as much of it as we can, then keep it running. Clinics, insurers, law firms, real estate teams and agencies, mostly.</p>
      <div class="btn-row"><a class="btn btn--primary" ${book}>${site.primaryAction}${arrow}</a>${contraBtn()}</div>
    </div>
    <div class="span-4 start-9"><div class="about__photo"><img src="/img/sarmed-rizvi.jpg" alt="Sarmed Rizvi" width="1000" height="1000"></div></div>
  </div>
</section>
<section class="section" id="story" aria-labelledby="story-h">
  <div class="wrap grid grid--top">
    <div class="span-5"><h2 id="story-h">From engineer to AI implementation</h2></div>
    <div class="span-6 start-7 stack-4 prose">
      <p>I started writing software in 2018, before AI could write a single line of code. Every bug got solved the slow way: read the stack trace, search Stack Overflow, try a fix, try another. I spent those years building web apps for banks, telecoms and startups, and they taught me how real systems break and what it takes to keep them running.</p>
      <p>That engineering became Impleko, the automation agency I co-founded with Salman Siddiqui. For four years we have been optimizing how businesses operate: connecting their tools, clearing out repeated admin and automating the work their teams used to do by hand.</p>
      <p>Two years ago, language models got good enough to hold a real conversation, and we started building voice agents. Since then we have built 50+ voice agents and chatbots for clinics, insurers, law firms, real estate teams and agencies, across seven industries.</p>
      <p>InstantReply.ai came out of that work. The same front-desk pattern kept repeating, so we turned it into a product that any service business can switch on.</p>
      <p>What I will not do: sell a strategy deck and leave. Every plan I write is one my own team has to build and keep running, which keeps it honest about what AI can and cannot do yet.</p>
    </div>
  </div>
</section>
<section class="section" id="how" aria-labelledby="how-h">
  <div class="wrap grid grid--top">
    <div class="span-5"><h2 id="how-h">How I work with clients</h2></div>
    <ol class="how-rows span-6 start-7">
      <li><h3>One workflow first</h3><p>We automate the one job that costs you most when it is slow, then measure it.</p></li>
      <li><h3>Fixed scope, fixed price</h3><p>Every build is scoped and priced before work starts.</p></li>
      <li><h3>A person always in reach</h3><p>Every agent can hand off to your team, and every flow alerts someone when it fails.</p></li>
      <li><h3>You own it</h3><p>Your accounts, your data, your prompts and your code.</p></li>
    </ol>
  </div>
</section>
<section class="section" id="stack" aria-labelledby="stack-h">
  <div class="wrap">
    <div class="section-head"><h2 id="stack-h">Tools we build with</h2><p>Chosen per job on accuracy, speed and cost.</p></div>
    <ul class="tool-row tool-row--lg">${tools.map(([n]) => `<li>${esc(n)}</li>`).join('')}<li>LangChain</li><li>Pinecone</li><li>Next.js</li><li>Python</li></ul>
  </div>
</section>
${faqBlock(faqs, 'Questions about Sarmed and Impleko')}`;
  return page({
    path: '/about/',
    title: 'About Sarmed Rizvi | AI Consultant & Forward Deployed AI Engineer',
    description: 'Sarmed Rizvi is an AI consultant and forward deployed AI engineer, and co-founder of Impleko and InstantReply.ai, building AI voice agents and automations for US service businesses.',
    ogType: 'profile',
    body,
    graph: [breadcrumbs(trail), { '@type': 'ProfilePage', '@id': `${site.url}/about/#page`, url: `${site.url}/about/`, mainEntity: { '@id': `${site.url}/#person` } }, faqLd(faqs)],
  });
}

/* ---------------- AI readiness scorecard ---------------- */

export const readinessQs = [
  ['Do inbound calls go unanswered during busy hours or after hours?', 'calls'],
  ['Do new web or ad leads wait more than five minutes for a first reply?', 'speed'],
  ['Does someone re-type information from calls, emails or forms into your CRM?', 'crm'],
  ['Do no-shows and cold leads get followed up by hand, or not at all?', 'follow'],
  ['Do customers ask the same ten questions by phone, text or chat every day?', 'faq'],
  ['Do you have a CRM or booking calendar the team uses every day?', 'system'],
  ['Are your services, prices and policies written down somewhere?', 'docs'],
  ['Does one person own operations and can say yes to a change?', 'owner'],
  ['Do you get messages on WhatsApp, Instagram or Facebook that need replies?', 'social'],
  ['Do you spend more than a day a month building reports by hand?', 'reports'],
];

export function readiness() {
  const trail = [{ name: 'Home', path: '/' }, { name: 'AI readiness scorecard', path: '/ai-readiness-assessment/' }];
  const faqs = [
    ['What is an AI readiness assessment?', 'An AI readiness assessment checks whether a business has the repeat work, the systems and the ownership to benefit from AI now, and which workflow to automate first. This scorecard is the short version; the strategy call is the full one.'],
    ['What score do I need to start?', 'Any yes on the first five questions is a workflow worth automating. The last five show how fast it can go: a CRM, written policies and one decision-maker make the first build quicker.'],
  ];
  const body = `
<section class="hero hero--inner" data-enter aria-labelledby="hero-h">
  <div class="wrap stack-5">
    ${crumbs(trail)}
    <h1 id="hero-h">AI readiness scorecard for service businesses</h1>
    <p class="t-lead measure">Ten yes-or-no questions, two minutes. You get a score out of 10 and the first three things to automate in your business, in order.</p>
  </div>
</section>
<section class="section" id="scorecard" aria-labelledby="sc-h">
  <div class="wrap grid grid--top">
    <form class="scorecard span-7" data-scorecard novalidate>
      <h2 id="sc-h" class="sr-only">The ten questions</h2>
      <ol class="sc-list">
        ${readinessQs.map(([q, k], i) => `<li class="sc-q"><fieldset><legend>${esc(q)}</legend>
          <label class="sc-opt"><input type="radio" name="${k}" value="1"><span>Yes</span></label>
          <label class="sc-opt"><input type="radio" name="${k}" value="0"><span>No</span></label>
        </fieldset></li>`).join('\n        ')}
      </ol>
    </form>
    <aside class="sc-result span-4 start-9" aria-live="polite">
      <p class="mono sc-result__label">Your score</p>
      <p class="sc-score"><b data-sc-score>0</b><small>/10</small></p>
      <div class="sc-meter" aria-hidden="true"><span data-sc-bar></span></div>
      <p class="t-small muted" data-sc-count>Answer the questions to see your first three automations.</p>
      <ol class="sc-picks" data-sc-picks></ol>
      <a class="btn btn--primary" ${book}>${site.primaryAction}${arrow}</a>
    </aside>
  </div>
</section>
${faqBlock(faqs, 'Questions about AI readiness')}`;
  return page({
    path: '/ai-readiness-assessment/',
    title: 'AI Readiness Assessment: Free 2-Minute Scorecard | Sarmed Rizvi',
    description: 'A free AI readiness assessment for service businesses: ten questions, a score out of 10 and the first three workflows to automate with AI, in order.',
    body,
    graph: [breadcrumbs(trail), faqLd(faqs)],
  });
}

/* ---------------- small pages ---------------- */

export function simple({ path, title, h1, html, description }) {
  return page({
    path, title, description, close: false,
    body: `<section class="hero hero--inner" data-enter aria-labelledby="hero-h"><div class="wrap stack-5"><h1 id="hero-h">${esc(h1)}</h1></div></section>
<section class="section"><div class="wrap"><div class="prose measure">${html}</div></div></section>`,
  });
}

/* ---------------- booking: the InstantReply form, embedded ---------------- */
export function bookPage() {
  const trail = [{ name: 'Home', path: '/' }, { name: 'Book a strategy call', path: '/book/' }];
  const body = `
<section class="hero hero--inner" data-enter aria-labelledby="hero-h">
  <div class="wrap grid grid--top">
    <div class="span-5 stack-5">
      ${crumbs(trail)}
      <h1 id="hero-h">Book a strategy call</h1>
      <p class="t-lead">Thirty minutes with me on how your business runs today. You leave with a map of the repeated work and what to automate first, built by us or not.</p>
      <ul class="checks">
        <li>Bring one process: calls, leads, follow-ups or data entry</li>
        <li>I will tell you if AI is the right fix, and what it would take</li>
        <li>No pitch deck. If it is not a fit, I will say so</li>
        <li>The call is $50. A full audit is $200 extra, only if you want one</li>
      </ul>
      <p class="t-small muted">Prefer email? <a class="link" href="mailto:${person.email}">${person.email}</a></p>
      <div class="stack-3"><p class="t-small muted">Prefer to hire through Contra?</p>${contraBtn()}</div>
    </div>
    <div class="span-6 start-7 book-frame">
      <iframe src="${site.bookForm}" title="Booking form: pick a time for a strategy call with Sarmed Rizvi" loading="eager"></iframe>
      <p class="t-small muted">Form not loading? <a class="link" href="${site.bookForm}" target="_blank" rel="noopener">Open the booking form</a></p>
    </div>
  </div>
</section>`;
  return page({
    path: '/book/',
    title: 'Book a Strategy Call with Sarmed Rizvi | AI Implementation',
    description: 'Book a $50, 30-minute strategy call with AI implementation consultant Sarmed Rizvi to find the first workflow in your business to automate with AI.',
    close: false,
    body,
    graph: [breadcrumbs(trail)],
  });
}

/* ---------------- white label AI agents ---------------- */
import { fde } from '../content/fde.mjs';
import { whiteLabel as wl } from '../content/whitelabel.mjs';
export function whiteLabelPage() {
  const path = `/${wl.slug}/`;
  const trail = [{ name: 'Home', path: '/' }, { name: wl.navName, path }];
  const body = `
<section class="hero hero--inner hero--svc" data-enter aria-labelledby="hero-h">
  <div class="wrap grid grid--middle">
    <div class="span-6 stack-5">
      ${crumbs(trail)}
      <h1 id="hero-h">${esc(wl.h1)}</h1>
      <p class="t-lead">${esc(wl.lead)}</p>
      <div class="btn-row"><a class="btn btn--primary" ${book}>Book a white label call${arrow}</a><a class="btn btn--secondary" href="#offer">What we white label</a></div>
    </div>
    <div class="span-5 start-8"><div class="panel fx-panel fx-panel--hero">${voiceCard()}</div></div>
  </div>
</section>
<section class="section" id="offer" aria-labelledby="offer-h">
  <div class="wrap">
    <div class="section-head"><h2 id="offer-h">White label AI agents you can resell</h2></div>
    <div class="grid wl-grid">
      ${wl.offer.map(([h, p]) => `<div class="span-4 what-item"><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('\n      ')}
    </div>
  </div>
</section>
<section class="section" id="how" aria-labelledby="how-h">
  <div class="wrap">
    <div class="section-head"><h2 id="how-h">How white label AI works with Impleko</h2></div>
    <ol class="wl-steps">
      ${wl.steps.map(([h, p], i) => `<li><span class="wl-steps__n mono">0${i + 1}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join('\n      ')}
    </ol>
  </div>
</section>
<section class="section" id="who" aria-labelledby="who-h">
  <div class="wrap">
    <div class="section-head"><h2 id="who-h">Who resells our white label AI agents</h2></div>
    <div class="grid">
      ${wl.forWho.map(([h, p]) => `<div class="span-3 what-item"><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('\n      ')}
    </div>
    <h3 class="wl-why__h">Why agencies white label with Impleko</h3>
    <div class="wl-why">
      ${wl.why.map(([h, p], i) => `<div class="wl-why__card"><span class="wl-why__n mono">0${i + 1}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('\n      ')}
    </div>
  </div>
</section>
<section class="section" id="platform" aria-labelledby="platform-h">
  <div class="wrap grid">
    <div class="span-5"><h2 id="platform-h">White label AI platform or white label AI agency?</h2></div>
    <div class="span-6 start-7 stack-5"><p class="t-lead">${esc(wl.platformVs)}</p><div class="btn-row"><a class="btn btn--primary" ${book}>Talk to us about white label${arrow}</a></div></div>
  </div>
</section>
${faqBlock(wl.faqs, 'Questions about white label AI agents')}`;
  return page({
    path,
    title: wl.metaTitle,
    description: wl.metaDescription,
    body,
    graph: [
      breadcrumbs(trail),
      {
        '@type': 'Service', '@id': `${site.url}${path}#service`, name: 'White label AI agents', serviceType: 'White label AI agents',
        description: wl.metaDescription, provider: { '@id': `${site.url}/#org` }, areaServed: 'Worldwide', audience: { '@type': 'BusinessAudience', audienceType: 'Marketing agencies, CRM agencies, consultants and SaaS companies' },
        hasOfferCatalog: { '@type': 'OfferCatalog', name: 'White label AI agents', itemListElement: wl.offer.slice(0, 5).map(([h, p]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: h, description: p } })) },
        url: `${site.url}${path}`,
      },
      faqLd(wl.faqs),
    ],
  });
}

/* ---------------- forward deployed AI engineer ---------------- */

export function fdePage() {
  const path = `/${fde.slug}/`;
  const trail = [{ name: 'Home', path: '/' }, { name: fde.navName, path }];
  const c = fde.compare;
  const body = `
<section class="hero hero--inner hero--svc" data-enter aria-labelledby="hero-h">
  <div class="wrap grid grid--middle">
    <div class="span-6 stack-5">
      ${crumbs(trail)}
      <h1 id="hero-h">${esc(fde.h1)}</h1>
      <p class="t-lead">${esc(fde.lead)}</p>
      <div class="btn-row"><a class="btn btn--primary" ${book}>${site.primaryAction}${arrow}</a><a class="btn btn--secondary" href="#what">What the role is</a></div>
    </div>
    <div class="span-5 start-8"><div class="panel fx-panel fx-panel--hero">${pipelineCard()}</div></div>
  </div>
</section>
<section class="section" id="what" aria-labelledby="what-h">
  <div class="wrap grid grid--top">
    <div class="span-5"><h2 id="what-h">What is a forward deployed AI engineer?</h2></div>
    <div class="span-6 start-7 stack-4 prose"><p>${esc(fde.what)}</p><p>I'm Sarmed Rizvi, an AI consultant for small and service businesses, and this is how I work: inside the business, on the real systems, until the AI is running. My team at Impleko has built 50+ voice agents and chatbots this way across 7 industries.</p></div>
  </div>
</section>
<section class="section" id="does" aria-labelledby="does-h">
  <div class="wrap">
    <div class="section-head"><h2 id="does-h">What a forward deployed AI engineer does in your business</h2></div>
    <div class="grid">
      ${fde.does.map(([h, p]) => `<div class="span-4 what-item"><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('\n      ')}
    </div>
  </div>
</section>
<section class="section" id="compare" aria-labelledby="compare-h">
  <div class="wrap">
    <div class="section-head"><h2 id="compare-h">Forward deployed engineer vs AI consultant vs agency</h2><p>Who does what, from the first conversation to the system running a year later.</p></div>
    <div class="table-wrap"><table>
      <thead><tr>${c.cols.map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead>
      <tbody>${c.rows.map(([k, ...v]) => `<tr><th scope="row">${esc(k)}</th>${v.map(x => `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody>
    </table></div>
  </div>
</section>
<section class="section" id="when" aria-labelledby="when-h">
  <div class="wrap">
    <div class="section-head"><h2 id="when-h">When a business needs a forward deployed AI engineer</h2></div>
    <div class="wl-why wl-why--2">
      ${fde.when.map(([h, p], i) => `<div class="wl-why__card"><span class="wl-why__n mono">0${i + 1}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('\n      ')}
    </div>
  </div>
</section>
<section class="section" id="how" aria-labelledby="how-h">
  <div class="wrap grid grid--top">
    <div class="span-5 stack-4"><h2 id="how-h">How an engagement runs</h2><div class="btn-row"><a class="btn btn--primary" ${book}>Start with a call${arrow}</a>${contraBtn()}</div></div>
    <ol class="how-rows span-6 start-7">
      ${fde.steps.map(([h, p]) => `<li><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join('\n      ')}
    </ol>
  </div>
</section>
${faqBlock(fde.faqs, 'Questions about forward deployed AI engineers')}`;
  return page({
    path,
    title: fde.metaTitle,
    description: fde.metaDescription,
    body,
    graph: [
      breadcrumbs(trail),
      {
        '@type': 'Service', '@id': `${site.url}${path}#service`, name: 'Forward deployed AI engineering', serviceType: 'Forward deployed AI engineering',
        description: fde.metaDescription, provider: { '@id': `${site.url}/#person` }, brand: { '@id': `${site.url}/#org` }, areaServed: 'United States',
        audience: { '@type': 'BusinessAudience', audienceType: 'Small and service businesses' }, url: `${site.url}${path}`,
      },
      faqLd(fde.faqs),
    ],
  });
}
