// Extra FAQs per platform page.
// `learn`: general questions people search about the platform (Google "People also ask", US, Dec 2026).
// `more`:  extra questions about working with Impleko on that platform (added after the page's own `faqs`).
// Rules: first sentence answers the question; no vendor prices that go stale; no partner claims.

export const learn = {
  claude: [
    ['Is Claude good for business?', 'Yes. Claude is strong at long documents, careful writing, following detailed instructions and working with tools, which covers most back-office and customer work. It does best when it is connected to your systems and given clear rules, which is the part we build.'],
    ['Which is better for business, Claude or ChatGPT?', 'Neither wins everywhere. Claude tends to be better at long documents, nuanced writing and following detailed rules; ChatGPT has a wider set of built-in features and fast realtime voice. Most businesses do well with one for their team and both behind their automations.'],
    ['How much does Claude cost for a business?', 'Teams usually start on a Claude Team or Enterprise seat plan, billed per user. Automations and agents run on the Claude API, billed per token used. We estimate the API cost per task before building, so you know the running cost up front.'],
    ['Claude or Microsoft Copilot for business?', 'Copilot makes sense if your work lives inside Microsoft 365 and you want AI in Word, Outlook and Teams. Claude makes sense when you want stronger writing and reasoning, or agents that connect to tools outside Microsoft, such as your CRM or booking system.'],
    ['What can Claude connect to?', 'Through connectors and MCP servers, Claude can work with Google Drive, Gmail, Calendar, Slack, CRMs like HubSpot and Salesforce, databases and your own internal tools. Each connection is scoped so Claude only sees and does what you allow.'],
    ['What is Claude Code?', 'Claude Code is Anthropic\'s coding agent that works in a terminal or editor and can read, write and run code across a project. We use it to build and maintain client automations faster, and we set it up for client engineering teams.'],
    ['Can Claude answer customer calls and messages?', 'Yes, as the model behind a voice or chat agent. Claude handles the conversation and the decisions, while a voice platform such as Vapi or LiveKit handles the phone line, speech and timing.'],
    ['Does Claude remember our business?', 'Inside a Claude Project it uses the files and instructions you add. For agents, we give Claude your knowledge base and live lookups into your systems, so answers come from your current data, kept up to date.'],
  ],
  gohighlevel: [
    ['Does GoHighLevel have AI agents?', 'Yes. GoHighLevel includes Voice AI for phone calls, Conversation AI for SMS, chat, email and social messages, Reviews AI, and Agent Studio for multi-step agents. They are managed per sub-account inside the AI Agents area.'],
    ['How much does a GoHighLevel AI agent cost?', 'GoHighLevel bills its AI features through AI Employee plans or pay-per-use, set per sub-account, and phone carrier charges are added on top. Prices change often, so check HighLevel\'s current pricing page; we give you the full running cost before we build.'],
    ['Can you connect ChatGPT to GoHighLevel?', 'Yes. GoHighLevel workflows can call OpenAI directly, and through webhooks or n8n any OpenAI model can read and update GHL contacts, opportunities and conversations.'],
    ['Can I connect GoHighLevel to Claude?', 'Yes. We connect Claude to GoHighLevel through the GHL API, either inside workflows via webhooks and n8n, or as an MCP connector so Claude can look up and update contacts, pipelines and calendars directly.'],
    ['What are the limits of GoHighLevel Voice AI?', 'Native Voice AI covers common call handling well. Builds get harder when one agent must book across several calendars, check outside systems mid-call, follow long rule sets or transfer with context. That is where we add Retell AI or Vapi and keep GHL as the CRM.'],
    ['Is GoHighLevel good for AI receptionists?', 'Yes, for most small businesses. It keeps calls, texts, the calendar and the pipeline in one place, so the receptionist\'s bookings and notes land where the team already works.'],
    ['Can GoHighLevel make outbound AI calls?', 'Yes. Voice AI can call new leads from a workflow trigger, which is how speed-to-lead setups reach a form lead within a minute. Outbound calling must follow consent rules such as the TCPA in the US.'],
    ['What is a GoHighLevel snapshot?', 'A snapshot is a saved copy of a sub-account setup, including workflows, pipelines, calendars, forms and AI settings, that can be loaded into new accounts. Agencies use them to launch the same system for many clients.'],
  ],
  n8n: [
    ['What is n8n used for?', 'n8n connects apps and runs workflows: moving data between systems, reacting to events like a new lead or payment, and running AI steps such as classifying an email or drafting a reply. It is popular for complex, high-volume and AI-heavy automations.'],
    ['Is n8n really free?', 'The self-hosted Community Edition is free to use under n8n\'s fair-code licence; you pay for the server it runs on. n8n Cloud and the enterprise features are paid plans billed by workflow executions.'],
    ['How much does n8n cost a month?', 'Self-hosting costs the price of a small server plus maintenance time. n8n Cloud is a monthly plan sized by executions. Check n8n\'s pricing page for current figures; we tell you which option is cheaper for your volume.'],
    ['Can I host n8n locally?', 'Yes. n8n runs with Docker on your own server, a cloud VM or a local machine for testing. For production we set up backups, updates, queue mode for volume, and monitoring.'],
    ['What does an n8n AI agent do?', 'An n8n AI agent is a workflow node that uses a model like Claude or OpenAI to decide which tools to call, such as searching a CRM, checking a calendar or sending a message, then returns a result the workflow acts on.'],
    ['Is n8n still relevant in 2026?', 'Yes. n8n is one of the most used tools for AI workflows because it combines visual building, code when needed, AI agent nodes and self-hosting. It is a standard part of our stack.'],
    ['Who makes n8n?', 'n8n is built by n8n GmbH, a company based in Berlin. The source code is public and the self-hosted version is free under its fair-code licence.'],
    ['n8n or Make?', 'Both handle multi-step workflows. n8n suits teams that want self-hosting, code steps and AI agents; Make suits visual builders who prefer a fully hosted tool. We build on n8n.'],
  ],
  'retell-ai': [
    ['How much does Retell AI cost?', 'Retell AI charges per minute of call time, and the rate depends on the voice, model and telephony you choose. There is no large upfront fee. We size the configuration and show the expected cost per call before launch.'],
    ['Is Retell AI free?', 'Retell AI gives new accounts free credits to test agents, then switches to pay-as-you-go per minute. A real deployment also needs a phone number and integration work.'],
    ['Is Retell AI legit?', 'Yes. Retell AI is a venture-backed company whose platform runs production phone agents for many businesses. We have shipped client agents on it, including for healthcare and wellness.'],
    ['Is Retell AI HIPAA compliant?', 'Retell AI offers HIPAA-ready setups with a business associate agreement on qualifying plans. A compliant build also needs the right settings and connected tools, so we confirm the BAA and the data flow before any patient calls go live.'],
    ['Can you resell Retell AI?', 'Yes. Agencies commonly build agents on Retell AI and sell them to their own clients. Through our white label program we build and run the agents while the agency keeps its brand and client relationship.'],
    ['What are the alternatives to Retell AI?', 'The main ones are Vapi, ElevenLabs Agents, LiveKit and Bland AI, plus GoHighLevel Voice AI for GHL users. We have built on several of these and pick based on the call, the integrations and the cost.'],
    ['Can Retell AI transfer calls to a person?', 'Yes. A Retell agent can warm-transfer to a person or team, pass a summary of the call, and fall back to a message or callback if nobody answers.'],
    ['Can Retell AI make outbound calls?', 'Yes. Retell agents can call leads from an API trigger or batch campaign. Outbound AI calls need prior consent under US rules, which we build into the flow.'],
  ],
  vapi: [
    ['Is Vapi AI free?', 'Vapi gives free credits to start, then bills per minute. You also pay for the model, voice and phone provider, either through Vapi or with your own API keys.'],
    ['How much is Vapi per month?', 'Vapi has no fixed monthly price for most users: cost is per minute of calls, plus model, voice and telephony costs. A busy line\'s monthly bill depends on minutes, so we estimate it from your call volume before launch.'],
    ['Which voices and models does Vapi support?', 'Vapi works with models from OpenAI, Anthropic and others, voices from ElevenLabs, Cartesia and others, and transcribers like Deepgram. You can swap each part without rebuilding the agent.'],
    ['Can Vapi connect to my calendar and CRM?', 'Yes. Vapi agents call tools during the conversation, so they can check availability, book, update a CRM record or look up an order. We build those tools against your real systems.'],
    ['What are the alternatives to Vapi?', 'Retell AI, ElevenLabs Agents, LiveKit and Bland AI are the common ones. Retell is quicker for flow changes; LiveKit gives the most control; Vapi sits between them.'],
    ['Does Vapi work with Twilio?', 'Yes. You can import Twilio numbers into Vapi or route calls from Twilio to a Vapi agent, which keeps your existing number and call routing.'],
    ['How fast does a Vapi agent respond?', 'A well-tuned Vapi agent replies in under a second, which sounds natural on the phone. Latency depends on the model, voice and region, so we test and tune it on real calls.'],
  ],
  openai: [
    ['How much does an AI consultant cost?', 'It depends on scope: a short advisory engagement costs far less than a built and maintained agent. Impleko scopes each project after a call and gives a price before work starts, so there are no open-ended hourly bills.'],
    ['Does OpenAI offer consulting?', 'OpenAI works directly with some large enterprises, but most businesses hire an independent consultant or agency to design and build on the OpenAI API. Impleko is independent and not affiliated with OpenAI.'],
    ['Can ChatGPT run automations?', 'ChatGPT can do tasks inside a chat, but repeatable business automations run better through the OpenAI API inside a workflow tool like n8n or Zapier, where they trigger on events and write to your systems.'],
    ['Can OpenAI power a phone agent?', 'Yes. OpenAI\'s Realtime API handles speech in and out with low delay, and OpenAI models also run inside voice platforms like Vapi. We have shipped phone agents on both.'],
    ['What is structured output?', 'Structured output makes the model return data in a fixed format, such as JSON with set fields. We use it to turn emails, calls and forms into clean CRM records without manual entry.'],
    ['Is the OpenAI API different from ChatGPT?', 'Yes. ChatGPT is the chat app for people. The API is how software uses the same models, with its own pricing, data rules and controls. Business automations run on the API.'],
    ['Can OpenAI answer from our own documents?', 'Yes. We index your documents and let the model search them before it answers, with the source shown. That keeps replies grounded in your policies, prices and procedures.'],
    ['How do you control OpenAI costs?', 'We pick the smallest model that does each job well, cache repeated work, cap usage per day and track cost per conversation, so spending matches the value of each task.'],
  ],
  salesforce: [
    ['Is there an AI tool for Salesforce?', 'Yes. Salesforce has its own Agentforce and Einstein features, and outside AI agents can connect through the Salesforce API. We build the second kind, which works across channels and most Salesforce editions.'],
    ['What is Agentforce?', 'Agentforce is Salesforce\'s platform for building AI agents inside Salesforce. It suits teams already deep in Salesforce licensing; agents built outside it can be faster to launch on phone, SMS and social channels.'],
    ['Can an AI agent create leads in Salesforce?', 'Yes. The agent qualifies the person, then creates or updates the lead, contact or case with the answers, source and a summary, so the team sees everything in the record.'],
    ['Can AI answer calls for a Salesforce team?', 'Yes. A voice agent answers, qualifies and books, then logs the call, outcome and transcript to Salesforce. Urgent calls transfer to a person with the record already open.'],
    ['Does AI replace Salesforce admins?', 'No. AI handles the repeated intake and data entry. Admins still own the data model, permissions and reports; our builds work inside the setup they maintain.'],
    ['Is our Salesforce data safe with an AI agent?', 'The agent connects through a dedicated Salesforce user with only the permissions it needs, and every change it makes is logged in the record history.'],
    ['Which Salesforce editions work?', 'Any edition with API access, which covers most Enterprise, Unlimited and Performance orgs, and Professional with the API add-on.'],
    ['What are the types of AI agents?', 'In business use the main types are conversational agents that talk to customers, workflow agents that run tasks between systems, and assistants that help staff. A Salesforce build often combines the first two.'],
  ],
  airtable: [
    ['What is Airtable used for?', 'Airtable is used to run operational data such as requests, projects, inventory, content and client lists in linked tables with views, forms and automations. It sits between a spreadsheet and a custom database.'],
    ['Is Airtable basically Excel?', 'No. It looks like a spreadsheet, but records link between tables, fields have types, and views, forms and automations are built in. That makes it closer to a simple database than to Excel.'],
    ['Is Airtable difficult to learn?', 'The basics take an afternoon. Designing a base that stays clean as the team grows, with linked tables, automations and permissions, takes more experience, which is where a consultant helps.'],
    ['Do people still use Airtable?', 'Yes. Airtable is widely used by operations, marketing and product teams, and its AI fields have made it more common for teams that want AI inside their records.'],
    ['What are the pros and cons of Airtable?', 'Pros: quick to set up, easy for non-technical teams, good views and automations. Cons: record limits per base, per-seat pricing that adds up, and limited permissions for customer-facing apps.'],
    ['Who owns Airtable?', 'Airtable is a private software company based in San Francisco, founded in 2012.'],
    ['Can Airtable connect to a CRM?', 'Yes. Through Airtable automations, n8n or Zapier, Airtable can sync with HubSpot, GoHighLevel, Salesforce and most other CRMs in both directions.'],
    ['What are Airtable AI fields?', 'AI fields run a prompt on each record to write a summary, pick a category or extract details. For high volume or tighter control, we run the same steps through Claude or OpenAI in n8n.'],
  ],
  zapier: [
    ['What exactly does Zapier do?', 'Zapier connects thousands of apps so an event in one, such as a new form entry, triggers actions in others, such as creating a CRM contact and sending a Slack alert, without code.'],
    ['Is Zapier still relevant?', 'Yes. Zapier is still the easiest way for a non-technical team to connect popular apps, and its AI steps and agents keep it useful. For complex or high-volume work, n8n is often better.'],
    ['Is there anything better than Zapier?', 'For complex or high-volume workflows, n8n and Make are often better and cheaper. For simple automations a team edits itself, Zapier is usually the easiest. We use both Zapier and n8n.'],
    ['What are the downsides of Zapier?', 'Task-based pricing grows fast at volume, complex branching gets hard to maintain, and there is no self-hosting. Most of our Zapier work is cleanup or moving the heaviest Zaps.'],
    ['Can ChatGPT do automations like Zapier?', 'Not reliably on its own. ChatGPT is good at the thinking step; Zapier or n8n handles the trigger, the apps and the record keeping. Together they form an AI automation.'],
    ['What is the best AI automation platform?', 'It depends on the job: Zapier for simple app-to-app automations, n8n for complex and AI-heavy workflows, and a voice platform such as Retell AI or Vapi for phone agents.'],
    ['Is Zapier secure?', 'Zapier is an established company with standard security certifications. We still limit what each connected account can access and avoid passing sensitive data through steps that do not need it.'],
    ['Can Zapier work with GoHighLevel?', 'Yes. GoHighLevel has a Zapier app for contacts, opportunities and appointments, though for heavier GHL work we often use webhooks and n8n instead.'],
  ],
  twilio: [
    ['How much does Twilio voice cost?', 'Twilio charges per minute for calls and per message for SMS, plus a monthly fee per phone number. Rates vary by country, so check Twilio\'s current pricing; we estimate your monthly cost from your call volume.'],
    ['Is Twilio like Google Voice?', 'No. Google Voice is a phone app for people. Twilio is a platform that lets software make and receive calls and messages, which is what an AI agent needs to answer a business line.'],
    ['How much do AI voice agents cost?', 'An AI voice agent usually costs a few cents to a few dimes per minute in voice, model and phone fees, plus the build. We estimate the per-call cost from your volume before launch.'],
    ['Is it legal to use AI voices on calls?', 'Answering inbound calls with an AI agent is legal. In the US, outbound calls with an AI voice fall under the TCPA and need prior express consent, so we build consent and disclosure into every outbound flow.'],
    ['Can ChatGPT do voice AI?', 'ChatGPT has voice mode for personal use. For a business phone line, the same models run through the OpenAI Realtime API or a voice platform such as Vapi, connected to Twilio for the number.'],
    ['What is the best AI voice agent?', 'There is no single best. Retell AI, Vapi and LiveKit are the most common platforms for custom agents, and GoHighLevel Voice AI suits GHL users. The right one depends on the calls and the systems behind them.'],
    ['Twilio or Telnyx for AI agents?', 'Both work. Twilio has the widest tooling and documentation; Telnyx is often cheaper per minute and runs its own network. We have built on both.'],
    ['Does Twilio support WhatsApp?', 'Yes. Twilio\'s WhatsApp Business API lets an AI agent message customers on WhatsApp with approved templates, alongside SMS and voice.'],
  ],
};

export const more = {
  claude: [
    ['Can you train our team on Claude?', 'Yes. We run hands-on sessions built around your real work: Projects for each team, prompts for repeated tasks, and safe ways to use connectors. Training usually follows or sits alongside a build.'],
    ['How long does a Claude agent take to build?', 'A focused agent with one or two system connections is usually live in a few weeks, including testing on your real data. Larger builds are delivered in stages.'],
  ],
  gohighlevel: [
    ['Can you fix an existing GoHighLevel setup?', 'Yes. We audit workflows, triggers and integrations, remove duplicates and loops, and rebuild what is fragile before adding AI on top.'],
    ['Do you build on InstantReply for GoHighLevel users?', 'Yes. InstantReply, our own AI front-desk product, connects to GoHighLevel so calls and texts are answered, qualified and booked into GHL without a custom build.'],
  ],
  n8n: [
    ['Can you migrate our Zapier workflows to n8n?', 'Yes. We map each Zap, rebuild it in n8n with proper error handling, run both side by side, then switch over. Most teams cut costs and gain flexibility.'],
    ['Do you build custom n8n nodes?', 'When a tool has no node, we use the HTTP Request node or write a custom node, so n8n can talk to internal systems and niche APIs.'],
  ],
  'retell-ai': [
    ['Can you take over a Retell agent someone else built?', 'Yes. We review the prompt, flow, functions and call logs, fix what fails on real calls, then maintain it.'],
    ['Do you test agents before launch?', 'Yes. We test with scripted calls covering edge cases, interruptions and transfers, then review real call recordings in the first weeks and tune the agent.'],
  ],
  vapi: [
    ['Can you take over an existing Vapi build?', 'Yes. We review the assistant, tools and call logs, fix what breaks on real calls, and maintain it from there.'],
    ['Can Vapi agents run on our own phone number?', 'Yes. We connect your existing number through Twilio, Telnyx or call forwarding, so customers keep calling the number they know.'],
  ],
  openai: [
    ['Do you build custom GPTs?', 'We can, for internal use. For customer-facing work we build on the API instead, because it gives control over data, tools, cost and branding.'],
    ['Can you fine-tune a model for us?', 'Rarely needed. Most business tasks work better with good instructions, examples and access to your documents. We fine-tune only when tests show a clear gain.'],
  ],
  salesforce: [
    ['Do you work with Salesforce Health Cloud or Financial Services Cloud?', 'Yes, through the same API. We map the industry objects your org uses so the agent writes to the right records.'],
    ['Can the agent follow up automatically?', 'Yes. After a call or chat, the agent can send texts, emails or reminders, and update the record when the person replies.'],
  ],
  airtable: [
    ['Can you clean up a messy Airtable base?', 'Yes. We restructure tables and links, remove duplicate fields and broken automations, and document how the base works.'],
    ['Can Airtable be the back end for an AI agent?', 'For smaller volumes, yes. The agent reads and writes records through the Airtable API. As volume grows we move to a database like Supabase.'],
  ],
  zapier: [
    ['Can you audit our Zapier account?', 'Yes. We list every Zap, find failures, duplicates and wasted tasks, then fix, merge or retire them and document what remains.'],
    ['Do you build Zapier AI agents?', 'Where they fit, yes. For agents that need custom tools, phone calls or tight control, we build them on a dedicated platform and connect Zapier to them.'],
  ],
  twilio: [
    ['Can you set up Twilio for us from scratch?', 'Yes: account, numbers, A2P 10DLC registration, call routing, SMS and the AI agent on top, with your team able to see every call and message.'],
    ['Can an AI agent answer only after hours?', 'Yes. We route calls by time, day or how busy the line is, so the agent answers after hours, on overflow or all the time.'],
  ],
};

// Extra FAQs for the /platforms/ overview page.
export const overview = [
  ['What does an AI automation agency do?', 'An AI automation agency finds the repeated work in a business, such as answering calls, following up, entering data and sending reports, and builds AI agents and workflows that do it. Impleko also runs and improves those systems after launch.'],
  ['How much do AI automation agencies charge?', 'Most charge per project for the build and a monthly fee to run and improve it. Impleko scopes each project after a call and gives a price before work starts.'],
  ['Is an AI automation agency worth it?', 'It is worth it when the work being automated is frequent and costly, such as missed calls, slow lead follow-up or hours of data entry. We start by measuring that work so the return is clear before you commit.'],
  ['What is the best AI automation platform?', 'There is no single best. Zapier suits simple app-to-app automations, n8n suits complex and AI-heavy workflows, and Retell AI or Vapi suit phone agents. We pick per job and often combine them.'],
  ['Which voice AI platform is best?', 'Retell AI is quick to build and adjust, Vapi gives more control over each component, LiveKit gives full control for custom builds, and GoHighLevel Voice AI is simplest for GHL users. The calls you need to handle decide it.'],
  ['Can you work with the tools we already have?', 'Yes. Most builds start from your current CRM, calendar, phone system and inbox. We add AI on top instead of asking you to switch.'],
  ['Do you maintain what you build?', 'Yes. We monitor agents and workflows, fix what breaks when other systems change, review conversations and improve the results over time.'],
  ['Who is behind Impleko?', 'Impleko is an AI automation agency co-founded by Sarmed Rizvi, who has written software since 2018 and has built AI voice agents and chatbots for businesses across seven industries. Impleko also makes InstantReply.ai.'],
];
