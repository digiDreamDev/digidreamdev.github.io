# digidreamdev.com

Public website of **DigiDreamDev**, Abdel's independent Android studio (AstroLens, LunoGrid, ScanSpend, Bunbreak games, more coming).
Plain static HTML, CSS and one small JS file. No build step. Served by GitHub Pages at https://digidreamdev.com.

## Layout
| Path | What it is |
|---|---|
| `index.html` | Home page: hero, app cards with Play Store links, "In the workshop", follow/contact |
| `assets/site.js` | Renders the app cards (edit the `apps` array to add an app) |
| `privacy/<app>.html` | Privacy policies for apps, linked from Play Console |
| `CNAME` | `digidreamdev.com` (GitHub Pages custom domain). Never delete it. |
| `404.html` | Page for broken links |
| `sitemap.xml`, `robots.txt` | For Google. Add every new page to `sitemap.xml`. |
| `CONTEXT.md` | Running status, decisions and lessons. Read first, update last. |
| `PLAY-STORE-INFO.md` | Company details to reuse in Play Console and app About screens |

## Rules
- Public repo: no secrets, keys, personal emails or big media. Contact address on the site is `support@digidreamdev.com`.
- Content-Security-Policy is set in each page's `<meta>`. Scripts only from `/assets/`, fonts only from Google Fonts. Keep inline `<script>` out.
- Never change the Pages custom domain on the live site (breaks HTTPS until a new certificate is issued).
- `app-ads.txt` stays on aelharraj.github.io for now (Abdel, 2026-12-19). Do not add it here without his yes.
- Every external link gets `rel="noopener noreferrer"`.

## Preview locally
```
python -m http.server 8000
```
