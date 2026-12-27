# Dristi Laskar · Orbit

An interactive React and Vite portfolio for electronics, AI/ML and research. The live ringed planet, moving spacecraft, animated project cards and Orbit Lab are drawn in code. The radio tuner is a silent navigator with six fictional presets. The site includes the supplied WebP portrait, CV and coauthored IIT Guwahati report. Its three project examples run in the browser. They explain the original projects without running Python, Ollama or a hardware simulator.

## Run on Windows in VS Code

1. Install [Node.js](https://nodejs.org/) 24 LTS, [Git](https://git-scm.com/downloads) and [VS Code](https://code.visualstudio.com/). Use Node 22.12 or newer.
2. In File Explorer, right-click the ZIP and choose **Extract All**. Open the extracted folder named **dristi-portfolio**. The folder containing this README and package.json is the project root.
3. In VS Code choose **File → Open Folder** and select that root. Choose **Terminal → New Terminal**. If PowerShell blocks npm.ps1, open a **Command Prompt** terminal using the dropdown beside the plus icon or use npm.cmd in place of npm.
4. Run these commands in order. The first install needs an internet connection.

```sh
node --version
npm --version
npm ci
npm run dev
```

5. Follow the Local URL printed by Vite, usually [http://localhost:5173](http://localhost:5173). Save a change in src/App.jsx to see hot reload. Press Ctrl+C to stop. Use the development server instead of double-clicking index.html.

## Check production locally

```sh
npm run build
npm test
npm run preview
```

Open the printed preview URL, usually [http://localhost:4173](http://localhost:4173). The build first bundles assets and then prerenders the portfolio into dist/index.html. Run the build before tests so the output check runs too. The built files use relative URLs so the same output works at a domain root or under a GitHub Pages project path.

## Contact form

No environment variables or API keys are required for the default email composer. **Open email draft** opens the visitor’s email app with the message and reply address filled in. The visitor must send the email. A copy-address button and plain email link are available if a mail app is missing.

To enable direct delivery without an email app, use the optional [Formspree integration](https://help.formspree.io/articles/building-your-form/submit-forms-with-javascript-ajax/).

1. Sign in to [Formspree](https://formspree.io/), create a form and verify the destination email. Review the provider’s submission handling and enable its spam controls.
2. Copy .env.example to .env.local in the project root. Fill in the public form ID that follows /f/ in the form endpoint. Use only the ID.
3. Set the same variable in Vercel under **Project → Settings → Environment Variables**. Restart development or redeploy after any change.

```dotenv
VITE_FORMSPREE_ID=your_public_form_id
```

4. The button changes to **Send message**. Send a test and confirm receipt in the provider dashboard and inbox. The form keeps the draft if the request fails or times out. Clear the variable and rebuild to restore email drafts.

All VITE_ variables are visible in the client. Never place tokens, account passwords or private API keys there. The local environment file is ignored by Git. No messages are stored by the portfolio.

## Create a GitHub repository and push

The CV contains a phone number and a link to the previous portfolio. The report credits both authors. Review those files before public release. A private repository can still back a public deployment.

1. Sign in to [GitHub](https://github.com/new). Use the intended personal account and create an empty repository named **NewPortfolio**. Choose Private if you want to keep the source private. Leave initialization with a README, license and .gitignore unchecked.
2. In the VS Code terminal at the project root, run the following. The remote shown uses the account in the CV. Replace it with the HTTPS URL GitHub displays if your owner or repository name differs. If Git asks for an identity, set your own Git name and verified email, then retry the commit.

```sh
git init -b main
git add .
git status
git commit -m "Build Dristi Laskar engineering portfolio"
git remote add origin https://github.com/DristiLaskar/NewPortfolio.git
git push -u origin main
```

3. Complete Git Credential Manager’s browser sign-in if prompted. Refresh GitHub and check that package.json and src are at the top level. If origin already exists, use **git remote -v** to check the destination before pushing. Do not overwrite an existing unrelated project.
4. For later changes, run the following from the same project.

```sh
npm run build
npm test
git add .
git status
git commit -m "Update portfolio"
git push
```

[GitHub instructions for importing a local project](https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github)

## Deploy to Vercel

1. Sign in to [Vercel](https://vercel.com/new) with GitHub. Choose **Add New → Project** if starting from the dashboard.
2. Give the Vercel GitHub integration access to the new repository and choose **Import** next to NewPortfolio.
3. Keep the repository root as the root directory. Select **Vite**. Use **npm ci** to install dependencies, **npm run build** for the build, and **dist** for the output. Select Node.js 24.x. The included vercel.json configures the build, output and caching headers.
4. Leave environment variables empty for the email composer, or set the optional public form ID above. Check deployment visibility and the personal information in public/ before deploying.
5. Click **Deploy**. Once the status is Ready, open the assigned domain in a private browser window. Verify the photo, both PDFs, case studies and contact path. Review deployment protection if the intended audience cannot access the link.
6. Keep main as the production branch. Push changes there for production deployments. Use a branch for preview deployments. Once you know your final URL, update the previous portfolio link in your original CV and replace the PDF in public/ using the same filename.

[Git deployment guide](https://vercel.com/docs/git) · [Vite on Vercel](https://vercel.com/docs/frameworks/frontend/vite)

## Source map

| File or folder | What to edit |
| --- | --- |
| index.html | Metadata, structured data, saved theme and bounded boot animation |
| public/ | Original portrait, CV, report, favicon and robots.txt |
| src/App.jsx | Navigation, bio, education, experience, research chart, skills, awards, contact |
| src/model.mjs | Links, project descriptions, results, skill filters and calculations |
| src/Observatory.jsx | Hero, portrait, radio navigation and Easter egg |
| src/Rotor.jsx and src/rotorScene.js | Lazy Three.js projection and interactive SVG rotor model |
| src/Projects.jsx and src/Demos.jsx | Project art, accessible dialogs and on-demand examples |
| src/Art.jsx | Animated vector illustrations and card flips |
| src/Journey.jsx | Page measurements, scroll timing and the spacecraft |
| src/planet.js and src/canvas.js | Projected sphere, orbital rings and shared animation scheduler |
| src/OrbitLab.jsx, src/orbits.js and src/physics.mjs | Lab controls, particle renderer and fixed-step missions |
| src/style.css and src/motion.css | Palettes, layout, animations and breakpoints |
| scripts/prerender.mjs | Static rendering step after Vite |
| tests/portfolio.test.mjs | Node tests for content, data, contact logic and built assets |

## Content and interaction notes

- The input CV supplies the contact details, grades, internship, certifications, achievements, repository links and AI Risk Manager AUC values. The CV and report in public/ are unedited. Update email and profile metadata in index.html as well as src/model.mjs if they change.
- The research chart separates the 97.50% teacher result in Table VI from the 98.75% result after compression in Table VIII. Edge hardware measurements and a corrected distillation run were pending. No deployment on hardware is claimed.
- The risk calculator uses illustrative inputs and the annual shortfall calculation from core/analysis.py. CodeAtlas traces the supplied backend/codeatlas/query/rag_engine.py. The processor demo uses unrounded medians from results/summary.csv of the supplied revised Verilog project. No URL was supplied for that project. Add a verified repo property to its entry if it becomes public.
- The diagram artwork is illustrative. The charts in the research section and coverage demo use the reported measurements. Skill filters show examples of use without assigning invented ratings.
- Select **Tune in** and drag the slider or use arrow keys to pick a section. Tap the planet three times for a Morse code Easter egg. Drag it or use arrow keys to spin it. Select **Try demo** on any project card. Open the full case study for more detail.
- Orbit Lab runs locally. In Gravity paint, drag a star or add up to five wells, switch palettes, and try repulsion. Save PNG opens a snapshot with a download link. In Missions, adjust angle and power, launch toward the green star and avoid planets. Five courses use the same solver as the tests. Launch counts last until replay or a page reload.
- The theme switch changes palettes and rendered scenes. The pause control stops decorative motion. Reduced motion starts paused and an explicit play or pause choice lasts for the tab session. Slow networks and data saving use cheaper rendering. An explicitly launched probe can still fly. Boot progress represents initialization. The prerendered HTML remains available if scripts load slowly.
- The original WebP portrait has a print effect applied in CSS. The rotor is a schematic. Fonts are bundled locally from Anton, DM Sans and IBM Plex Mono.

## Release checklist

- Test phone, tablet and desktop layouts, keyboard tabs, Escape in dialogs, theme persistence, touch scrolling, and all five skill filters.
- Test the CV and report from the deployed domain. Confirm the GitHub and LinkedIn destinations still match the intended profiles.
- Block the image or animation chunk in browser developer tools. A missing portrait shows the initials DL. The research explanation and chart work independently of the rotor bundle. Check the page with reduced motion enabled and a throttled connection.
- Run Lighthouse against the final domain for device-specific performance and accessibility measurements. Real-user Core Web Vitals require field traffic.
