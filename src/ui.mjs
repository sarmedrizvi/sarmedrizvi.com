// Live UI pieces drawn in HTML: the hero's agent console and the card fragments.
// Every piece is complete in the HTML (its finished frame); site.js only replays it.
import { esc } from './lib.mjs';

const ICON = {
  call: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5.2 2.5 3.4 2.6c-.6.1-1 .6-.9 1.2.5 5 4.5 9 9.5 9.6.6 0 1.1-.3 1.2-.9l.1-1.8-2.6-1.1-1.3 1.3c-1.6-.8-2.9-2.1-3.7-3.7L7 5.8z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>',
  sms: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 3.5h11v7h-6l-3 2.5v-2.5h-2z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>',
  email: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="3.5" width="12" height="9" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="m2.5 4.5 5.5 4 5.5-4" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>',
  dm: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2.5" y="2.5" width="11" height="11" rx="3.2" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="8" cy="8" r="2.6" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="11.2" cy="4.8" r=".7" fill="currentColor"/></svg>',
  chat: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3h10v7H8l-3 3v-3H3z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/><path d="M5.5 6.5h5" stroke="currentColor" stroke-width="1.3"/></svg>',
  check: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  pause: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5.5 4v8M10.5 4v8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
};
export { ICON };

/** The approved replays (InstantReply-AI caseStudies.ts: "Illustration based on the live system"). */
const SCENES = [
  {
    id: 'call', channel: 'call', client: 'Health Plans of North Carolina', who: 'Inbound call', sub: 'Picked up on the first ring',
    msgs: [
      ['lead', "I'm turning 65 next month and I don't know where to start with coverage."],
      ['ai', "You're in the right place. A few quick questions, then I'll book you time with one of our agents."],
    ],
    actions: [
      ['qualify_caller()', 'Turning 65 · needs coverage'],
      ['check_calendar()', 'Open times with the team'],
      ['book_meeting()', 'Time booked during the call'],
      ['crm.log_call()', 'Transcript and summary saved'],
    ],
    outcome: 'Time booked with the team',
  },
  {
    id: 'sms', channel: 'sms', client: 'Chase Real Estate', who: 'Cristy, AI SMS', sub: 'New Meta lead, 8:12 PM',
    msgs: [
      ['ai', 'Hi Alex, this is Cristy with Chase Real Estate. Are you looking to buy, sell, or both?'],
      ['lead', 'Buying. First home, hoping to stay under 400k'],
      ['ai', 'Great. Are you pre-approved yet, or would it help to talk to a lender too?'],
      ['lead', 'Already pre-approved'],
      ['ai', 'Perfect. I have tomorrow at 10:30 AM or 4:00 PM for a quick call.'],
      ['lead', '4 works'],
    ],
    actions: [
      ['reply_in()', 'First text in under 60 s'],
      ['qualify_lead()', 'Buyer · pre-approved · under $400k'],
      ['calendly.book()', 'Tomorrow 4:00 PM'],
      ['crm.update()', 'Stage: discovery call booked'],
    ],
    outcome: 'Call booked, tomorrow 4:00 PM',
  },
  {
    id: 'email', channel: 'email', client: 'The Santos Group', who: 'Maria, AI front desk', sub: 'Listing-site inquiry: 2 bed condo, Brickell',
    msgs: [
      ['ai', "Hi Daniela, it's Maria with The Santos Group. The Brickell condo is still available. Want to see it this week?"],
    ],
    actions: [
      ['parse_inquiry()', 'Buyer lead · Brickell · 2 bed'],
      ['send_text()', 'Text sent within a minute'],
      ['schedule_call()', 'Follow-up call queued'],
      ['crm.write()', 'Conversation logged to CRM'],
    ],
    outcome: 'Maria follows up with a call',
  },
];

const inbox = [
  ['call', 'Inbound call', 'Health Plans of NC'],
  ['sms', 'Meta lead form', 'Chase Real Estate'],
  ['email', 'Listing inquiry', 'The Santos Group'],
  ['dm', 'Instagram DM', 'Knight Law Group'],
  ['chat', 'Website chat', 'Health Plans of NC'],
];

export function agentConsole() {
  const scene = (s, i) => `
      <div class="cx-scene" data-cx="${s.id}"${i ? ' hidden' : ''}>
        <div class="cx-conv">
          <div class="cx-conv__head">
            <span class="cx-ch cx-ch--${s.channel}">${ICON[s.channel]}</span>
            <div><p class="cx-conv__who">${esc(s.who)}</p><p class="cx-conv__sub">${esc(s.client)} · ${esc(s.sub)}</p></div>
            ${s.channel === 'call' ? '<span class="cx-wave" aria-hidden="true">' + '<i></i>'.repeat(14) + '</span>' : ''}
          </div>
          <ol class="cx-msgs">
            ${s.msgs.map(([who, t]) => `<li class="cx-msg cx-msg--${who}" data-step><span>${esc(t)}</span></li>`).join('\n            ')}
          </ol>
        </div>
        <div class="cx-side">
          <p class="cx-side__label mono">Agent actions</p>
          <ol class="cx-acts">
            ${s.actions.map(([fn, out]) => `<li class="cx-act" data-step><span class="cx-act__tick">${ICON.check}</span><code>${esc(fn)}</code><span>${esc(out)}</span></li>`).join('\n            ')}
          </ol>
          <p class="cx-outcome" data-step>${ICON.check}${esc(s.outcome)}</p>
        </div>
      </div>`;
  return `<div class="cx" data-console aria-label="Agent console replaying three real client conversations: an inbound call, an SMS lead and an email inquiry, each ending in a booking" role="img">
    <div class="cx-bar">
      <span class="cx-dots" aria-hidden="true"><i></i><i></i><i></i></span>
      <span class="cx-bar__title">Impleko agent console</span>
      <span class="cx-live"><span class="cx-live__dot" aria-hidden="true"></span>Agents live on 5 channels</span>
    </div>
    <div class="cx-body">
      <ul class="cx-inbox">
        ${inbox.map(([ch, what, who], i) => `<li class="cx-row${i === 0 ? ' is-on' : ''}" data-row="${ch}"><span class="cx-ch cx-ch--${ch}">${ICON[ch]}</span><span class="cx-row__t"><b>${esc(what)}</b><small>${esc(who)}</small></span><span class="cx-row__s mono">${['live', 'replied', 'booked', 'queued', 'answered'][i]}</span></li>`).join('\n        ')}
      </ul>
      ${SCENES.map(scene).join('')}
    </div>
    <button class="loop-btn" type="button" data-loop-toggle aria-label="Pause the console">${ICON.pause}</button>
  </div>`;
}

/* ---------- card fragments (each a finished picture; site.js replays them) ---------- */

export function voiceCard() {
  return `<div class="fx-call" data-loop role="img" aria-label="A voice agent named Hannah answering a caller and booking a consultation">
    <div class="fx-call__top"><span class="cx-ch cx-ch--call">${ICON.call}</span><b>Hannah</b><span class="mono muted">00:41</span></div>
    <span class="cx-wave cx-wave--lg" aria-hidden="true">${'<i></i>'.repeat(22)}</span>
    <ol class="fx-lines">
      <li data-step><span class="mono">caller</span>I filled in your form a minute ago.</li>
      <li data-step><span class="mono">agent</span>Thanks for calling back so fast. What would you like help with?</li>
      <li data-step class="fx-tag">${ICON.check}Consultation booked · Tue 9:15</li>
    </ol>
  </div>`;
}

export function smsCard() {
  return `<div class="fx-sms" data-loop role="img" aria-label="A WhatsApp setter agent qualifying a lead and offering a booking">
    <div class="fx-sms__head"><span class="cx-ch cx-ch--sms">${ICON.sms}</span><b>WhatsApp · setter agent</b></div>
    <ol class="fx-bubbles">
      <li class="cx-msg cx-msg--lead" data-step><span>Saw your ad. Still taking clients in January?</span></li>
      <li class="cx-msg cx-msg--ai" data-step><span>Yes. Is this for your own home or a rental?</span></li>
      <li class="cx-msg cx-msg--lead" data-step><span>Rental, 3 units</span></li>
      <li class="cx-msg cx-msg--ai" data-step><span>I can book you Thursday at 4:00 with the team. Shall I?</span></li>
    </ol>
  </div>`;
}

export function pipelineCard() {
  const cols = [['New', 3], ['Qualified', 2], ['Booked', 2], ['Showed', 1]];
  return `<div class="fx-pipe" data-loop role="img" aria-label="A CRM pipeline where a deal moves from Qualified to Booked">
    ${cols.map(([c, n], i) => `<div class="fx-pipe__col"><p class="mono">${c}</p>${Array.from({ length: n }, (_, j) => `<span class="fx-pipe__card${i === 1 && j === 0 ? ' fx-pipe__card--move' : ''}"><i></i><i></i></span>`).join('')}</div>`).join('')}
    <p class="fx-pipe__note" data-step>${ICON.check}Stage moved on booking · note written</p>
  </div>`;
}

export function ragCard() {
  return `<div class="fx-rag" data-loop role="img" aria-label="A support agent answering a plan question and citing its source">
    <p class="fx-rag__q" data-step>Does the Silver plan cover my current cardiologist?</p>
    <p class="fx-rag__a" data-step>If she is in the plan's network, yes. Want me to check her name and book a call with an agent?</p>
    <p class="fx-rag__src" data-step><span class="mono">source</span>Plan guide, page 14</p>
  </div>`;
}

export function irCard() {
  const rows = [
    ['call', 'Voice', 'Answered on the first ring', 'booked'],
    ['sms', 'SMS', 'First reply inside a minute', 'replied'],
    ['dm', 'WhatsApp and DMs', 'Same agent, same rules', 'qualified'],
    ['chat', 'Follow-up', 'No-shows and cold leads chased', 'rebooked'],
  ];
  return `<div class="fx-ir" data-loop role="img" aria-label="InstantReply.ai answering on four channels: voice, SMS, WhatsApp and DMs, and follow-up">
    <div class="fx-ir__head"><b>InstantReply.ai</b><span class="cx-live"><span class="cx-live__dot" aria-hidden="true"></span>On your number</span></div>
    <ol class="fx-ir__rows">
      ${rows.map(([ch, n, t, s]) => `<li data-step><span class="cx-ch cx-ch--${ch}">${ICON[ch]}</span><span class="fx-ir__t"><b>${n}</b><small>${t}</small></span><span class="fx-ir__s mono">${s}</span></li>`).join('\n      ')}
    </ol>
  </div>`;
}

/* a case-study card: logo, title and summary at the top; the headline result and the channels pinned to the foot */
export function caseCard(w, { span = 4, industry = false } = {}) {
  const head = w.logo ? `<img class="case-card__logo" src="${w.logo}" alt="${esc(w.client)}" loading="lazy" height="32">` : `<p class="case-card__client">${esc(w.client)}</p>`;
  const result = w.results?.[0];
  return `<article class="card case-card span-${span}">
        <div class="case-card__top">
          <a class="card__link" href="/work/${w.slug}/">${head}<h3>${esc(w.title)}</h3></a>
          <p class="case-card__sum">${esc(w.summary)}</p>
        </div>
        <div class="case-card__foot">
          ${result ? `<p class="case-card__label mono">Result</p><p class="case-card__result">${esc(result)}</p>` : ''}
          <div class="case-card__meta"><span class="case-card__ch mono">${industry ? `${esc(w.industry)} · ` : ''}${w.channels.join(' · ')}</span><span class="case-card__go" aria-hidden="true"><svg viewBox="0 0 16 16" width="14" height="14"><path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></span></div>
        </div>
      </article>`;
}

/* ---------------------------------------------------------------------------------------------
   The hero: a replica of the InstantReply.ai inbox (the real product's layout), with invented
   contacts and an invented client, so no real customer data shows. site.js replays the thread.
   --------------------------------------------------------------------------------------------- */
const I = {
  grid: '<path d="M3 3h4v4H3zM9 3h4v4H9zM3 9h4v4H3zM9 9h4v4H9z"/>',
  inbox: '<path d="M2.5 3.5h11v9h-11z"/><path d="M5 7h6M5 9.5h4"/>',
  users: '<circle cx="6" cy="5.5" r="2.2"/><path d="M2.5 13c.4-2.2 1.8-3.3 3.5-3.3S9.1 10.8 9.5 13"/><path d="M10.5 3.6a2.2 2.2 0 0 1 0 4.2M12 9.9c.9.5 1.4 1.5 1.6 3.1"/>',
  pipe: '<path d="M2.5 3h11v10h-11z"/><path d="M6 3v10M10 3v6"/>',
  cal: '<path d="M2.5 3.5h11v10h-11zM2.5 6.5h11M5.5 2v3M10.5 2v3"/><path d="m6 10 1.4 1.3L10 8.8"/>',
  tasks: '<path d="m2.5 4 1 1 2-2M2.5 9l1 1 2-2M8 4.5h5.5M8 9.5h5.5M2.5 13h11"/>',
  mega: '<path d="M2.5 6.5v3l7 3v-9zM9.5 4.5l3-1.5v10l-3-1.5"/>',
  flow: '<rect x="2" y="2.5" width="4.5" height="4" rx="1"/><rect x="9.5" y="9.5" width="4.5" height="4" rx="1"/><path d="M4.2 6.5v4.5h5.3"/>',
  bot: '<rect x="3" y="5" width="10" height="7.5" rx="2"/><path d="M8 2.5V5M6 8.5h.01M10 8.5h.01M6.5 10.5h3"/>',
  gear: '<circle cx="8" cy="8" r="2.2"/><path d="M8 1.8v2M8 12.2v2M1.8 8h2M12.2 8h2M3.6 3.6l1.4 1.4M11 11l1.4 1.4M3.6 12.4 5 11M11 5l1.4-1.4"/>',
  search: '<circle cx="7" cy="7" r="4.3"/><path d="m10.3 10.3 3.2 3.2"/>',
  filter: '<path d="M2.5 4h11M4.5 8h7M6.5 12h3"/>',
  user: '<circle cx="8" cy="5.5" r="2.6"/><path d="M3 14c.5-2.8 2.5-4.3 5-4.3s4.5 1.5 5 4.3"/>',
  phone: '<path d="M5.2 2.5 3.4 2.6c-.6.1-1 .6-.9 1.2.5 5 4.5 9 9.5 9.6.6 0 1.1-.3 1.2-.9l.1-1.8-2.6-1.1-1.3 1.3c-1.6-.8-2.9-2.1-3.7-3.7L7 5.8z"/>',
  wa: '<path d="M3 13l.8-2.6A5.4 5.4 0 1 1 6 12.4z"/><path d="M6.2 6.2c.2 1.6 1.9 3.3 3.6 3.6l.8-.8"/>',
  ig: '<rect x="2.5" y="2.5" width="11" height="11" rx="3.2"/><circle cx="8" cy="8" r="2.6"/>',
  mail: '<rect x="2" y="3.5" width="12" height="9" rx="1.5"/><path d="m2.5 4.5 5.5 4 5.5-4"/>',
  sms: '<path d="M2.5 3.5h11v7h-6l-3 2.5v-2.5h-2z"/>',
  mic: '<rect x="6" y="2" width="4" height="7.5" rx="2"/><path d="M3.8 8a4.2 4.2 0 0 0 8.4 0M8 12.2V14"/>',
  send: '<path d="m2.5 8 11-5.5-3.5 11-2.5-4.5z"/>',
  dl: '<path d="M8 2.5v8M4.8 7.5 8 10.7l3.2-3.2M2.5 13.5h11"/>',
  plus: '<path d="M8 3v10M3 8h10"/>',
  dots: '<path d="M3.5 8h.01M8 8h.01M12.5 8h.01"/>',
  panel: '<rect x="2.5" y="2.5" width="11" height="11" rx="1.5"/><path d="M9.5 2.5v11"/>',
  spark: '<path d="M8 2.5 9.2 6.8 13.5 8 9.2 9.2 8 13.5 6.8 9.2 2.5 8 6.8 6.8z"/>',
  img: '<rect x="2.5" y="3" width="11" height="10" rx="1.5"/><circle cx="6" cy="6.5" r="1.2"/><path d="m3 12 3.5-3.5 2.5 2.5 1.5-1.5 3 2.5"/>',
  chev: '<path d="m4.5 6.5 3.5 3.5 3.5-3.5"/>',
  bolt: '<path d="M9 2 3.5 9H8l-1 5 5.5-7H8z"/>',
};
const ic = (n, c = '') => `<svg class="ib-ic ${c}" viewBox="0 0 16 16" aria-hidden="true">${I[n]}</svg>`;

export function inboxMock() {
  const nav = [['grid', 'Overview'], ['inbox', 'Inbox', 2], 0, ['users', 'Contacts'], ['pipe', 'Pipeline'], ['cal', 'Appointments'], ['tasks', 'Tasks'], 1, ['mega', 'Campaigns'], ['flow', 'Workflows'], ['bot', 'AI agents'], 2, ['gear', 'Settings']];
  const heads = ['Leads and sales', 'Outreach', 'Workspace'];
  const side = nav.map(n => typeof n === 'number'
    ? `<p class="ib-side__h">${heads[n]}</p>`
    : `<span class="ib-side__i${n[1] === 'Inbox' ? ' is-on' : ''}">${ic(n[0])}${n[1]}${n[2] ? `<b>${n[2]}</b>` : ''}</span>`).join('');
  const list = [
    ['JH', 'Jordan Hayes', 'Riley', '11:43 PM', 'sms', "You're booked for Thursday at 10:00 AM with Mike.", 0, true],
    ['PN', 'Priya Nair', 'Call', '11:20 PM', 'phone', 'Missed call, texted back in 4 s, booked for Fri', 0],
    ['ER', 'Elena Ruiz', 'Riley', '9:31 PM', 'wa', 'Can the tile crew start Saturday instead?', 1],
    ['MB', 'Marcus Bell', 'Riley', '8:05 PM', 'mail', 'Invoice #1042 paid, receipt and warranty sent', 0],
    ['TB', 'Tom Becker', 'Riley', '6:47 PM', 'mail', 'Change order signed, schedule updated', 0],
    ['AK', 'Aisha Khan', 'Riley', '5:12 PM', 'ig', 'Review request sent after the job ★★★★★', 0],
    ['SO', 'Sam Ortiz', 'Riley', 'Yesterday', 'sms', 'Follow-up 3 of 3: still planning the bath remodel?', 2],
  ].map(([ini, name, tag, t, ch, prev, unread, on]) => `<div class="ib-row${on ? ' is-on' : ''}${unread ? ' is-unread' : ''}">
          <span class="ib-av">${ini}</span>
          <span class="ib-row__b"><span class="ib-row__t"><b>${name}</b><em>${tag}</em><time>${t}</time></span>
          <span class="ib-row__p">${ic(ch)}<span>${esc(prev)}</span>${unread ? `<i>${unread}</i>` : ''}</span></span>
        </div>`).join('');
  const ai = (txt, t) => `<div class="ib-msg ib-msg--ai" data-step="ai"><p>${txt}</p><span class="ib-meta">${ic('bot')}Riley · ${t} · ${ic('spark')}AI</span></div>`;
  const them = (txt, t) => `<div class="ib-msg ib-msg--in" data-step="in"><p>${txt}</p><span class="ib-meta">${t}</span></div>`;
  const ev = (txt, k = '') => `<div class="ib-ev${k ? ` ib-ev--${k}` : ''}" data-step="ev">${k === 'ok' ? ic('bolt') : ''}${txt}</div>`;
  const thread = [
    `<div class="ib-day" data-step="ev">Today</div>`,
    ev('New lead from Google Ads form · Kitchen remodel'),
    ai('Hi Jordan, this is Riley with Northline Remodeling. Thanks for reaching out! Is this for the kitchen, and roughly how big is the space?', '11:41 PM'),
    them('Yes, kitchen. About 12x14. New cabinets, quartz counters, maybe move the sink', '11:41 PM'),
    ai('Great project. Kitchens that size with new cabinets and quartz usually land between <b>$38k and $52k</b>. Moving the sink adds plumbing we price on site. Could you send 2–3 photos of the current kitchen?', '11:42 PM'),
    `<div class="ib-msg ib-msg--in ib-msg--photos" data-step="in"><span class="ib-ph"></span><span class="ib-ph ib-ph--b"></span><span class="ib-ph ib-ph--c"></span><span class="ib-meta">${ic('img')}3 photos · 11:42 PM</span></div>`,
    ev('Photos saved to the job file in the CRM', 'ok'),
    ai('Thanks, these help. Our designer Mike can come out <b>Thu 10:00 AM</b> or <b>Fri 2:30 PM</b> for a free on-site estimate. Which works better?', '11:42 PM'),
    them('Thursday at 10 works', '11:43 PM'),
    ai("You're booked for Thursday at 10:00 AM with Mike. Calendar invite sent, and I'll text you a reminder the day before. Anything else I can help with tonight?", '11:43 PM'),
    ev('Estimate booked · Thu 10:00 AM · Google Calendar', 'ok'),
    ev('Opportunity moved to Estimate booked by the AI', 'ok'),
    ev('Assigned to Mike Alvarez · reminder set for Wed 6:00 PM', 'ok'),
  ].join('\n          ');
  return `<div class="ib" data-inbox role="img" aria-label="The InstantReply.ai inbox: an AI agent named Riley texts a new kitchen remodel lead at 11:41 PM, quotes a price range, collects photos, books an on-site estimate, and updates the calendar and CRM on its own.">
  <aside class="ib-side" aria-hidden="true">
    <div class="ib-side__logo"><span>InstantReply<i>.ai</i></span>${ic('panel')}</div>
    <div class="ib-side__ws"><span class="ib-side__ws-av">N</span><span><b>Northline Remodeling</b><small>CLIENT</small></span>${ic('chev')}</div>
    ${side}
  </aside>
  <div class="ib-main" aria-hidden="true">
    <header class="ib-top"><b>Inbox</b><span class="ib-top__a">${ic('dl')}Export</span><span class="ib-top__btn">${ic('plus')}New message</span></header>
    <div class="ib-body">
      <div class="ib-list">
        <div class="ib-search">${ic('search')}<span>Search conversations</span>${ic('filter')}</div>
        <div class="ib-chips"><span class="is-on">All</span><span>Needs a person <i>1</i></span><span>Unread <i class="b">3</i></span></div>
        ${list}
      </div>
      <div class="ib-thread">
        <div class="ib-th-head">
          <span class="ib-av">JH</span>
          <span class="ib-th-who"><b>Jordan Hayes</b><small>(512) 555-0148 · Northline Remodeling · answered by Riley</small></span>
          <span class="ib-pill ib-pill--ai"><span class="ib-dot"></span>AI on${ic('chev')}</span>
          <span class="ib-pill">${ic('user')}Mike Alvarez${ic('chev')}</span>
        </div>
        <div class="ib-th-scroll">
          ${thread}
          <div class="ib-typing" aria-hidden="true"><span></span><span></span><span></span></div>
        </div>
        <div class="ib-compose"><span class="ib-compose__in">Write a reply<span>${ic('mic')}</span></span><span class="ib-send">${ic('send')}Send</span></div>
        <p class="ib-compose__foot"><span>From Northline Remodeling, (512) 555-0100</span><span>AI is on for this number</span></p>
      </div>
    </div>
  </div>
</div>`;
}

// A working replica of the InstantReply.ai agent editor (Persona and questions), for the process section.
// Invented business and numbers, the same client as the hero inbox.
export function agentMock() {
  const nav = [['grid', 'Overview'], ['inbox', 'Inbox', 2], 0, ['users', 'Contacts'], ['pipe', 'Pipeline'], ['cal', 'Appointments'], ['tasks', 'Tasks'], 1, ['mega', 'Campaigns'], ['flow', 'Workflows'], ['bot', 'AI agents'], 2, ['gear', 'Settings']];
  const heads = ['Leads and sales', 'Outreach', 'Workspace'];
  const side = nav.map(n => typeof n === 'number'
    ? `<p class="ib-side__h">${heads[n]}</p>`
    : `<span class="ib-side__i${n[1] === 'AI agents' ? ' is-on' : ''}">${ic(n[0])}${n[1]}${n[2] ? `<b>${n[2]}</b>` : ''}</span>`).join('');
  const tabs = ['Persona and questions', 'What it knows', 'Handoffs', 'Follow-ups', 'Booking', 'Phone line', 'Tools']
    .map((t, i) => `<span class="ag-tab${i ? '' : ' is-on'}">${t}</span>`).join('');
  const qs = [['What is the project: kitchen, bath or full remodel?', 98], ['Roughly how big is the space?', 91], ['When are you hoping to start?', 84], ['Do you have a budget range in mind?', 72]]
    .map(([q, p], i) => `<div class="ag-q"><span class="ag-q__n">${i + 1}</span><span class="ag-q__t">${q}</span><span class="ag-q__p"><i style="--p:${p}%;--d:${i * 120}ms"></i>${p}%</span></div>`).join('');
  const stages = ['Greet', 'Qualify', 'Quote a range', 'Collect photos', 'Book estimate']
    .map((s, i) => `<span class="ag-st" style="--i:${i}"><em>${i + 1}</em>${s}</span>`).join('<span class="ag-st__ar">›</span>');
  const tools = [['cal', 'Check_Calendar_Availability', 'Google Calendar'], ['cal', 'Book_Appointment', 'Google Calendar'], ['pipe', 'Update_Opportunity', 'CRM'], ['img', 'Save_Photos_To_Job', 'CRM'], ['phone', 'Transfer_To_Mike', 'Phone line']]
    .map(([i, n, w]) => `<div class="ag-tool">${ic(i)}<code>${n}</code><small>${w}</small><span class="ag-on"></span></div>`).join('');
  return `<div class="ag-fit" data-fit="1000x750"><div class="ib ag" role="img" aria-label="The InstantReply.ai agent editor for Riley, a Northline Remodeling agent live on the main line: the questions it asks with answer rates, its five conversation stages and the calendar, CRM and phone tools it can use.">
  <aside class="ib-side" aria-hidden="true">
    <div class="ib-side__logo"><span>InstantReply<i>.ai</i></span>${ic('panel')}</div>
    <div class="ib-side__ws"><span class="ib-side__ws-av">N</span><span><b>Northline Remodeling</b><small>CLIENT</small></span>${ic('chev')}</div>
    ${side}
  </aside>
  <div class="ag-main" aria-hidden="true">
    <header class="ag-head">
      <div>
        <p class="ag-crumb">AI agents <span>›</span></p>
        <h4 class="ag-name">Riley</h4>
        <p class="ag-sub">Northline Remodeling's AI assistant, answering the main line and every web lead.</p>
        <p class="ag-status"><span class="ag-live"><i></i>Live on (512) 555-0100</span><span>Version 7 published 2 days ago · No unpublished changes</span></p>
      </div>
      <div class="ag-acts"><span class="ag-btn ag-btn--hot">${ic('spark')}Test</span><span class="ag-btn">${ic('flow')}Versions</span><span class="ag-btn ag-btn--off">${ic('send')}Publish</span></div>
    </header>
    <nav class="ag-tabs">${tabs}</nav>
    <div class="ag-body">
      <div class="ag-col">
        <section class="ag-card">
          <h5>Who Riley is</h5>
          <div class="ag-fields">
            <label><small>Name leads see</small><span class="ag-in">Riley</span></label>
            <label><small>What it does</small><span class="ag-in">Answers calls, texts and web leads, quotes ranges, books estimates.</span><em>Only your team sees this.</em></label>
          </div>
        </section>
        <section class="ag-card">
          <h5>Questions it asks <small>One at a time, skipping what it already knows.</small><span class="ag-link">Edit questions</span></h5>
          ${qs}
          <p class="ag-foot">Answered, out of the 214 leads Riley texted in the last 30 days.</p>
        </section>
      </div>
      <div class="ag-col">
        <section class="ag-card">
          <h5>Conversation stages <small>The steps a conversation moves through.</small></h5>
          <div class="ag-stages">${stages}</div>
          <span class="ag-btn ag-btn--sm">${ic('flow')}Open the flow editor</span>
        </section>
        <section class="ag-card">
          <h5>Tools it can use <small>5 connected</small></h5>
          ${tools}
        </section>
        <section class="ag-card ag-card--row"><span>${ic('chev')}<b>Full instructions</b> For advanced edits.</span><span class="ag-lock">Only Impleko</span></section>
      </div>
    </div>
  </div>
</div></div>`;
}

// The InstantReply.ai flow picker (Persona and questions › flows), for process step 4.
export function agentFlowMock() {
  const nav = [['grid', 'Overview'], ['inbox', 'Inbox', 2], 0, ['users', 'Contacts'], ['pipe', 'Pipeline'], ['cal', 'Appointments'], ['tasks', 'Tasks'], 1, ['mega', 'Campaigns'], ['flow', 'Workflows'], ['bot', 'AI agents'], 2, ['gear', 'Settings']];
  const heads = ['Leads and sales', 'Outreach', 'Workspace'];
  const side = nav.map(n => typeof n === 'number'
    ? `<p class="ib-side__h">${heads[n]}</p>`
    : `<span class="ib-side__i${n[1] === 'AI agents' ? ' is-on' : ''}">${ic(n[0])}${n[1]}${n[2] ? `<b>${n[2]}</b>` : ''}</span>`).join('');
  const tabs = ['Persona and questions', 'What it knows', 'Handoffs', 'Follow-ups', 'Booking', 'Phone line', 'Tools']
    .map((t, i) => `<span class="ag-tab${i ? '' : ' is-on'}">${t}</span>`).join('');
  const flows = [
    ['Greeting to estimate booked', 'The full process: welcome a new lead, understand the job, handle questions and get a time in the diary.', 'Inbound leads you want on site · 7 stages', 'Running', 'run'],
    ['Qualify and hand to the team', 'Works out whether a lead is worth a person’s time, then hands the good ones over instead of booking.', 'Teams who want to talk to leads themselves · 5 stages'],
    ['Reactivate old leads', 'Restarts a cold conversation gently, finds out what changed and books the ones who are ready.', 'A database of leads that went quiet · 6 stages', 'Next up', 'next'],
    ['Simple three step', 'Greeting, qualification, booking. A spine to build your own process on.', 'Starting from something small · 4 stages'],
  ].map(([t, d, m, tag, k]) => `<div class="fl-card${k ? ` fl-card--${k}` : ''}"><h5>${ic('spark')}${t}${tag ? `<span class="fl-tag">${tag}</span>` : ''}</h5><p>${d}</p><small>${m}</small></div>`).join('');
  return `<div class="ag-fit" data-fit="1000x750"><div class="ib ag" role="img" aria-label="The InstantReply.ai flow picker for Riley: the weekly review shows 214 leads, 61 estimates booked and 3 handoffs to check; the booking flow is running and Reactivate old leads is queued as the next automation.">
  <aside class="ib-side" aria-hidden="true">
    <div class="ib-side__logo"><span>InstantReply<i>.ai</i></span>${ic('panel')}</div>
    <div class="ib-side__ws"><span class="ib-side__ws-av">N</span><span><b>Northline Remodeling</b><small>CLIENT</small></span>${ic('chev')}</div>
    ${side}
  </aside>
  <div class="ag-main" aria-hidden="true">
    <header class="ag-head">
      <div>
        <p class="ag-crumb">AI agents <span>›</span></p>
        <h4 class="ag-name">Riley</h4>
        <p class="ag-sub">Northline Remodeling's AI assistant, answering the main line and every web lead.</p>
        <p class="ag-status"><span class="ag-live"><i></i>Live on (512) 555-0100</span><span>Version 9 published today · No unpublished changes</span></p>
      </div>
      <div class="ag-acts"><span class="ag-btn">${ic('spark')}Test</span><span class="ag-btn">${ic('flow')}Versions</span><span class="ag-btn ag-btn--off">${ic('send')}Publish</span></div>
    </header>
    <nav class="ag-tabs">${tabs}</nav>
    <div class="fl-body">
      <p class="fl-back">← Back to Persona and questions</p>
      <section class="fl-review">
        <span class="fl-review__h">${ic('tasks')}<b>Weekly review</b> Week 6</span>
        <span><b>214</b> leads handled</span><span><b>61</b> estimates booked</span><span><b>3</b> handoffs to check</span><span class="fl-ok">0 failed replies</span>
      </section>
      <section class="fl-how">
        <h5>${ic('spark')}How a flow works</h5>
        <p>Each card is one stage: a name, what that part is for, and the instructions that apply while the conversation sits there. Every conversation is in exactly one stage at a time, shown as a tag in the inbox.</p>
        <p>The arrows are the moves the agent may make. It cannot jump somewhere you did not draw, and a rule on a stage beats the agent's own judgement.</p>
      </section>
      <p class="fl-lbl">Start from a ready-made flow</p>
      <div class="fl-grid">${flows}</div>
      <span class="ag-btn fl-own">${ic('plus')}Or build my own</span>
    </div>
  </div>
</div></div>`;
}
