// Small helpers shared by every page template.
export const esc = (s = '') => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const arrow = '<svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path class="m-arrow__stem" d="M1 6h8"/><path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg>';

export const chev = '<svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/** Contra "Hire me" button. The SDK is loaded once, lazily, by site.js when a button scrolls near view. */
export const contraBtn = (theme = 'light') => `<div class="contra-hire"><div class="contra-hire-me-button" data-analyticsUserId="19d85dc2-17f9-4f25-b5b8-4f7027dc3481" data-theme="${theme}" data-username="sarmedai"></div></div>`;

/** JSON-LD script tag. */
export const ld = obj => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

/** A slugged id from text. */
export const slug = s => String(s).toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

/** What a reader sees: title, description and main content. Shared nav, footer and schema edits don't count as a page change. */
export const pageContent = html => [/<title>[\s\S]*?<\/title>/, /<meta name="description"[^>]*>/, /<main[\s\S]*<\/main>/].map(re => html.match(re)?.[0] ?? '').join('\n');
