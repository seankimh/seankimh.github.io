# Sean Kim — Portfolio V2

A redesigned, responsive software engineering and game development portfolio with interactive project artwork. Built from plain HTML, CSS, JavaScript, and SVG — no npm install, API keys, server, analytics, or build command required.

## What's inside

```text
index.html           Main website content
styles.css           Styling, layout, and animations
script.js            Interactive studio, demos, filters, and controls
assets/
  favicon.svg        Browser tab icon
  og-cover.svg       Social preview graphic
  Sean_Kim_Resume.pdf    Linked résumé
.nojekyll            Optional GitHub Pages configuration marker
README.md            These instructions
```

## Preview on your computer

Extract this ZIP and double-click `index.html`. Most interactions work without running a server. Google Fonts load when you have an internet connection; local fallback fonts work offline.

## Update an existing GitHub Pages website (easiest method)

1. Open the repository you already use for your portfolio, probably `https://github.com/seankimh/seankimh.github.io` or `https://github.com/seankimh/seankim-portfolio`.
2. Press **`.`** (the period key) on the repository page to open the GitHub `github.dev` web editor. Alternatively replace `github.com` with `github.dev` in the URL.
3. Extract this ZIP on your computer. In the editor, drag **the files and `assets` folder inside** the extracted ZIP into the **root** of the repository (the top level containing `index.html`). When asked, confirm replacement of existing files.
4. In the Source Control sidebar, enter `Redesign portfolio`, then select **Commit & Push** (or **Commit** followed by **Sync Changes**, depending on the editor).
5. If GitHub Pages is already enabled, wait for GitHub to redeploy. If not, go to **Settings → Pages → Build and deployment**, choose **Deploy from a branch**, select **main** and **/(root)**, and save.
6. Visit the GitHub Pages URL and refresh to see the new design.

**Important:** Do not upload the ZIP itself, and do not put another `seankim-portfolio` folder around the content. `index.html` must remain at the root for branch-root publishing.

## If you prefer Git commands

```powershell
# In your existing portfolio repository folder on your computer:
# 1. Copy the new portfolio files (including assets/) here, replacing old versions.
git add -A
git commit -m "Redesign portfolio with interactive graphics"
git push origin main
```

## How to edit

- **Bio, work, contact info, project URLs:** edit `index.html`.
- **Color palette:** edit the `:root` color variables at the top of `styles.css`. The palette is midnight ink (#0b1020), periwinkle (#bdc6ff), mint (#79e7c9), and muted lavender.
- **Interactive content and demo chart data:** edit `script.js`.
- **Resume:** replace `assets/Sean_Kim_Resume.pdf` with a newer résumé using the same filename, or update links in `index.html`.

## Interactive sections

- Hero module explorer: select Software / AI / Games; pointer parallax on desktop.
- Category filters on the project grid.
- MarketMind preview: buttons switch **illustrative, synthetic** market data; not connected to a financial market.
- Tetraviolence: animated pulse visualization; not a game recording and **plays no music**.
- DigiQuarium: color-changing illustration; does not mint blockchain tokens.
- Puricom: simulated moderation state; no real Discord messages are sent.
- Skills panel: accessible tabs; light/dark theme toggle; mobile menu; copy-email button.

Animations respect `prefers-reduced-motion`, and links/buttons work via keyboard. There are no external JavaScript dependencies.

## Before publishing

- Test all project URLs, especially if a repository is private, renamed, or a live demo has gone offline.
- Decide whether your linked résumé should expose the phone number that is in the supplied resume PDF.
- All project artwork on this website is original illustrative CSS/SVG, **not screenshots** of the actual applications. Swap in real screenshots or gameplay footage later if desired.

This project is meant to work on free GitHub Pages hosting without a paid domain or server.
