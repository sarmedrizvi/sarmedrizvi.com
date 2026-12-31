import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';
import { esc, arrow } from '../lib.mjs';
import { page, breadcrumbs } from '../layout.mjs';
import { site } from '../content/site.mjs';

/** Minimal frontmatter parser (key: value, quoted or not). */
function parse(file) {
  const raw = fs.readFileSync(file, 'utf8');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  const meta = {};
  if (m) for (const line of m[1].split('\n')) {
    const i = line.indexOf(':'); if (i < 0) continue;
    meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, '');
  }
  return { meta, md: m ? m[2] : raw };
}

/** Headings demoted so the page h1 stays the only h1; ids added for a table of contents. */
function render(md) {
  const toc = [];
  const renderer = new marked.Renderer();
  renderer.heading = ({ tokens, depth }) => {
    const text = marked.Parser.parseInline(tokens);
    const plain = text.replace(/<[^>]+>/g, '');
    const id = plain.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const level = Math.min(6, Math.max(2, depth === 1 ? 2 : depth));
    if (level === 2) toc.push([id, plain]);
    return `<h${level} id="${id}">${text}</h${level}>`;
  };
  renderer.table = token => {
    const head = token.header.map(c => `<th>${marked.Parser.parseInline(c.tokens)}</th>`).join('');
    const rows = token.rows.map(r => `<tr>${r.map(c => `<td>${marked.Parser.parseInline(c.tokens)}</td>`).join('')}</tr>`).join('');
    return `<div class="table-wrap"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
  };
  const html = marked.parse(md, { renderer });
  return { html, toc };
}

const readMin = md => Math.max(2, Math.round(md.split(/\s+/).length / 230));
const fmtDate = d => new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

export function loadInsights(dir) {
  return fs.readdirSync(dir).filter(f => f.endsWith('.md')).map(f => {
    const { meta, md } = parse(path.join(dir, f));
    return { slug: f.replace(/\.md$/, ''), ...meta, md, kind: 'insight', path: `/insights/${f.replace(/\.md$/, '')}/` };
  }).sort((a, b) => (a.date < b.date ? 1 : -1));
}

/** The old sarmedrizvi.com posts, kept at their original /blog/<slug> URLs. */
export function loadLegacy(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter(f => f.endsWith('.md')).map(f => {
    const { meta, md } = parse(path.join(dir, f));
    // Read as UTC, so the date is the same whatever timezone the build runs in.
    const d = new Date(/^\d{4}-\d\d-\d\d/.test(meta.date) ? meta.date : `${meta.date} UTC`);
    return {
      slug: f.replace(/\.md$/, ''), title: meta.title, description: meta.description, image: meta.image, category: meta.category,
      date: isNaN(d) ? '2024-11-01' : d.toISOString().slice(0, 10), md, kind: 'legacy', path: `/blog/${f.replace(/\.md$/, '')}/`,
    };
  }).sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function article(a) {
  const isLegacy = a.kind === 'legacy';
  const section = isLegacy ? { name: 'Blog', path: '/blog/' } : { name: 'Insights', path: '/insights/' };
  const trail = [{ name: 'Home', path: '/' }, section, { name: a.title, path: a.path }];
  const { html, toc } = render(a.md);
  const body = `
<article>
<section class="hero hero--inner hero--article" data-enter aria-labelledby="hero-h">
  <div class="wrap stack-5">
    <nav class="crumbs t-small" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="${section.path}">${section.name}</a></nav>
    <h1 id="hero-h">${esc(a.title)}</h1>
    <p class="art-meta t-small"><span>By <a class="link" href="/about/">Sarmed Rizvi</a></span><span><time datetime="${a.date}">${fmtDate(a.date)}</time></span><span>${readMin(a.md)} min read</span></p>
  </div>
</section>
<section class="section section--article">
  <div class="wrap grid grid--top">
    ${toc.length > 2 ? `<aside class="art-toc span-3"><p class="mono">On this page</p><ol>${toc.map(([id, t]) => `<li><a href="#${id}">${esc(t)}</a></li>`).join('')}</ol></aside>` : ''}
    <div class="prose art-body ${toc.length > 2 ? 'span-7 start-5' : 'span-8 start-3'}">${html}
      <aside class="art-author">
        <img src="/img/sarmed-rizvi.jpg" alt="Sarmed Rizvi" width="56" height="56" loading="lazy">
        <p><b>Sarmed Rizvi</b> is an AI implementation consultant and the founder of Impleko and InstantReply.ai. <a class="link" href="/about/">About Sarmed</a></p>
      </aside>
    </div>
  </div>
</section>
</article>`;
  const url = `${site.url}${a.path}`;
  return page({
    path: a.path,
    title: a.metaTitle || `${a.title} | Sarmed Rizvi`,
    description: a.description,
    ogType: 'article',
    body,
    graph: [
      breadcrumbs(trail),
      {
        '@type': isLegacy ? 'BlogPosting' : 'Article', '@id': `${url}#article`, headline: a.title, description: a.description,
        datePublished: a.date, dateModified: a.date, author: { '@id': `${site.url}/#person` }, publisher: { '@id': `${site.url}/#org` },
        mainEntityOfPage: url, image: a.image || `${site.url}/img/share.jpg`, inLanguage: 'en-US',
        ...(a.keyword ? { keywords: a.keyword } : {}),
      },
    ],
  });
}

export function listing({ items, path: p, title, h1, lead, description, legacy = [], archive = 0 }) {
  const trail = [{ name: 'Home', path: '/' }, { name: h1.split(' ')[0], path: p }];
  const card = a => `<article class="card art-card span-6">
    <a class="card__link" href="${a.path}"><p class="mono art-card__d">${fmtDate(a.date)} · ${readMin(a.md)} min</p><h3>${esc(a.title)}</h3></a>
    <p>${esc(a.description || '')}</p>
  </article>`;
  const body = `
<section class="hero hero--inner" data-enter aria-labelledby="hero-h">
  <div class="wrap stack-5">
    <nav class="crumbs t-small" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">${esc(h1.split(' ')[0])}</span></nav>
    <h1 id="hero-h">${esc(h1)}</h1>
    <p class="t-lead measure">${esc(lead)}</p>
  </div>
</section>
<section class="section" aria-labelledby="list-h">
  <div class="wrap">
    <h2 id="list-h" class="sr-only">Articles</h2>
    <div class="grid">${items.map(card).join('')}</div>
  </div>
</section>
${legacy.length ? `<section class="section" aria-labelledby="old-h">
  <div class="wrap">
    <div class="section-head section-head--split"><h2 id="old-h">Earlier writing</h2><a class="link" href="/blog/">The full blog archive</a></div>
    <ul class="rows">${legacy.map(a => `<li><a class="rows__name link-row" href="${a.path}">${esc(a.title)}<small>${esc(a.category || '')}</small></a><span class="rows__value mono">${fmtDate(a.date)}</span></li>`).join('')}</ul>
  </div>
</section>` : ''}${archive ? `<section class="section section--related" aria-label="Archive"><div class="wrap"><p class="t-lead">${archive} earlier posts on AI agents, healthcare chatbots and prompt engineering are in the <a class="link" href="/blog/">blog archive</a>.</p></div></section>` : ''}`;
  return page({
    path: p, title, description, body,
    graph: [breadcrumbs(trail), { '@type': 'Blog', '@id': `${site.url}${p}#blog`, name: h1, url: `${site.url}${p}`, author: { '@id': `${site.url}/#person` } }],
  });
}

export function rss(items) {
  const x = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>Sarmed Rizvi: AI implementation insights</title><link>${site.url}/insights/</link>
<description>How service businesses implement AI: voice agents, messaging agents and automations, from real builds.</description>
${items.map(a => `<item><title>${x(a.title)}</title><link>${site.url}${a.path}</link><guid>${site.url}${a.path}</guid><pubDate>${new Date(a.date).toUTCString()}</pubDate><description>${x(a.description || '')}</description></item>`).join('\n')}
</channel></rss>`;
}
