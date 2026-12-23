# sarmedrizvi.com

Static site for Sarmed Rizvi, AI consultant and co-founder of Impleko.

```
npm install
npm run build   # writes the site to dist/
npm run dev     # build and serve on http://localhost:3100
```

Source is in `src/` (pages, content, insights in markdown); static files in `public/` are copied into `dist/`.
`dist/.htaccess` (Apache/Hostinger) and `dist/vercel.json` carry the redirects for old URLs.
