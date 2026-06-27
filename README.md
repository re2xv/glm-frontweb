# 🚀 CodeVoyage — Learn Web Development, Beautifully

A vibrant, **100% static** web-development learning platform built with plain
**HTML, CSS, and JavaScript** — no framework, no build step, no backend.
Perfect for dropping into a GitHub repo and publishing with GitHub Pages.

![CodeVoyage](https://img.shields.io/badge/HTML-CSS-JS-orange)

## ✨ Features

- **6 lively animated sections** that slide + blur-transition between each other
- **Home** — animated hero with floating code chips, drifting gradient orbs, and quick links
- **Learn** — 4 learning paths → 9 courses → 15 lessons, with progress tracking saved in your browser
- **Playground** — live HTML/CSS/JS editor with an instant sandboxed preview, 3 starter templates, and desktop/tablet/mobile sizing
- **AI Tutor** — "DevMentor", a local rule-based tutor that explains closures, flexbox, hooks, async/await and more — **runs entirely offline**, no API key needed
- **Progress** — stat cards, animated per-path bars, an SVG progress ring, and a 7-day activity chart (all hand-rolled, no libraries)
- **Challenges** — 5 auto-graded coding problems with hints, solutions, and points tracking

## 📁 What's inside

```
static-site/
├── index.html      ← page structure
├── styles.css      ← all styling + animations
├── app.js          ← navigation, learn, playground, progress, challenges
├── data.js         ← learning paths, courses, lessons, challenges
├── tutor.js        ← local AI-tutor knowledge base
└── README.md       ← this file
```

## 🌐 How to publish on GitHub Pages

### Option A — Drag & drop (fastest)

1. Go to **https://pages.github.com** and scroll to "GitHub Desktop" — or simpler:
2. Create a new GitHub repository, e.g. `codevoyage`.
3. Upload every file from the `static-site/` folder to the **root** of the repo
   (or to a `docs/` folder, your choice — see Option B).
4. In the repo: **Settings → Pages → Build and deployment → Source: Deploy from a branch**.
5. Choose the `main` branch and the `/root` folder (or `/docs` if you used that).
6. Click **Save**. Your site goes live at
   `https://<your-username>.github.io/codevoyage/` in ~1 minute.

### Option B — Command line (git)

```bash
# 1. create the repo on GitHub first, then:
git clone https://github.com/<your-username>/codevoyage.git
cd codevoyage

# 2. copy the contents of static-site/ into the repo root
cp -r /path/to/static-site/* .

# 3. commit & push
git add .
git commit -m "CodeVoyage static site"
git push

# 4. enable Pages: Settings → Pages → Branch: main / root → Save
```

### Run it locally

No server needed — just open `index.html` in your browser.
Or, for a tidier experience with relative paths:

```bash
# Python
python3 -m http.server 8000

# or Node
npx serve

# then visit http://localhost:8000
```

## 🔧 Customizing

- **Add lessons / paths / challenges** → edit `data.js`
- **Teach the tutor new topics** → add entries to the `KB` array in `tutor.js`
- **Change colors / theme** → tweak the CSS variables at the top of `styles.css`
- **Progress & solved challenges** are stored in `localStorage` under the
  `codevoyage.progress` and `codevoyage.solved` keys — they persist per-browser.

## 🤖 Upgrading the AI Tutor to a real LLM

The included tutor is a lightweight offline knowledge base, so it works on
static hosting like GitHub Pages with zero configuration.

To plug in a real language model later:

1. Run a small serverless function (e.g. on Vercel, Cloudflare Workers, or
   GitHub Pages can't run server code — pair it with a free API proxy).
2. In `tutor.js`, replace the `respond()` function body with a `fetch()` call
   to your endpoint that returns `{ reply: "..." }`.

## 📜 License

MIT — do whatever you like. Built with ❤️ for curious coders.
