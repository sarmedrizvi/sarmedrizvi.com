---
title: "Claude for small business in 2027: what it does, what it costs and where to start"
metaTitle: "Claude for Small Business in 2027: Cost, Setup & Limits"
description: Claude for Small Business explained, with prices checked in December 2026, what it can and can't do on its own, and how to choose the first job to give it.
date: 2026-12-28
keyword: claude for small business
---

**Short answer:** Claude for Small Business is a free add-on from Anthropic that gives Claude ready-made workflows for jobs like chasing invoices, closing the month and drafting replies to new leads. Anthropic's setup guide says you need a paid Claude plan to use it. That's $20 a month for one person on Pro, or $25 per person a month on Team, which starts at two people. Both are cheaper if you pay for the year.

I'm Sarmed Rizvi, an AI consultant for small and service businesses and co-founder of Impleko. My team builds on Claude and gets paid to set it up, so I have a stake in this. I wrote this guide from Anthropic's documentation and the plugin's published instructions, checked on 28 December 2026. It isn't a test of every workflow.

## What is Claude for Small Business?

Claude is Anthropic's AI assistant. Claude for Small Business is a plugin you add to it, which is a bundle of instructions for specific jobs plus connections to the software you already use.

It [launched on 13 May 2026](https://www.anthropic.com/news/claude-for-small-business) with 15 workflows and 15 skills, which are instructions for smaller repeat tasks. On 28 December 2026, Anthropic's [plugin page](https://claude.com/marketplace/plugins/small-business) said it had 43 workflows. That number isn't a direct comparison with the original 15, because the 43 entries in Anthropic's setup guide mix full workflows with smaller skills and setup tools. It works with QuickBooks, Xero, PayPal, Stripe, Square, HubSpot, Shopify, Gusto, Slack, Google Workspace and others.

You don't have to connect anything to try it. Anthropic says most workflows also run from a spreadsheet or statement you upload.

## How much does Claude for Small Business cost?

I found no separate charge for the plugin on Anthropic's [pricing page](https://claude.com/pricing). You pay for the Claude plan underneath it. These are US prices before tax.

| Plan | Who it suits | Paid monthly | Paid yearly |
|---|---|---|---|
| Free | Trying Claude. The setup guide asks for a paid plan to use the plugin | $0 | $0 |
| Pro | One person | $20 | $17 a month |
| Team, Standard seat | 2 to 150 people | $25 each | $20 each a month |
| Team, Premium seat | Someone who uses Claude all day | $125 each | $100 each a month |
| Max | One person who keeps hitting Pro's limits | $100 | Monthly only |
| Ultra | One person who needs more than Max | $200 | Monthly only |

A team of five on Standard seats pays $125 a month, or $100 a month if you pay for the year.

Every plan has usage limits. Jobs with many steps use them up faster than a quick question, so a month-end close costs you more of your allowance than rewriting an email. Start on monthly billing until you know how much you'll use.

You still pay for QuickBooks, HubSpot and anything else you connect. Some workflows also need a higher plan in the connected tool.

## What can it do for a service business?

Anthropic's [setup guide](https://academy.claude.com/tutorials/how-to-install-the-claude-for-small-business-plugin) lists all 43. These are the ones I'd look at first for a service business:

| If this is the problem | Try | What you get |
|---|---|---|
| Customers pay late | `invoice-chase` | Overdue invoices in order, with a reminder drafted for each |
| Enquiries wait too long for an answer | `/speed-to-lead` | Each enquiry sorted, with a reply and meeting times drafted |
| Quotes take days to write | `proposal-builder` | A priced proposal made from your notes and photos |
| Month-end eats a weekend | `/close-month` | Books checked against payments, plus a pack for your accountant |
| Old customers have gone quiet | `/reactivate` | A list of who stopped buying, with a message drafted for each |

You can type the name or ask in plain English, such as "who owes me money?"

## Limits to know before you start

**It won't send your lead replies for you.** Anthropic's page says `/speed-to-lead` "answers new inquiries on nights and weekends". The [instructions inside the plugin](https://github.com/anthropics/knowledge-work-plugins/blob/main/small-business/skills/speed-to-lead/SKILL.md) are stricter: it drafts the reply, and nothing goes out until you approve it. It can alert your team about an urgent lead overnight, but the customer hears back only once somebody says yes.

**It doesn't answer your phone.** That same workflow watches your inbox, web forms and CRM, and has no call logs to work from. If your leads come from missed calls, you need a phone agent. My [AI receptionist cost guide](/insights/ai-receptionist-cost/) compares those.

**It isn't your accountant.** Claude prepares payroll for you to submit and tax figures for your accountant to check. It doesn't file anything.

**It may not connect to your CRM.** GoHighLevel isn't in the plugin's connector list, for example. The plugin can try to link a missing tool through Zapier, which is one more thing to set up and look after. If you run on GoHighLevel, see [what its own AI agents can do](/insights/gohighlevel-ai-agents-guide/) before you add another tool.

## Find the problem before you pick a workflow

With 43 workflows on offer, it's tempting to switch on ten. I'd start by finding out where your business loses time or money, because the workflow that sounds useful may not touch it.

Say your bookings are down, so you turn on `/speed-to-lead`. Before you do, look at your last 20 enquiries and write down three things for each: when it came in, when someone replied, and what happened next.

- If replies took a day, faster drafts could help.
- If replies went out within the hour and people still didn't book, look at your prices, your availability or the reply itself.
- If most of the 20 were missed calls, this workflow never sees them.

That takes about an hour and could save you a month of fixing the wrong thing. My guide to [implementing AI one workflow at a time](/insights/how-to-implement-ai-in-your-business/) covers how to choose when several things are slow.

## How to set up Claude for Small Business

1. **Pick one job** that you do every week and can check yourself. Overdue invoices are a good one, because you already know roughly who owes you.
2. **Get a paid plan.** Choose Pro if it's only you and Team if anyone else needs access.
3. **Add the plugin.** Open Claude on the web or the desktop app, go to the plugins page, find Small Business and add it.
4. **Say "get me started".** Claude asks about your business and helps you connect your first tools. The plugin's own example puts this at about 15 minutes.
5. **Set approvals to Manual** for anything that touches money or customers. The next section explains why.
6. **Run the job and check it.** Pick one customer you know well and compare what Claude says with your books. If a paid invoice shows up as overdue, stop and find out why.
7. **Do that for a few weeks** before you add a second job or put anything on a schedule.

## Is Claude for Small Business safe for your data?

**Check the approval setting yourself.** The plugin tells Claude to ask before it sends, posts or pays. But Anthropic's setup guide also warns that some permission settings let Claude go ahead without asking, and that one of them may be your default. Set it to Manual, and set tools that send email or move money to "Always ask" if you see that option.

**Training depends on your plan.** Anthropic doesn't train on Team or Enterprise content by default. On Pro and Max, your chats can be used [if you've allowed it](https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training), so look in your privacy settings. Chats flagged for a safety review can be used too, and so can feedback you send with the thumbs up or down buttons.

**Connect as little as you can.** Claude sees whatever the connected account can see. If you connect the owner's QuickBooks login, that's everything.

**Be careful with schedules.** Anthropic's own [safety advice](https://support.claude.com/en/articles/13364135-use-claude-cowork-safely) is to avoid scheduled tasks that send messages, make purchases or open sensitive files, because nobody is watching when they run. It also warns that a malicious email or web page can try to give Claude instructions. A Monday summary is a sensible thing to schedule. Paying bills isn't.

**Clinics need to check first.** Anthropic's [health privacy agreement](https://privacy.claude.com/en/articles/8114513-business-associate-agreements-baa-for-commercial-customers) covers the Claude app only on an Enterprise plan with HIPAA settings switched on, and it excludes some features. Running tasks in the cloud isn't covered, and neither is data sent to other companies through connectors. Don't put patient details into a Pro or Team account.

## Is it worth paying for?

Work it out with your own hours. Suppose someone spends three hours a month chasing invoices and you pay them $25 an hour. That's $75. If Claude's drafts cut it to one hour, you save $50 a month against a $20 Pro plan.

That's an example, and it only holds if the drafts are good enough to approve quickly. If you spend two hours fixing them, you've saved nothing. Time yourself for the first month.

If you send four invoices a month and they all get paid, you don't need this.

## When you need more than the plugin

The plugin suits work that can wait for you to approve it. You'll probably need something built for you when:

- customers need an answer straight away, by phone, text or web chat;
- the job runs inside software Claude doesn't connect to;
- your rules are detailed, such as who qualifies for a service and who doesn't;
- you handle health or legal information.

My team [builds on Claude](/platforms/claude/) for work like this, and each build gets a fixed quote before we start. Try the plugin first if your problem fits it, because it costs far less.

## Not sure which job to start with?

[Book a strategy call](/book/) and bring the task that eats most of your week. It's $50 for 30 minutes, and I'll tell you whether the plugin is enough. If several things are slow and you can't tell which matters most, a full audit is $200 more and gives you the next steps in order.
