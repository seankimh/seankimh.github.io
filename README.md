# Sean Kim — Portfolio Website

A responsive, accessible personal portfolio for Sean Kim, built with plain HTML, CSS, and JavaScript and ready for free hosting on GitHub Pages. No `npm install`, build commands, API keys, or paid services are required.

## Preview locally

Double-click `index.html` in a browser, or launch a local server:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000/.

## Deploy to GitHub Pages (free)

1. Log into the GitHub account `seankimh`.
2. Create a **public** repository named **`seankimh.github.io`** (this exact repo name is required for the clean user-site URL).
3. Upload the **contents** of this folder to the **root** of that repository—`index.html`, `styles.css`, `script.js`, `assets/`, and `.nojekyll` should be at the root.
4. Commit the files to the `main` branch.
5. Open **Settings → Pages** in that repository. Under **Build and deployment**, select **Deploy from a branch**, `main`, and `/(root)`; click **Save**.
6. Once GitHub indicates the deployment succeeded, visit **https://seankimh.github.io/**.

To publish updates, edit files and push/commit to `main`. GitHub Pages will republish automatically.

### Deploy from PowerShell (alternative)

Create the empty public GitHub repository first, then from a local copy of this directory:

```powershell
git init
git add .
git commit -m "Launch portfolio website"
git branch -M main
git remote add origin https://github.com/seankimh/seankimh.github.io.git
git push -u origin main
```

Then enable Pages under repository Settings as described above.

## Make edits

- **Text, project links, experience** → `index.html`
- **Colors, typography, mobile layout** → `styles.css` (main accent is `--accent`)
- **Filtering, mobile navigation, scroll effects** → `script.js`
- **Downloadable PDF resume** → `assets/Sean_Kim_Resume.pdf` (replace with your newest version)
- **Favicon & social sharing cover** → SVG files in `assets/`

## Links used

- GitHub: https://github.com/seankimh
- LinkedIn: https://www.linkedin.com/in/sean-kim-2b757a239
- MarketMind AI: https://github.com/seankimh/MarketMindAI_V1
- DigiQuarium: https://github.com/seankimh/DigiQuarium
- DigiQuarium demo: https://digiquarium.netlify.app/ (check availability before public launch)
- Tetraviolence: https://ziou.itch.io/tetraviolence (downloadable game, not an in-browser playable game)
- Puricom Bot: https://github.com/seankimh/PuricomBot

## Privacy and content checklist

- The attached resume PDF comes from your November 2026 resume and includes your phone number. Remove the number from a public copy if you prefer not to publish it.
- The MarketMind visual is a **stylized illustration**, not a live trading-data feed.
- The DigiQuarium demo link wasn't reachable during preparation; confirm that it works or remove the demo link.
- Never upload API keys, passwords, or private company source code.
- PVH work is described at a high level; proprietary source is not included.
