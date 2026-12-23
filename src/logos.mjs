// Real brand logos in /img/logos/ (Simple Icons, brand press pages and site icons; GoHighLevel's
// three-arrow mark redrawn as vector). Used nominatively to show the tools we build with.
const FILES = {
  claude: 'claude.svg', anthropic: 'anthropic.svg', openai: 'openai.svg', gemini: 'gemini.svg',
  retell: 'retell.svg', vapi: 'vapi.svg', livekit: 'livekit.svg', elevenlabs: 'elevenlabs.svg', deepgram: 'deepgram.svg', cartesia: 'cartesia.svg',
  twilio: 'twilio.svg', telnyx: 'telnyx.png', whatsapp: 'whatsapp.svg', instagram: 'instagram.svg', messenger: 'messenger.svg', facebook: 'facebook.svg',
  gohighlevel: 'gohighlevel.svg', salesforce: 'salesforce.svg', hubspot: 'hubspot.svg', pipedrive: 'pipedrive.png',
  n8n: 'n8n.svg', zapier: 'zapier.svg', airtable: 'airtable.svg', supabase: 'supabase.svg', pinecone: 'pinecone.png', langchain: 'langchain.svg',
  firebase: 'firebase.svg', mongodb: 'mongodb.svg', postgresql: 'postgresql.svg', stripe: 'stripe.svg', quickbooks: 'quickbooks.svg',
  caldotcom: 'caldotcom.svg', calendly: 'calendly.svg', googlecalendar: 'googlecalendar.svg', gmail: 'gmail.svg', googlesheets: 'googlesheets.svg', googledrive: 'googledrive.svg',
  slack: 'slack.svg', notion: 'notion.svg', apify: 'apify.svg',
};
const NAMES = { claude: 'Claude', openai: 'OpenAI', gohighlevel: 'GoHighLevel', retell: 'Retell AI', vapi: 'Vapi', twilio: 'Twilio', salesforce: 'Salesforce', n8n: 'n8n', zapier: 'Zapier', airtable: 'Airtable' };

// name fragments → logo keys, in order of appearance in a string like "Retell AI or Vapi"
const MATCH = [
  [/claude/i, 'claude'], [/openai|chatgpt/i, 'openai'], [/gemini/i, 'gemini'], [/retell/i, 'retell'], [/vapi/i, 'vapi'], [/livekit/i, 'livekit'],
  [/elevenlabs/i, 'elevenlabs'], [/deepgram/i, 'deepgram'], [/cartesia/i, 'cartesia'], [/twilio/i, 'twilio'], [/telnyx/i, 'telnyx'],
  [/whatsapp/i, 'whatsapp'], [/instagram/i, 'instagram'], [/messenger/i, 'messenger'], [/gohighlevel|\bghl\b/i, 'gohighlevel'],
  [/salesforce/i, 'salesforce'], [/hubspot/i, 'hubspot'], [/pipedrive/i, 'pipedrive'], [/n8n/i, 'n8n'], [/zapier/i, 'zapier'], [/airtable/i, 'airtable'],
  [/supabase/i, 'supabase'], [/pinecone/i, 'pinecone'], [/langchain/i, 'langchain'], [/firebase/i, 'firebase'], [/mongodb/i, 'mongodb'], [/postgres/i, 'postgresql'],
  [/stripe/i, 'stripe'], [/quickbooks/i, 'quickbooks'], [/cal\.com/i, 'caldotcom'], [/calendly/i, 'calendly'], [/google calendar/i, 'googlecalendar'],
  [/google workspace/i, 'googledrive'], [/slack/i, 'slack'], [/notion/i, 'notion'], [/apify/i, 'apify'],
];

export const logoKeys = text => {
  const hits = [];
  for (const [re, k] of MATCH) { const m = re.exec(text); if (m) hits.push([m.index, k]); }
  return hits.sort((a, b) => a[0] - b[0]).map(h => h[1]).filter((k, i, a) => a.indexOf(k) === i);
};

/** <img> for a logo key, or '' when we have none. Decorative by default (the name is always in the text). */
export const logo = (key, cls = '', alt = '') => FILES[key]
  ? `<img class="lg ${cls}" src="/img/logos/${FILES[key]}" alt="${alt}" width="28" height="28" loading="lazy" decoding="async">`
  : '';

/** A white tile holding the logo, the way app icons sit in a dock. */
export const logoTile = (key, cls = '') => FILES[key] ? `<span class="lg-tile ${cls}">${logo(key, '', NAMES[key] ? `${NAMES[key]} logo` : '')}</span>` : '';

/** The first logos named in a string, as a small overlapping cluster. */
export const logoCluster = (text, max = 3) => {
  const keys = logoKeys(text).slice(0, max);
  return keys.length ? `<span class="lg-cluster">${keys.map(k => `<span class="lg-tile lg-tile--sm">${logo(k)}</span>`).join('')}</span>` : '';
};
