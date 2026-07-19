# Lenin Valentine — Portfolio

A static portfolio site (plain HTML/CSS/JS — no build step, no framework) covering about, skills,
experience, projects, research, awards, and contact.

## Files

```
portfolio/
├── index.html                 # all page content
├── style.css                  # styling
├── script.js                  # boot-console effect, role typewriter, nav
├── assets/
│   └── Lenin_Valentine_Resume.pdf   # replace with your latest resume, same filename
└── README.md
```

## Preview locally

No build tools required. Either:

- Double-click `index.html` to open it directly in a browser, **or**
- Serve it locally (recommended, avoids some browser file:// restrictions):
  ```bash
  cd portfolio
  python3 -m http.server 8000
  ```
  then open `http://localhost:8000`.

## Deploy to GitHub Pages (project site)

1. Create a new GitHub repository, e.g. `portfolio` (or reuse an existing one).
2. Push these files to the repo root:
   ```bash
   cd portfolio
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/LeninValentine06/portfolio.git
   git push -u origin main
   ```
3. On GitHub: go to the repo → **Settings** → **Pages**.
4. Under **Build and deployment** → **Source**, choose **Deploy from a branch**.
5. Under **Branch**, select `main` and folder `/ (root)`, then **Save**.
6. Wait a minute, then your site is live at:
   ```
   https://leninvalentine06.github.io/portfolio/
   ```

### Deploy as your primary GitHub Pages site (username.github.io)

If you'd rather have this live at `https://leninvalentine06.github.io/` directly:

1. Create a repository named **exactly** `LeninValentine06.github.io`.
2. Push these files to its root (same steps as above).
3. Pages is enabled automatically for this repo — no Settings step needed.
4. Site is live at `https://leninvalentine06.github.io/`.

## Updating content

Everything is in `index.html` — text is organized by section (`About`, `Skills`, `Experience`,
`Projects`, `Research`, `Awards`, `Contact`) with clear HTML comments marking each block. To update:

- **New project** — copy an existing `<article class="project-card">...</article>` block under
  `#projects` and edit its contents.
- **New role** — copy a `<article class="tl-item">...</article>` block under `#experience`.
- **Resume** — replace `assets/Lenin_Valentine_Resume.pdf` with your latest PDF, keeping the same
  filename (or update the `href` in the "Download Resume" button in `index.html`).
- **Contact details / links** — edit the `<footer class="footer" id="contact">` block at the bottom
  of `index.html`.
- **GitHub repo links** — each project card has a `link-pill` anchor with `href="#"` as a
  placeholder; point these at your actual repos.

## Notes

- Fonts (IBM Plex Mono / IBM Plex Sans) load from Google Fonts via CDN — no local font files needed.
- The site is fully responsive (mobile nav collapses into a hamburger menu) and respects
  `prefers-reduced-motion` for the typing/boot animations.
- No analytics, cookies, or external scripts beyond the Google Fonts stylesheet.
