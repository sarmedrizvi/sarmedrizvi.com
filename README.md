# sarmedrizvi.com

Static site for Sarmed Rizvi, AI consultant and co-founder of Impleko.

```
npm install
npm run build   # writes the site to dist/
npm run dev     # build and serve on http://localhost:3100
```

Source is in `src/` (pages, content, insights in markdown); static files in `public/` are copied into `dist/`.
`dist/.htaccess` (Apache/Hostinger) and `dist/vercel.json` carry the redirects for old URLs.

## IndexNow (Bing, and ChatGPT search through it)

Every push to `main` runs `.github/workflows/indexnow.yml`: it finds the pages whose content changed, waits for Amplify to
publish them, then submits only those URLs. By hand:

```
npm run indexnow -- --all                 # every URL in the live sitemap
npm run indexnow -- /insights/my-post/    # specific pages
```

Add `--dry-run` to see the URLs without sending them.
