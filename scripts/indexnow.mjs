// Tell IndexNow (Bing and partners) which URLs to crawl.
//   node scripts/indexnow.mjs --all                     every URL in the live sitemap
//   node scripts/indexnow.mjs /insights/my-post/        specific pages
//   node scripts/indexnow.mjs --changed <old> <new>     pages that differ between two builds, once they are live
// Add --dry-run to print the URLs without submitting.
import fs from 'node:fs';
import path from 'node:path';
import { site } from '../src/content/site.mjs';

const ENDPOINT = 'https://api.indexnow.org/indexnow';
const WAIT_MS = 15 * 60_000, POLL_MS = 15_000;
const key = site.indexNowKey, keyLocation = `${site.url}/${key}.txt`;

const argv = process.argv.slice(2);
const dryRun = argv.includes('--dry-run');
const args = argv.filter(a => a !== '--dry-run');
const sleep = ms => new Promise(r => setTimeout(r, ms));

const locs = xml => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
/** What a reader sees: title, description and main content. Shared nav, footer and schema edits don't count as a page change. */
const content = html => [/<title>[\s\S]*?<\/title>/, /<meta name="description"[^>]*>/, /<main[\s\S]*<\/main>/].map(re => html.match(re)?.[0] ?? '').join('\n');

async function get(url) {
  const res = await fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(20_000) });
  if (!res.ok) throw new Error(`${url} returned ${res.status}`);
  return res.text();
}

function builtPages(dir) {
  const pages = new Map();
  for (const url of locs(fs.readFileSync(path.join(dir, 'sitemap.xml'), 'utf8')))
    pages.set(url, content(fs.readFileSync(path.join(dir, new URL(url).pathname, 'index.html'), 'utf8')));
  return pages;
}

/** Poll until the live site serves the new build. Returns the URLs that never did. */
async function waitUntilLive(expected) {
  const deadline = Date.now() + WAIT_MS;
  let pending = [...expected.keys()];
  for (;;) {
    const live = await Promise.all(pending.map(u => get(u).then(h => content(h) === expected.get(u), () => false)));
    pending = pending.filter((_, i) => !live[i]);
    if (!pending.length || Date.now() > deadline) return pending;
    console.log(`waiting for ${pending.length} page(s) to go live`);
    await sleep(POLL_MS);
  }
}

async function submit(urls) {
  if (dryRun) return console.log(`dry run, would submit ${urls.length} URL(s):\n${urls.join('\n')}`);
  const found = (await get(keyLocation)).trim();
  if (found !== key) throw new Error(`${keyLocation} does not contain the key`);
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'content-type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: new URL(site.url).host, key, keyLocation, urlList: urls }),
    signal: AbortSignal.timeout(30_000),
  });
  console.log(`IndexNow: ${res.status} ${res.statusText} for ${urls.length} URL(s)`);
  const body = (await res.text()).trim();
  if (body) console.log(body);
  if (res.status !== 200 && res.status !== 202) process.exitCode = 1;
}

if (args[0] === '--all') {
  await submit(locs(await get(`${site.url}/sitemap.xml`)));
} else if (args[0] === '--changed' && args.length === 3) {
  const before = builtPages(args[1]), after = builtPages(args[2]);
  const changed = new Map([...after].filter(([url, c]) => before.get(url) !== c));
  if (!changed.size) {
    console.log('no page content changed, nothing to submit');
  } else {
    console.log(`changed:\n${[...changed.keys()].join('\n')}`);
    const stale = dryRun ? [] : await waitUntilLive(changed);
    const ready = [...changed.keys()].filter(u => !stale.includes(u));
    if (ready.length) await submit(ready);
    if (stale.length) { console.error(`not live after 15 minutes, not submitted:\n${stale.join('\n')}`); process.exitCode = 1; }
  }
} else if (args.length && !args[0].startsWith('--')) {
  await submit(args.map(a => new URL(a, site.url).href));
} else {
  console.error('usage: indexnow.mjs --all | --changed <oldDist> <newDist> | <url or path>... [--dry-run]');
  process.exitCode = 2;
}
