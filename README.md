# akshit-portfolio — SRE Mission Control

Advanced single-page portfolio for **Akshit Malik**, themed like an SRE's world: terminal boot sequence, live SLO dashboard, CI/CD pipeline timeline, postmortem-style project cards, and a fully interactive terminal.

**Stack:** vanilla HTML/CSS/JS — zero frameworks, zero build step, ~60 KB total. Works on any static host.

---

## 1. Test locally

Option A — just open it:

```
open index.html
```

Option B — proper local server (recommended, matches real hosting):

```
cd ~/Desktop/akshit-portfolio
python3 -m http.server 8080
# open http://localhost:8080
```

### What to try
- Watch the **boot sequence** (ESC or click to skip; it only plays once per browser session — open a new private window to replay).
- Scroll: nav highlights sections, progress bar on top, pipeline line fills.
- **Interactive terminal** section: type `help`, `whoami`, `skills`, `sudo hire-me`, `chaos`, `ping`, `rm -rf /`.
- **Konami code** anywhere: ↑ ↑ ↓ ↓ ← → ← → B A → chaos monkey.
- Open browser DevTools console for a hidden message.
- Resize to phone width — hamburger menu, cards restack.
- The `curl -O resume.pdf` button downloads your ATS resume.

---

## 2. Host for FREE

### Option 1 — GitHub Pages (recommended; replaces your current site)

Your current site lives at `akshitmalik21.github.io/akshit.github.io`. Two ways:

**A. Replace the old repo's content (keeps the same URL):**
```
cd ~/Desktop/akshit-portfolio
git init
git add .
git commit -m "feat: new SRE mission-control portfolio"
git remote add origin https://github.com/akshitmalik21/akshit.github.io.git
git branch -M main
git push -f origin main
```
Then in the repo: Settings → Pages → confirm Source = `main` branch, `/ (root)`.
Live in ~1 minute at the same URL.

**B. Better — get the clean root URL `akshitmalik21.github.io`:**
1. Create a new repo named exactly `akshitmalik21.github.io` (public).
2. Push this folder to it (same commands, different remote).
3. Site auto-publishes at **https://akshitmalik21.github.io** — no subpath, cleaner on a resume.
4. Optionally delete/archive the old `akshit.github.io` repo, or add a redirect `index.html` there.

### Option 2 — Netlify Drop (fastest, zero git)
1. Go to https://app.netlify.com/drop
2. Drag the `akshit-portfolio` folder onto the page.
3. Done — instant URL like `akshit-sre.netlify.app` (rename in Site settings).
Free tier: 100 GB bandwidth/month, HTTPS automatic.

### Option 3 — Cloudflare Pages (best performance globally)
1. https://pages.cloudflare.com → Create project → connect the GitHub repo (or direct upload).
2. Build settings: **none** (no framework, output dir = `/`).
3. URL: `akshit.pages.dev`. Unlimited bandwidth on free tier.

### Option 4 — Vercel
1. https://vercel.com/new → import repo or `npx vercel` from the folder.
2. Framework preset: **Other**. Deploys to `akshit.vercel.app`.

### Custom domain (optional, ~$10/yr)
Buy `akshitmalik.dev` (or `.in`, ~₹300–800/yr on Namecheap/Cloudflare/GoDaddy):
- **GitHub Pages:** repo → Settings → Pages → Custom domain → add CNAME record `akshitmalik21.github.io` at your DNS.
- **Netlify/Cloudflare/Vercel:** add domain in dashboard, follow the two DNS records they show.
All of them give you free HTTPS automatically.

### Recommendation
GitHub Pages Option B (root URL). It's free forever, the URL looks professional, and recruiters can also see the source repo — the code itself is part of your proof-of-skill (semantic HTML, IntersectionObserver, canvas, a11y/reduced-motion support, no frameworks).

---

## 3. Maintaining it

| What | Where |
|---|---|
| Resume file | replace `resume/Akshit_Malik_SRE_Resume_ATS.pdf` (keep the filename, or update the 2 links in `index.html` + 1 in `script.js`) |
| Roles/metrics text | `index.html` — sections are clearly commented |
| Typing-effect phrases | `script.js` → section 5 `roles[]` |
| Terminal commands | `script.js` → section 11 `CMDS` object |
| Colors/theme | `style.css` → `:root` variables at top |
| Boot log lines | `script.js` → section 1 `lines[]` |

## 4. Built-in quality details (talk about these in interviews)
- IntersectionObserver-driven reveal + counters (no scroll-jank listeners for animation)
- Canvas particle mesh capped at 30 fps to be battery-friendly
- `prefers-reduced-motion` fully respected (boot skipped, animations disabled)
- Mobile-first responsive, coarse-pointer detection disables tilt/glow on touch
- Zero external JS dependencies → no supply-chain surface, ~60 KB total
- Semantic HTML + aria labels; keyboard-usable terminal with history (↑/↓, Ctrl+L)
- SEO/OpenGraph meta + SVG favicon
