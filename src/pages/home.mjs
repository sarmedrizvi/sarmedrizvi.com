import { esc, arrow, contraBtn } from '../lib.mjs';
import { page, breadcrumbs } from '../layout.mjs';
import { site, person, services, work, figures, agents, homeFaqs, tools } from '../content/site.mjs';
import { coreCards } from './platforms.mjs';
import { whiteLabel as wl } from '../content/whitelabel.mjs';
import { agentConsole, inboxMock, agentMock, agentFlowMock, voiceCard, smsCard, pipelineCard, ragCard, irCard, caseCard } from '../ui.mjs';

const book = `href="${site.bookUrl}"`;

export function home() {
  const featured = ['health-plans-of-north-carolina', 'chase-real-estate', 'santos-group'].map(s => work.find(w => w.slug === s));
  const svc = s => services.find(x => x.slug === s);

  const body = `
<section class="hx ground-inverse" data-hero aria-labelledby="hero-h">
  <div class="hx-bg" aria-hidden="true"><span class="hx-glow hx-glow--a"></span><span class="hx-glow hx-glow--b"></span><span class="hx-grid"></span><span class="hx-spot"></span><span class="hx-grain"></span></div>
  <div class="wrap hx-wrap">
    <a class="hx-me hx-in" style="--d:3" href="${site.bookUrl}" aria-label="Book a strategy call with Sarmed" data-me>
      <span class="hx-me__orb">
        <span class="hx-me__halo" aria-hidden="true"></span>
        <span class="hx-me__card"><img class="hx-me__img" src="/img/sarmed-avatar.jpg" alt="Cartoon avatar of Sarmed Rizvi" width="720" height="720"><span class="hx-me__shine" aria-hidden="true"></span></span>
      </span>
      <span class="hx-me__hi" aria-hidden="true"><span class="hx-me__a">Hi, I'm Sarmed <span class="hx-me__wave">👋</span></span><span class="hx-me__b">Let's map your automations &rarr;</span></span>
    </a>
    <p class="hx-notice hx-in" style="--d:0"><span class="cx-live__dot" aria-hidden="true"></span>50+ voice agents and chatbots built across 7 industries</p>
    <h1 id="hero-h" class="hx-h1" data-split>AI consultant for <span class="hx-rot" data-rotate='["clinics","law firms","real estate teams","insurers","service businesses"]'><span class="hx-rot__w">service businesses</span></span></h1>
    <div class="hx-aside">
      <p class="hx-lead hx-in" style="--d:6">I work as a <a class="link" href="/forward-deployed-ai-engineer/">forward deployed AI engineer</a> inside your business: I find the repeated work slowing your team down, and my team at Impleko automates as much of it as we can, from operations and sales to support, admin and reporting.</p>
      <div class="btn-row hx-in" style="--d:8"><a class="btn btn--primary btn--glow" data-magnet ${book}>${site.primaryAction}${arrow}</a><a class="btn btn--ghost" href="/work/">See client work</a></div>
    </div>
  </div>
  <div class="hx-stage" data-tilt>
    <div class="hx-stage__glow" aria-hidden="true"></div>
    <div class="hx-stage__inner">${inboxMock()}</div>
  </div>
</section>

<section class="section ground-inverse intro-v" id="intro" aria-labelledby="intro-h">
  <div class="wrap grid grid--middle">
    <div class="span-4 stack-4 intro-v__text">
      <p class="mono intro-v__k">Intro · 1:35</p>
      <h2 id="intro-h">Meet Sarmed in 90 seconds</h2>
      <p class="t-lead">Who I am, how I work as a forward deployed AI engineer, and what my team at Impleko builds for clients.</p>
      <div class="btn-row intro-v__cta"><a class="btn btn--primary" ${book}>${site.primaryAction}${arrow}</a>${contraBtn()}</div>
    </div>
    <div class="span-8 intro-v__media">
      <button class="yt" type="button" data-yt="WTEdPXKiZKs" aria-label="Play video: Sarmed, forward deployed AI engineer (1 minute 35 seconds)">
        <img src="/img/intro-video.jpg" alt="Sarmed Rizvi, AI consultant, co-founder of Impleko and forward deployed AI engineer, speaking on camera" width="1280" height="720" loading="lazy">
        <span class="yt__play" aria-hidden="true"><svg viewBox="0 0 24 24" width="28" height="28"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span>
      </button>
    </div>
  </div>
</section>

<section class="mq" aria-label="Clients">
  <p class="mq__label mono">Agents and automations running for</p>
  <div class="mq__track" data-marquee>
    <ul class="mq__row">
      ${['health-plans-logo', 'chase-real-estate-logo', 'santos-group-logo', 'knight-law-group-logo', 'reprime-group-logo', 'chartrequest-logo', 'dr-kevins-wellness-logo', 'spina-bride-logo', 'inhouse-adjusting-logo', 'keyline-home-care-logo', 'market-disruptors-logo', 'spark-tech-works-logo'].map(l => `<li><img${l === 'chartrequest-logo' ? ' class="is-light"' : ''} src="/img/clients/${l}.png" alt="${l.replace(/-logo$/, '').replace(/-/g, ' ')}" loading="lazy" height="40"></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section g2" id="services" aria-labelledby="services-h">
  <div class="wrap">
    <div class="group">
      <div class="section-head section-head--split">
        <h2 id="services-h">What I implement. <span class="muted">Automation across operations, sales, support and admin, wherever work repeats.</span></h2>
        <a class="link" href="/services/">All eight services</a>
      </div>
      <div class="grid">
        <article class="card card--open span-6" data-loop-group>
          <a class="card__link" href="/services/ai-voice-agents/"><h3>AI voice agents</h3></a>
          <p>Answer and book every call: agents on Retell AI and Vapi that qualify callers, book into your calendar and transfer to your team.</p>
          <div class="panel fx-panel">${voiceCard()}</div>
        </article>
        <article class="card card--open span-6">
          <a class="card__link" href="/services/sms-whatsapp-dm-agents/"><h3>SMS, WhatsApp and DM agents</h3></a>
          <p>A first reply inside a minute, qualifying questions one at a time, and the call booked in the thread.</p>
          <div class="panel fx-panel">${smsCard()}</div>
        </article>
      </div>
    </div>
    <div class="grid">
      <article class="card card--open span-6">
        <a class="card__link" href="/services/crm-workflow-automation/"><h3>CRM and workflow automation</h3></a>
        <p>Keep the CRM current: GoHighLevel, Salesforce and n8n flows that log every conversation and move every deal on real events.</p>
        <div class="panel fx-panel">${pipelineCard()}</div>
      </article>
      <article class="card card--open span-6">
        <a class="card__link" href="/services/custom-ai-agents-chatbots/"><h3>Custom AI chatbots</h3></a>
        <p>Answers from your own documents: website and support agents that cite your plan guides, policies and catalogue, then book or hand off.</p>
        <div class="panel fx-panel">${ragCard()}</div>
      </article>
    </div>
  </div>
</section>

<section class="section" id="process" data-moment="pinned-chapters" aria-labelledby="process-h">
  <div class="wrap mo-pc__grid">
    <div class="mo-pc__text">
      <h2 id="process-h">How an AI implementation runs</h2>
      <ol class="mo-pc__steps">
        <li class="mo-pc__step">
          <h3>Map the work</h3><p>We walk every lead, booking and follow-up step with your team, time each one and rank what AI can take first.</p>
          <figure class="mo-pc__visual"><img src="/img/workshop-900.jpg" alt="A consultant drawing a process flowchart on a whiteboard for a small team" loading="lazy" width="900" height="600"></figure>
        </li>
        <li class="mo-pc__step">
          <h3>Build one agent end to end</h3><p>Prompt, tools, integrations and tests for one workflow, built on your real calendar, CRM and phone line.</p>
          <figure class="mo-pc__visual mo-pc__visual--ui">${agentMock()}</figure>
        </li>
        <li class="mo-pc__step">
          <h3>Launch beside your team</h3><p>The agent goes live on real traffic with a person watching transcripts, and hands off whenever a caller needs one.</p>
          <figure class="mo-pc__visual"><img src="/img/reception-900.jpg" alt="A clinic receptionist on the phone while helping a patient at the front desk" loading="lazy" width="900" height="600"></figure>
        </li>
        <li class="mo-pc__step">
          <h3>Run it and add the next</h3><p>Weekly reviews of failures and outcomes, then the next automation once the first one holds.</p>
          <figure class="mo-pc__visual mo-pc__visual--ui">${agentFlowMock()}</figure>
        </li>
      </ol>
    </div>
    <div class="mo-pc__visuals frame"></div>
  </div>
</section>

<section class="section ground-inverse band" id="figures" aria-labelledby="figures-h">
  <div class="band__glow" aria-hidden="true"></div>
  <div class="band__type" aria-hidden="true"><span data-drift="-1">Calls answered · Leads replied · CRM updated · </span><span data-drift="1">Follow-ups sent · Reports built · Every hour · </span></div>
  <div class="wrap">
    <div class="section-head"><h2 id="figures-h">Impleko in four numbers</h2><p>The team behind every build, and what it has shipped so far.</p></div>
    <div class="grid figures">
      ${figures.map(f => `<div class="span-3"><p class="t-stat" data-count="${esc(f.value)}">${esc(f.value)}</p><p class="t-small muted">${esc(f.label)}</p></div>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="section" id="work" aria-labelledby="work-h">
  <div class="wrap">
    <div class="section-head section-head--split">
      <h2 id="work-h">Client work, in their words</h2>
      <a class="link" href="/work/">All case studies</a>
    </div>
    <div class="grid work-quotes">
      <figure class="quote quote--lead span-8" data-highlight>
        <blockquote>${esc(featured[0].quote.text)}</blockquote>
        <div class="person"><img src="${featured[0].quote.photo}" alt="${esc(featured[0].quote.name)}" width="48" height="48"><span><span class="person__name">${esc(featured[0].quote.name)}</span><span class="person__role">${esc(featured[0].quote.role)}</span></span></div>
      </figure>
      ${featured[1]?.quote ? `<figure class="quote-card span-4 start-9">
        <span class="quote-card__mark" aria-hidden="true">&ldquo;</span>
        <blockquote>${esc(featured[1].quote.text)}</blockquote>
        <div class="person"><img src="${featured[1].quote.photo}" alt="${esc(featured[1].quote.name)}" width="48" height="48" loading="lazy"><span><span class="person__name">${esc(featured[1].quote.name)}</span><span class="person__role">${esc(featured[1].quote.role)}</span></span></div>
      </figure>` : ''}
    </div>
    <div class="grid">
      ${featured.map(w => caseCard(w)).join('\n      ')}
    </div>
  </div>
</section>

<section class="section" id="platforms" aria-labelledby="platforms-h">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div><h2 id="platforms-h">Built on GoHighLevel and Claude</h2><p>Most of our clients run on one or both. We build the agents and workflows on top, and connect the tools around them.</p></div>
      <a class="link" href="/platforms/">All platforms we build on</a>
    </div>
    ${coreCards()}
  </div>
</section>

<section class="section" id="agents" aria-labelledby="agents-h">
  <div class="wrap grid grid--top">
    <div class="span-6 stack-4">
      <h2 id="agents-h">Voice agents on the phones now</h2>
      <ul class="rows agents-rows">
        ${agents.map(([n, c, ind, job]) => `<li><span class="rows__name">${esc(n)}<small>${esc(c)} · ${esc(job)}</small></span><span class="rows__value mono">${esc(ind)}</span></li>`).join('\n        ')}
      </ul>
    </div>
    <div class="span-6 start-7 agents__photo"><img src="/img/trades.jpg" alt="A mechanic on a phone call while checking a laptop in her workshop" loading="lazy" width="1800" height="1200">
      <div class="agents__test">
        <span class="agents__live mono"><i aria-hidden="true"></i>Live demo</span>
        <p class="agents__test-h">Want to test one?</p>
        <p class="agents__test-p">Book a call and talk to a live voice agent yourself, then we map one for your business.</p>
        <a class="btn btn--primary btn--glow nav__cta" href="${site.bookUrl}" data-magnet><span>Book a live test</span><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
      </div>
    </div>
  </div>
</section>

<section class="section ground-inverse" id="instantreply" aria-labelledby="ir-h">
  <div class="wrap grid grid--middle">
    <div class="span-6 stack-4">
      <h2 id="ir-h">InstantReply.ai, the ready-made front desk</h2>
      <p class="t-lead">For businesses that want calls, texts and messages handled today, without a custom build. The same agents behind the client work above, set up on your number.</p>
      <div class="btn-row"><a class="btn btn--secondary" href="https://instantreply.ai" target="_blank" rel="noopener">See InstantReply.ai</a></div>
    </div>
    <div class="span-6 start-7"><div class="panel fx-panel fx-panel--dark">${irCard()}</div></div>
  </div>
</section>

<section class="section" id="white-label" aria-labelledby="wl-h">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack-4"><p class="t-label mono wl-kicker">For agencies</p><h2 id="wl-h">${esc(wl.homeH)}</h2><p class="t-lead wl-lead">${esc(wl.homeLead)}</p></div>
      <a class="link" href="/${wl.slug}/">How white label works</a>
    </div>
    <div class="grid wl-grid">
      ${wl.offer.slice(0, 3).map(([h, p], i) => `<article class="card svc-card wl-card span-4"><span class="wl-card__n mono">0${i + 1}</span><a class="card__link" href="/${wl.slug}/#offer"><h3>${esc(h)}</h3></a><p>${esc(p)}</p></article>`).join('\n      ')}
    </div>
    <div class="btn-row wl-cta"><a class="btn btn--primary btn--glow" href="${site.bookUrl}" data-magnet>Book a white label call${arrow}</a><a class="btn btn--secondary" href="/${wl.slug}/">See everything we white label</a></div>
  </div>
</section>

<section class="section" id="faq" aria-labelledby="faq-h">
  <div class="wrap">
    <div class="section-head"><h2 id="faq-h">Questions about AI implementation</h2></div>
    <div class="faq faq--cols">
      ${homeFaqs.map(([q, a]) => `<div class="faq__item"><h3>${esc(q)}</h3><p>${esc(a)}</p></div>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="section" id="about" aria-labelledby="about-h">
  <div class="wrap grid grid--middle">
    <div class="span-6 stack-4">
      <h2 id="about-h">Sarmed Rizvi, founder of Impleko</h2>
      <p class="t-lead">I've been writing software since 2018, before AI could write code, and have spent the last four years automating how businesses run: their operations, sales, support and back office, for clinics, law firms, insurers and real estate teams.</p>
      <p>Impleko is the agency: 15 engineers, prompt writers and QA people who build and run what we plan. InstantReply.ai is the product we built from the patterns that kept repeating. You talk to me on the strategy call, and I stay on the project.</p>
      <ul class="tool-row" aria-label="Tools we build with">${tools.map(([n]) => `<li>${esc(n)}</li>`).join('')}</ul>
      <p><a class="link" href="/about/">Read the full story</a></p>
    </div>
    <div class="span-6 start-7"><div class="about__photo"><img src="/img/sarmed-rizvi.jpg" alt="Sarmed Rizvi" width="1000" height="1000" loading="lazy"></div></div>
  </div>
</section>`;

  return page({
    path: '/',
    title: 'AI Consultant for Small Business | Sarmed Rizvi, Impleko',
    ogTitle: 'Sarmed Rizvi: AI implementation consultant for service businesses',
    description: 'Sarmed Rizvi is an AI consultant for small and service businesses. Sarmed and the Impleko team find the repeated work, then build the AI agents and automations that take it over. 50+ agents built.',
    moments: ['pinned-chapters'],
    body,
    graph: [
      { '@type': 'WebPage', '@id': `${site.url}/#webpage`, url: `${site.url}/`, name: 'AI implementation consultant for service businesses', about: { '@id': `${site.url}/#person` }, isPartOf: { '@id': `${site.url}/#website` }, primaryImageOfPage: `${site.url}/img/share.jpg` },
      { '@type': 'VideoObject', '@id': `${site.url}/#intro-video`, name: 'Sarmed - Forward deployed AI engineer', description: 'Sarmed Rizvi, AI consultant and forward deployed AI engineer, co-founder of Impleko, gives a short introduction: who Sarmed is and how the Impleko team builds AI agents and automations for businesses.', thumbnailUrl: `${site.url}/img/intro-video.jpg`, uploadDate: '2026-12-28T14:55:47-08:00', duration: 'PT1M35S', contentUrl: 'https://www.youtube.com/watch?v=WTEdPXKiZKs', embedUrl: 'https://www.youtube-nocookie.com/embed/WTEdPXKiZKs', author: { '@id': `${site.url}/#person` } },
      { '@type': 'FAQPage', mainEntity: homeFaqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ],
  });
}
