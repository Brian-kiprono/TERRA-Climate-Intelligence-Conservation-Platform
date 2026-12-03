# TERRA — Climate Intelligence, Sustainability & Conservation Platform

## 1. Project Title
**TERRA** — A Next-Generation Climate Intelligence, Sustainability, and Conservation Platform.

## 2. Project Overview
TERRA is a multi-page React, TypeScript, and Vite web application combining interactive climate data visualizations, a MapLibre GL environmental atlas, conservation initiative directories, sustainability project briefs, editorial environmental journalism, transparent impact reporting, and a backend-ready Firebase architecture.

It operates immediately out of the box in **Local Demonstration Mode** with zero API keys or database setup required, while cleanly supporting **Connected Production Mode** via Firebase Authentication, Cloud Firestore, and Firebase Storage.

## 3. Product Vision
Environmental platforms should unite emotional documentary storytelling with scientific rigor. TERRA pairs editorial photography and long-form journalism with traceable dataset provenance, explicit distinction between historical measurements and demonstration records, and practical civic participation guides.

## 4. Main Features
- **Editorial Homepage (`/`)**: Full-bleed documentary hero photography, planetary reference baselines, featured conservation initiatives, journal spotlight, and impact transparency overview.
- **Climate Intelligence Explorer (`/climate`)**: Interactive Recharts line, area, and bar charts across 6 indicators (Surface Temperature Anomaly, Atmospheric CO2, Mean Sea Level, Renewable Electricity Share, Sample Canopy Recovery, Sample Biodiversity Corridor), region & time-range selectors, accessible data table toggle, CSV export, full dataset provenance cards, and an optional keyless **Open-Meteo ERA5** live reanalysis probe.
- **Interactive Ecosystem Map (`/map`)**: MapLibre GL JS atlas using keyless CARTO/OpenStreetMap raster tiles, layer filters (Initiatives, Sustainability Projects, Climate Stations), region/text search, site detail inspector, automatic offline SVG equirectangular projection fallback, and a full accessible geographic table.
- **Conservation Initiatives Directory (`/initiatives` & `/initiatives/:slug`)**: Search, category filter, region filter, sorting, progress tracking, photo gallery lightbox, and saved bookmarks.
- **Sustainability Projects Directory (`/projects` & `/projects/:slug`)**: Practical infrastructure deployments across solar agrivoltaics, upland peatland restoration, circular marine gear recovery, aquifer recharge, and low-carbon buildings.
- **TERRA Journal (`/journal` & `/journal/:slug`)**: Three-tier editorial layout, comfortable 68ch reading column, drop caps, reading progress bar, margin notes, pull quotes, and primary citations.
- **Impact Reporting (`/impact`)**: Interactive biome charts, methodology disclosures, print-ready PDF view, and downloadable plain-text audit dossiers.
- **Take Action (`/take-action`)**: Evidence-grounded participation guides with an interactive personal checklist and downloadable plan export.
- **About & Transparency (`/about`)**: Platform principles, scientific integrity charter, and an explicit statement distinguishing TERRA from any legal charity.
- **Contact (`/contact`)**: Zod-validated inquiry form with honeypot anti-spam check, honest local preview feedback, and a direct `mailto:` email client fallback.
- **Account & CMS Console (`/auth` & `/admin`)**: Firebase Auth integration with non-privileged local reader preview, plus an admin console with CRUD drafts, upload validation, contact inbox preview, and environment diagnostics.

## 5. Screenshots
To add screenshots for your repository showcase:
1. Run `npm run dev` and open `http://localhost:3000`.
2. Capture screenshots at `1440x900` (desktop) and `390x844` (mobile) and place them inside `docs/screenshots/`.
3. Reference them in Markdown:
   ```md
   ![TERRA Homepage](docs/screenshots/home.png)
   ```

## 6. Technology Stack
- **Frontend**: React 19, TypeScript 7 (strict mode), Vite 8, React Router DOM 7
- **Styling**: Pure CSS custom properties (`src/styles/tokens.css`) + Tailwind CSS v4
- **Data Visualization**: Recharts 3
- **Mapping**: MapLibre GL JS 6
- **Validation**: Zod 4
- **Icons**: Lucide React
- **Backend Adapters**: Firebase Web SDK 13 (Auth, Firestore, Storage — optional)
- **Testing & Linting**: Vitest, React Testing Library, ESLint 10

## 7. Architecture Overview
TERRA enforces a strict separation between UI pages, feature modules, service adapters, validation schemas, and datasets:
- **Mode A (Local Demonstration Mode)**: Activated automatically when `VITE_FIREBASE_API_KEY` is unset. All pages, filters, charts, map layers, and admin drafts run in memory without external credentials.
- **Mode B (Connected Production Mode)**: Activated automatically when `VITE_FIREBASE_*` variables are provided. Repositories read/write to Cloud Firestore, authentication uses Firebase Auth with custom claims (`admin` / `editor`), and uploads target Firebase Storage.

## 8. Folder Structure
```text
terra/
  firebase/
    firestore.rules
    storage.rules
    firestore.indexes.json
  public/
    robots.txt
    sitemap.xml
  src/
    app/
      providers/TerraProvider.tsx
      router.tsx
    assets/images/
    components/
      feedback/
      layout/
      navigation/
      ui/
    data/
    features/
      climate/
      maps/
    pages/
      About/ Admin/ Auth/ Climate/ Contact/ Home/
      Impact/ Initiatives/ Journal/ Map/ Projects/ TakeAction/
    schemas/
    services/
      auth/ climate/ config/ data/ firebase/ storage/
    styles/tokens.css
    types/terra.ts
    utils/formatters.ts
  tests/
  .env.example
  netlify.toml
  vercel.json
```

## 9. Prerequisites
- **Node.js**: Version 20 LTS or 22 LTS recommended (`node -v`)
- **npm**: Version 10+ (`npm -v`)
- **Git** & **Visual Studio Code** (recommended for local development)

## 10. Installation Instructions
```bash
git clone <your-repository-url>
cd terra-climate-platform
npm install
```

## 11. Local Development Instructions
Start the development server on port 3000:
```bash
npm run dev
```
Open `http://localhost:3000` in your browser. No `.env` file or API keys are required to run TERRA locally.

## 12. Windows and VS Code Setup
1. Install Node.js LTS from [nodejs.org](https://nodejs.org/) (check "Add to PATH").
2. Open the project folder in **Visual Studio Code** (`File -> Open Folder...`).
3. Open the integrated terminal (`Ctrl + \``) using PowerShell or Command Prompt.
4. Run:
   ```powershell
   npm install
   npm run dev
   ```
5. Recommended VS Code extensions: **ESLint** (`dbaeumer.vscode-eslint`), **Tailwind CSS IntelliSense** (`bradlc.vscode-tailwindcss`).
6. All npm scripts (`clean`, `lint`, `typecheck`, `test`, `build`, `preview`) use cross-platform Node tooling and work natively on Windows 10/11.

## 13. Environment Variables
Copy `.env.example` to `.env` only when connecting optional services:
```bash
cp .env.example .env
```
| Variable | Required | Purpose |
| :--- | :--- | :--- |
| `VITE_FIREBASE_API_KEY` | Optional | Firebase Web SDK API key |
| `VITE_FIREBASE_AUTH_DOMAIN` | Optional | Firebase Auth domain |
| `VITE_FIREBASE_PROJECT_ID` | Optional | Firebase project identifier |
| `VITE_FIREBASE_STORAGE_BUCKET` | Optional | Firebase Storage bucket |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Optional | Firebase messaging sender ID |
| `VITE_FIREBASE_APP_ID` | Optional | Firebase Web App ID |
| `VITE_MAP_STYLE_URL` | Optional | Custom MapLibre style JSON URL |
| `VITE_CONTACT_EMAIL` | Optional | Fallback `mailto:` recipient address |
| `VITE_CONTACT_API_ENDPOINT` | Optional | Custom POST endpoint for contact submissions |
| `VITE_ENABLE_LIVE_CLIMATE_ADAPTERS` | Optional | Toggle live Open-Meteo reanalysis queries (`true`/`false`) |

## 14. Local Demonstration Mode
When Firebase environment variables are empty:
- Historical climate baselines (NASA GISS, NOAA Mauna Loa, Satellite Altimetry, Ember/OWID) render immediately from bundled snapshots.
- Conservation initiatives, sustainability projects, and impact totals are explicitly tagged as **Demonstration Data**.
- Contact submissions validate via Zod and log to the session-only Admin Inbox without claiming remote delivery.

## 15. Firebase Configuration
1. Create a project in the [Firebase Console](https://console.firebase.google.com/).
2. Register a Web App and copy the public SDK config values into `.env`.
3. Add your local (`localhost`) and production domains under **Authentication -> Settings -> Authorized domains**.

## 16. Authentication Setup
1. Enable **Email/Password** sign-in in Firebase Authentication.
2. Assign `admin: true` or `editor: true` custom claims via the Firebase Admin SDK in a trusted server script—never grant admin privileges from client code.

## 17. Firestore Setup
1. Provision Cloud Firestore in production mode.
2. Deploy indexes from `firebase/firestore.indexes.json` and collections (`initiatives`, `projects`, `articles`, `climate_datasets`, `impact_reports`, `users`, `contact_submissions`).

## 18. Storage Setup
Enable Firebase Storage and upload media only through validated paths (`terra-media/initiatives`, `projects`, `articles`, `reports`).

## 19. Security Rules
Deploy the bundled rules before going live:
```bash
firebase deploy --only firestore:rules,storage
```
- `firebase/firestore.rules` enforces public read for published content, strict user ownership on `/users/{uid}`, validated public creation on `/contact_submissions`, and server-claim checks for editors/admins.
- `firebase/storage.rules` enforces MIME allowlists (`jpeg`, `png`, `webp`, `avif`, `pdf`) and size caps (5 MB images / 15 MB PDFs).

## 20. External API Integration Instructions
- **Open-Meteo Historical Weather API (`archive-api.open-meteo.com`)**: Keyless, free for non-commercial open use (CC BY 4.0), CORS-enabled, cached in memory per session, with automatic error handling when offline.

## 21. Climate Data Sources
- **NASA GISS Surface Temperature Analysis (GISTEMP)**: Public Domain historical reference snapshot.
- **NOAA Global Monitoring Laboratory (Mauna Loa CO2)**: Public Domain annual baseline snapshot.
- **NASA / Satellite Altimetry Synthesis**: Public Domain sea level baseline snapshot.
- **Our World in Data / Ember**: CC BY 4.0 electricity generation mix snapshot.
- **TERRA Demonstration Datasets**: Illustrative canopy and bioacoustic models explicitly marked as Demonstration Data.

## 22. Map Provider Configuration
TERRA uses **MapLibre GL JS** with keyless OpenStreetMap/CARTO Positron raster tiles by default (`basemaps.cartocdn.com`). If WebGL or external tile servers are unavailable, the map switches gracefully to an interactive SVG equirectangular coordinate projection. Set `VITE_MAP_STYLE_URL` in `.env` to use a custom vector style.

## 23. Image Management
High-resolution documentary environmental images reside in `src/assets/images/` and are served with explicit width/height attributes, lazy loading (`loading="lazy"`), `referrerPolicy="no-referrer"`, and resilient fallback containers.

## 24. Testing Instructions
Run the Vitest + React Testing Library suite:
```bash
npm run test
```

## 25. Linting & Typechecking Instructions
`npm run lint` runs strict TypeScript checks (`tsc --noEmit`) alongside ESLint on JS config files (compatible with TypeScript 7):
```bash
npm run lint
npm run typecheck
```

## 26. Production Build Instructions
Build and preview the production bundle locally:
```bash
npm run build
npm run preview
```

## 27. Vercel Deployment
`vercel.json` is preconfigured with SPA route rewrites and security headers (`Strict-Transport-Security`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `Content-Security-Policy`).
1. Push your repository to GitHub.
2. Import the repository in Vercel (`Framework Preset: Vite`, `Build Command: npm run build`, `Output Directory: dist`).
3. Add any optional `VITE_*` environment variables in Vercel Project Settings.

## 28. Netlify Deployment
`netlify.toml` is preconfigured with SPA redirects (`/* -> /index.html 200`) and security headers.
1. Connect your GitHub repository in Netlify.
2. Netlify automatically detects `npm run build` and `dist`.
3. Add any optional `VITE_*` environment variables under Site Configuration -> Environment variables.

## 29. Security Considerations
- Zero private keys or service-account credentials are ever placed in `VITE_*` variables or frontend code.
- All dynamic external URLs are verified via `isSafeHttpUrl` to block `javascript:` and `data:` schemes.
- CSV exports neutralize formula-injection prefixes (`=`, `+`, `-`, `@`).
- Uploads validate MIME type, file size, and sanitize filenames.
- Security headers are declared in both `vercel.json` and `netlify.toml`.

## 30. Performance Optimization
- Route-based `React.lazy()` code splitting ensures heavy charting (`recharts`) and mapping (`maplibre-gl`) bundles are only downloaded when `/climate`, `/impact`, or `/map` are visited.
- Off-screen photography uses native lazy loading with fixed container aspect ratios to prevent Cumulative Layout Shift (CLS).

## 31. Troubleshooting
- **Blank Map Tiles on Corporate Firewall**: Click the globe button in the top-right map toolbar to switch to the built-in offline equirectangular coordinate view.
- **Port 3000 Already In Use**: Stop conflicting processes or launch Vite on another port (`npx vite --port=3005`).

## 32. Known Limitations
- In Local Demonstration Mode, records created in the Admin Console live only in browser memory and reset on full page reload.
- Live external climate fetching relies on client network access to `archive-api.open-meteo.com`.
- Automated browser end-to-end Playwright scripts are omitted when browser binaries are unavailable; Vitest + JSDOM integration tests and live Chromium console inspection verify runtime behavior.

## 33. Future Development Opportunities
- Automated scheduled ingestion of live NOAA/NASA datasets via Cloud Functions.
- Server-side PDF audit generation and signed storage URLs.
- Multi-language editorial localization.

## 34. Contribution Guidelines
1. Fork the repository and create a feature branch (`git checkout -b feat/your-feature`).
2. Ensure `npm run typecheck`, `npm run lint`, `npm run test`, and `npm run build` all pass cleanly.
3. Open a pull request describing your changes and data provenance updates.

## 35. License Information
Licensed under the **MIT License**. See [`LICENSE`](./LICENSE) for full terms.
