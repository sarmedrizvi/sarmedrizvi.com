// One product visual per platform page: a small, working-looking view of what we build on that platform,
// drawn in HTML with the platform's real logo and the logos of the tools it connects to.
// All names, numbers and messages are invented (no client data).
import { logo, logoTile } from '../logos.mjs';

export const pfKey = slug => ({ 'retell-ai': 'retell' }[slug] || slug);

const win = (key, title, sub, body, cls = '', right = '') => `<div class="pv pv--${cls}" aria-hidden="true">
  <div class="pv__bar"><span class="pv__dots"><i></i><i></i><i></i></span>${logo(key, 'pv__app')}<span class="pv__title"><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</span>${right}</div>
  <div class="pv__body">${body}</div>
</div>`;
const chk = '<svg viewBox="0 0 16 16" class="pv-ic"><path d="m3.5 8.5 3 3 6-7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const V = {
  claude: () => win('claude', 'Northline ops', 'Claude project · 3 connectors', `
    <div class="cl-conn">${['hubspot', 'googlecalendar', 'gmail'].map(k => `<span>${logo(k)}</span>`).join('')}<em>MCP connected</em></div>
    <div class="cl-msg cl-msg--me">Which quotes from last week haven't been followed up, and who's free to call them tomorrow?</div>
    <div class="cl-msg cl-msg--ai">
      <span class="cl-tool" style="--d:0s">${logo('hubspot')}Searched HubSpot deals · stage “Quote sent”</span>
      <span class="cl-tool" style="--d:.9s">${logo('gmail')}Checked replies in the sales inbox</span>
      <span class="cl-tool" style="--d:1.8s">${logo('googlecalendar')}Read tomorrow's team calendar</span>
      <p class="cl-ans">Four quotes have no reply and no follow-up: <b>Hendricks</b>, <b>Ortiz</b>, <b>Lam</b> and <b>Becker</b> ($212k in total). Mike is free 9–11 and Teodora after 2. I drafted a call list and four follow-up emails for you to approve.</p>
    </div>
    <div class="cl-input">Reply to Claude…<span>${logo('claude')}</span></div>`, 'claude'),

  gohighlevel: () => win('gohighlevel', 'Workflows', 'Speed to lead · Kitchen quotes', `
    <div class="gh-flow">
      <div class="gh-node gh-node--trig"><span class="gh-k">Trigger</span><b>Form submitted</b><small>Kitchen remodel quote</small></div>
      <i class="gh-line"></i>
      <div class="gh-node">${logo('retell')}<span class="gh-k">Action</span><b>AI voice call within 60 s</b><small>Agent: Riley</small></div>
      <i class="gh-line"></i>
      <div class="gh-node gh-node--if"><span class="gh-k">If / else</span><b>Appointment booked?</b></div>
      <div class="gh-split"><i></i><i></i></div>
      <div class="gh-row">
        <div class="gh-node gh-node--yes"><span class="gh-k">Yes</span><b>Move to “Estimate booked”</b><small>Notify Mike</small></div>
        <div class="gh-node gh-node--no"><span class="gh-k">No</span><b>SMS follow-up</b><small>Wait 10 min, then text</small></div>
      </div>
    </div>`, 'ghl', '<span class="pv__pill pv__pill--on">Published</span>'),

  n8n: () => win('n8n', 'Lead triage', 'Workflow · last run 2 min ago', `
    <div class="n8-canvas">
      <div class="n8-node" style="--x:2%;--y:38%"><span class="n8-ic n8-ic--hook">⚡</span><b>Webhook</b><small>New lead</small><i class="n8-ok">${chk}</i></div>
      <div class="n8-node n8-node--agent" style="--x:28%;--y:30%"><span class="n8-ic">${logo('claude')}</span><b>AI Agent</b><small>Classify + route</small><i class="n8-ok">${chk}</i></div>
      <div class="n8-sub" style="--x:24%;--y:76%">${logo('claude')}<small>Model</small></div>
      <div class="n8-sub" style="--x:38%;--y:76%">${logo('postgresql')}<small>Memory</small></div>
      <div class="n8-sub" style="--x:52%;--y:76%">${logo('googlecalendar')}<small>Tool</small></div>
      <div class="n8-node" style="--x:56%;--y:38%"><span class="n8-ic n8-ic--sw">⇄</span><b>Switch</b><small>3 routes</small><i class="n8-ok">${chk}</i></div>
      <div class="n8-node n8-node--sm" style="--x:80%;--y:10%"><span class="n8-ic">${logo('hubspot')}</span><b>HubSpot</b><small>Create deal</small></div>
      <div class="n8-node n8-node--sm" style="--x:80%;--y:42%"><span class="n8-ic">${logo('slack')}</span><b>Slack</b><small>Alert sales</small></div>
      <div class="n8-node n8-node--sm" style="--x:80%;--y:74%"><span class="n8-ic">${logo('gmail')}</span><b>Gmail</b><small>Reply</small></div>
      <svg class="n8-wires" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M18 47 C 23 47, 23 47, 28 47"/><path d="M46 47 C 51 47, 51 47, 56 47"/><path d="M72 47 C 76 47, 76 19, 80 19"/><path d="M72 47 L80 51"/><path d="M72 47 C 76 47, 76 83, 80 83"/><path class="n8-dash" d="M30 64 L29 76 M37 64 L43 76 M44 64 L57 76"/></svg>
    </div>
    <div class="n8-foot"><span class="n8-run">${chk} Succeeded in 3.4 s</span><span>214 executions today</span></div>`, 'n8n'),

  retell: () => win('retell', 'Riley · Inbound receptionist', 'Live call · (512) 555-0148', `
    <div class="rt-top"><span class="rt-live"><i></i>01:42</span><div class="rt-wave">${Array.from({ length: 28 }, (_, i) => `<i style="--i:${i}"></i>`).join('')}</div></div>
    <div class="rt-stages">${['Greeting', 'Qualify', 'Book', 'Wrap up'].map((s, i) => `<span class="${i < 2 ? 'is-done' : i === 2 ? 'is-on' : ''}">${s}</span>`).join('')}</div>
    <div class="rt-lines">
      <p class="rt-l rt-l--user"><b>Caller</b>Do you have anything Thursday afternoon? It's for a kitchen estimate.</p>
      <p class="rt-l rt-l--fn">${logo('googlecalendar')}check_availability · Thu → <b>2 slots</b></p>
      <p class="rt-l rt-l--agent"><b>Riley</b>I have 1:30 or 3:00 on Thursday. Which works better?</p>
      <p class="rt-l rt-l--user"><b>Caller</b>Three is great.</p>
      <p class="rt-l rt-l--fn rt-l--ok">${logo('gohighlevel')}book_appointment · Thu 3:00 PM ${chk}</p>
    </div>`, 'retell'),

  vapi: () => win('vapi', 'Bilingual booking line', 'Assistant · EN / FR', `
    <div class="vp-stats"><div><small>Calls today</small><b>46</b></div><div><small>Avg. latency</small><b>780<em>ms</em></b></div><div><small>Booked</small><b>31</b></div></div>
    <div class="vp-call">
      <div class="vp-head"><span class="vp-flag">FR</span><b>+33 6 •• •• 21 48</b><span class="vp-st"><i></i>In progress</span></div>
      <p class="vp-l"><b>Caller</b>Bonjour, je voudrais une voiture pour Roissy demain à 7h.</p>
      <p class="vp-l vp-l--ai"><b>Assistant</b>Bien sûr. Pour combien de passagers, et quel terminal ?</p>
      <div class="vp-tools"><span>${logo('openai')}model</span><span>${logo('deepgram')}transcriber</span><span>${logo('elevenlabs')}voice</span><span>${logo('twilio')}number</span></div>
      <p class="vp-fn">tool · create_booking({ pickup: "07:00", to: "CDG T2E", pax: 2 }) ${chk}</p>
    </div>`, 'vapi'),

  openai: () => win('openai', 'Inbox to CRM', 'OpenAI API · structured output', `
    <div class="oa-grid">
      <div class="oa-mail"><span class="oa-k">${logo('gmail')}Incoming email</span><p>Hi, we're a 3-location dental group in Tampa. Our front desk misses calls at lunch. Could someone call me Thursday? Budget is around $1,500 a month. – Dr. Ana Ruiz, 813-555-0192</p></div>
      <div class="oa-json"><span class="oa-k">${logo('openai')}Extracted</span>
<pre>{
  <i>"company"</i>: <s>"Ruiz Dental Group"</s>,
  <i>"locations"</i>: <u>3</u>,
  <i>"city"</i>: <s>"Tampa, FL"</s>,
  <i>"problem"</i>: <s>"missed calls at lunch"</s>,
  <i>"budget_monthly"</i>: <u>1500</u>,
  <i>"callback"</i>: <s>"Thursday"</s>,
  <i>"phone"</i>: <s>"813-555-0192"</s>,
  <i>"priority"</i>: <s>"high"</s>
}</pre></div>
    </div>
    <div class="oa-foot">${logo('hubspot')}Contact and deal created · ${logo('slack')}#sales notified</div>`, 'openai'),

  salesforce: () => win('salesforce', 'Lead', 'Sales Cloud', `
    <div class="sf-head"><span class="sf-av">MG</span><div><small>Lead</small><b>Maria Gonzalez</b></div><span class="sf-btn">Convert</span></div>
    <div class="sf-path">${['New', 'Contacted', 'Qualified', 'Retainer sent', 'Signed'].map((s, i) => `<span class="${i < 2 ? 'is-done' : i === 2 ? 'is-on' : ''}">${s}</span>`).join('')}</div>
    <div class="sf-cols">
      <dl class="sf-fields"><div><dt>Lead source</dt><dd>${logo('instagram')}Instagram DM</dd></div><div><dt>Vehicle</dt><dd>2024 SUV, 4 repair visits</dd></div><div><dt>Eligibility</dt><dd><span class="sf-tag">Likely eligible</span></dd></div><div><dt>Owner</dt><dd>Intake team</dd></div></dl>
      <div class="sf-act"><small>Activity</small>
        <p><span class="sf-dot sf-dot--call"></span><b>AI intake call · 6 min</b><em>Summary and answers saved</em></p>
        <p><span class="sf-dot"></span><b>Instagram conversation</b><em>12 messages, qualified</em></p>
        <p><span class="sf-dot sf-dot--task"></span><b>Task: send retainer</b><em>Due today</em></p>
      </div>
    </div>`, 'sf'),

  airtable: () => win('airtable', 'Operations', 'Inbound requests · Grid view', `
    <div class="at-tb"><span>Grid view</span><span>Filter</span><span>Group</span><span class="at-ai">✦ AI fields on</span></div>
    <table class="at-grid"><thead><tr><th>Request</th><th>Source</th><th>Status</th><th>AI summary</th></tr></thead><tbody>
      <tr><td>Roof leak, 2-storey</td><td>${logo('gmail')}Email</td><td><span class="at-p at-p--r">Urgent</span></td><td>Active leak, wants visit today</td></tr>
      <tr><td>Gutter quote</td><td>${logo('facebook')}Ad form</td><td><span class="at-p at-p--b">Quoted</span></td><td>3 sides, $1.2k, follow up Fri</td></tr>
      <tr><td>Skylight replacement</td><td>${logo('whatsapp')}WhatsApp</td><td><span class="at-p at-p--g">Booked</span></td><td>Visit Thu 10:00, photos saved</td></tr>
      <tr><td>Insurance claim help</td><td>${logo('googlesheets')}Web form</td><td><span class="at-p at-p--y">New</span></td><td class="at-gen"><span></span><span></span></td></tr>
    </tbody></table>`, 'at'),

  zapier: () => win('zapier', 'New ad lead → AI agent', 'Zap · 5 steps', `
    <ol class="zp-steps">
      <li><span class="zp-n">1</span>${logo('facebook')}<div><small>Trigger · Facebook Lead Ads</small><b>New lead</b></div></li>
      <li><span class="zp-n">2</span><span class="zp-f">⏷</span><div><small>Filter by Zapier</small><b>Only continue if service is “Kitchen”</b></div></li>
      <li><span class="zp-n">3</span>${logo('hubspot')}<div><small>Action · HubSpot</small><b>Create contact</b></div></li>
      <li><span class="zp-n">4</span>${logo('openai')}<div><small>Action · AI step</small><b>Write a first text in the lead's words</b></div></li>
      <li><span class="zp-n">5</span>${logo('slack')}<div><small>Action · Slack</small><b>Post to #sales</b></div></li>
    </ol>`, 'zp', '<span class="pv__pill pv__pill--on">On</span>'),

  twilio: () => win('twilio', 'Main line', '(512) 555-0100 · Voice and messaging', `
    <div class="tw-grid">
      <div class="tw-phone"><div class="tw-ph-head">(512) 555-0148</div>
        <p class="tw-b tw-b--in">Hi, do you do emergency plumbing on weekends?</p>
        <p class="tw-b tw-b--out">We do. I can have a plumber out today between 2 and 4. Want me to book it?</p>
        <p class="tw-b tw-b--in">Yes please</p>
        <p class="tw-b tw-b--out">Booked for 2–4 PM. You'll get a text when Dan is on the way.</p>
      </div>
      <div class="tw-log"><small>Call routing</small>
        <p><span class="tw-s tw-s--in"></span>Inbound call<em>10:42</em></p>
        <p><span class="tw-s"></span>${logo('vapi')}AI agent answered<em>0.8 s</em></p>
        <p><span class="tw-s"></span>Warm transfer to Dan<em>with summary</em></p>
        <p><span class="tw-s tw-s--ok"></span>Connected<em>3:12</em></p>
        <span class="tw-a2p">A2P 10DLC · Approved</span>
      </div>
    </div>`, 'tw'),
};

export function platformVisual(p) {
  const f = V[pfKey(p.slug)];
  return f ? f() : '';
}
export { logoTile };
