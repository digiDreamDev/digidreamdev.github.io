# digidreamdev.com

Public website of **DigiDreamDev**, Abdel's independent Android studio (AstroLens, LunoGrid, ScanSpend, Bunbreak games, more coming).
Plain static HTML, one stylesheet and one small JS file. No build step. Served by GitHub Pages at https://digidreamdev.com.

## Layout
| Path | What it is |
|---|---|
| `index.html` | Home page: hero, app cards with Play Store links, web games, "In the workshop", studio, support |
| `assets/site.css` | Styles for the home page (no inline styles, so the CSP needs no 'unsafe-inline') |
| `assets/site.js` | Sets the footer year only. Page text stays in the HTML |
| `privacy/<app>.html` | Privacy policies for apps, linked from Play Console |
| `CNAME` | `digidreamdev.com` (GitHub Pages custom domain). Never delete it. |
| `app-ads.txt` | AdMob authorized sellers file (must stay at the root) |
| `404.html` | Page for broken links |
| `sitemap.xml`, `robots.txt` | For search engines. Add every new page to `sitemap.xml`; `<lastmod>` = the day that page's own text last changed, never the build day. |
| `.github/workflows/indexnow.yml` | After each deploy, tells Bing and other IndexNow engines which pages have a new `<lastmod>`. The key file at the root is public by design; don't delete it. |

## Rules
- Public repo: no secrets, keys, personal emails or big media. Contact address on the site is `support@digidreamdev.com`.
- Content-Security-Policy is set in each page's `<meta>`. Scripts only from `/assets/`, fonts only from Google Fonts. Keep inline `<script>` out.
- Never change the Pages custom domain on the live site (breaks HTTPS until a new certificate is issued).
- `app-ads.txt` (AdMob) lives here at the root and also on aelharraj.github.io. Keep both identical. Never delete it: every app's Play website points here.
- Every external link gets `rel="noopener noreferrer"`.
- Every page carries the Cloudflare Web Analytics beacon (copy the last `<script>` before `</body>` from `index.html`) and its CSP must allow static.cloudflareinsights.com (script) and cloudflareinsights.com (connect).

## Preview locally
```
python -m http.server 8000
```

## Private notes
Status, decisions, accounts, DNS and how-to skills are in the PRIVATE ops repo, not here. Everything in this repo is published on https://digidreamdev.com, so never add notes, account names, IDs or links to private tools to it.
