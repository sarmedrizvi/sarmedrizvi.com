// Extra depth for the two core platforms: most Impleko clients run on GoHighLevel or Claude.
export const coreSlugs = ['gohighlevel', 'claude'];

export const core = {
  gohighlevel: {
    tag: 'Core platform',
    pitch: 'Most of our client builds run on GoHighLevel. We know where its AI agents shine, where they break, and how to connect what GHL cannot do on its own.',
    points: ['Voice AI and Conversation AI agents', 'Workflows, pipelines and calendars', 'Snapshots and white label for agencies', 'Retell AI, Vapi and n8n where GHL runs out'],
    audience: [
      ['Service businesses on GHL', 'Home services, clinics, law firms and real estate teams who want every call, text and form answered, qualified and booked inside the GHL account they already use.'],
      ['GoHighLevel agencies', 'Agencies that want AI agents and snapshots they can deploy for their clients, built and maintained by us under the agency\'s brand.'],
      ['Teams new to GHL', 'Businesses moving off spreadsheets or scattered tools who want GHL set up properly once, with the AI layer built in from day one.'],
    ],
    fixesTitle: 'GoHighLevel problems we fix most',
    fixes: [
      ['Leads that wait hours for a reply', 'A form or ad lead gets a call and a text within a minute, day or night, and the conversation is in GHL before anyone opens the app.'],
      ['Voice AI that books the wrong calendar', 'Native Voice AI books one calendar per agent. We route by service, location or staff member, and check outside systems mid-call when GHL cannot.'],
      ['Workflows that fire twice or loop', 'We trace triggers, remove duplicates and add guards so every contact gets each message once.'],
      ['Missed-call text-back that stops at one text', 'The text turns into a real conversation that answers questions, qualifies and books, then hands off to a person when it should.'],
      ['Pipelines nobody updates', 'Agents move opportunities when a call books, a quote is sent or a lead goes cold, so the pipeline reflects reality.'],
      ['Snapshots that break on install', 'We build agency snapshots with clean custom fields, tags and AI settings, so they install the same way in every sub-account.'],
    ],
    steps: [
      ['Audit the account', 'We review workflows, calendars, pipelines, numbers and current AI settings, and list what leaks leads today.'],
      ['Map the lead journey', 'From first contact to booked job: what the agent says, when it hands off, and whether native Voice AI is enough or a voice platform is needed.'],
      ['Build and test in a sandbox', 'Agents and workflows are built in a test sub-account and tested on real calls and texts before they touch live leads.'],
      ['Launch and review weekly', 'We go live, read the conversations, fix what the agent got wrong and extend it as the business grows.'],
    ],
    faqs: [
      ['How quickly can a GoHighLevel AI agent go live?', 'A focused receptionist or speed-to-lead agent is usually live in a few weeks, including testing on real calls in a sandbox sub-account.'],
      ['Can GoHighLevel AI agents speak Spanish?', 'GHL Voice AI and Conversation AI support several languages. For calls that switch languages mid-conversation, we build on a voice platform that handles it and sync everything back to GHL.'],
      ['Can you build an AI snapshot for our agency?', 'Yes. We build snapshots with the agents, workflows, fields and calendars already set up, so your team can install the same system in every client sub-account.'],
      ['Do you keep GoHighLevel agents running after launch?', 'Yes. We review conversations, fix what goes wrong, update prompts when the business changes and keep integrations working when GHL updates.'],
    ],
  },
  claude: {
    tag: 'Core platform',
    pitch: 'Claude is the model behind most of what we build. We set it up for teams, connect it to their tools with MCP, and build Claude agents that run real work every day.',
    points: ['Claude agents and automations', 'MCP connectors to your systems', 'Claude for teams: setup and training', 'Claude Code and the Claude API'],
    audience: [
      ['Owners and operations teams', 'Teams who want Claude used well across the business: Projects for each team, connectors to their tools, and training around their real work.'],
      ['Teams with a process to automate', 'Businesses with repeated work such as intake, follow-up, document review or reporting that a Claude agent can run end to end.'],
      ['Engineering and product teams', 'Teams building on the Claude API or adopting Claude Code who want an experienced partner to design, build and review with them.'],
    ],
    fixesTitle: 'Where Claude works best in a business',
    fixes: [
      ['Sales', 'Call prep from the CRM, follow-up drafts in your voice, and quotes that never go unanswered.'],
      ['Customer support', 'Answers from your own documents and policies, with a clear hand-off when Claude is not sure.'],
      ['Operations', 'Emails, forms, calls and PDFs turned into clean records, tasks and updates in your systems.'],
      ['Finance and admin', 'Invoice, contract and document checks against your rules, with the exceptions flagged for a person.'],
      ['Marketing', 'Research, briefs and content written to your brand rules and checked before anything is published.'],
      ['Management', 'Weekly reports that pull from your CRM, inbox and calendar and say what changed and what needs attention.'],
    ],
    steps: [
      ['Find the work worth giving Claude', 'We sit with the team, list the repeated tasks and measure the ones that cost most in time or missed revenue.'],
      ['Connect it safely', 'MCP connectors and API access to the systems Claude needs, with permissions limited to what each task requires.'],
      ['Build and test on real data', 'Agents and workflows are tested against real past cases, so we know how they behave before your team relies on them.'],
      ['Roll out and train', 'We launch, train the people who use it, and review the results each month to improve and extend what Claude handles.'],
    ],
    faqs: [
      ['Do you set up Claude Team or Enterprise for us?', 'Yes. We set up the workspace, Projects for each team, connectors to your tools and usage guidelines, then train your people on their own tasks.'],
      ['Can Claude work with GoHighLevel?', 'Yes. Claude connects to GoHighLevel through its API, either inside automations or as an MCP connector, so it can read and update contacts, pipelines and calendars. Many of our clients run both.'],
      ['Can Claude read our PDFs, contracts and spreadsheets?', 'Yes. Claude handles long documents well. We set up how documents reach it, what it should extract or check, and where the results go.'],
      ['What should Claude not be used for?', 'Final decisions that need a licensed professional, anything where a wrong answer cannot be caught, and live phone audio where every millisecond counts. We design around those limits.'],
    ],
  },
};
