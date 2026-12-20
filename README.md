# LifeLink — Intelligent Road Accident Emergency Response Platform

An interactive React + Vite + Tailwind CSS prototype connecting automatic crash detection, a 30-second cancellation window, nearby responder alerts, ambulance routing, and advance hospital trauma notification.

> **Note:** This prototype uses simulated sensor telemetry, GPS coordinates (IIT Madras / Adyar / Guindy / Velachery corridor, Chennai), responder data, ambulance fleet data, and hospital readiness packets.

---

## Requirements

- **Node.js** `18.0.0` or higher (recommended: `20 LTS` or `22+`)
- **npm** `9+` (bundled with Node.js)
- **Git** (for pushing to GitHub)
- A modern web browser (Chrome, Edge, Firefox, or Safari)

---

## Tech Stack

- **UI Framework:** React `18.3`
- **Build Tool:** Vite `6`
- **Styling:** Tailwind CSS `3.4`, PostCSS, Autoprefixer
- **Icons:** Lucide React
- **Fonts:** Plus Jakarta Sans, JetBrains Mono (via Google Fonts)

---

## Getting Started (Local Setup)

1. **Clone the repository**
   ```bash
   git clone https://github.com/<your-username>/<your-repo-name>.git
   cd <your-repo-name>
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   Vite will start locally at `http://localhost:5173`.

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts Vite dev server with hot reload on port `5173` |
| `npm run build` | Creates optimized production bundle in `dist/` |
| `npm run preview` | Serves the production build locally for testing |

---

## Project Structure

```text
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── src/
    ├── main.jsx                       # Application entry point
    ├── App.jsx                        # Root shell & tab routing
    ├── index.css                      # Tailwind directives & custom utilities
    ├── components/
    │   ├── Navbar.jsx                 # Top navigation & quick SOS trigger
    │   ├── Footer.jsx                 # Site footer
    │   └── CountdownOverlay.jsx       # 30-second cancellation countdown modal
    ├── context/
    │   └── LifeLinkContext.jsx        # Shared simulation state & actions
    ├── data/
    │   └── mockData.js                # Locations, scenarios, responders, fleet & hospitals
    ├── pages/
    │   └── OverviewPage.jsx           # Complete overview & workflow landing page
    └── utils/
        └── audio.js                   # Web Audio API alert cues
```

### Current Implementation Status
- **Implemented:** Overview page, navigation shell, shared simulation context, 30-second countdown overlay, mock dataset, and audio cues.
- **Placeholders (Pending Pages):**
  - `src/pages/PrototypePage.jsx` (`Live Prototype` tab)
  - `src/pages/DashboardPage.jsx` (`Monitoring Dashboard` tab)
  - `src/pages/RespondersPage.jsx` (`Responders` tab)
  - `src/pages/HospitalsPage.jsx` (`Hospitals & Fleet` tab)

---

## Pushing This Project to GitHub

1. Create a new empty repository on GitHub (do **not** initialize with README or `.gitignore` since they are already included).
2. Run the following commands inside the project folder:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: LifeLink platform"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git push -u origin main
   ```

> **Tip:** `.gitignore` is already configured to exclude `node_modules/`, `dist/`, `.env*`, logs, and editor files.

---

## Deployment

- **Vercel / Netlify:** Connect the GitHub repository directly.
  - Build command: `npm run build`
  - Output directory: `dist`
- **GitHub Pages:** Set `base: '/<your-repo-name>/'` in `vite.config.js` before building and deploying `dist/`.
