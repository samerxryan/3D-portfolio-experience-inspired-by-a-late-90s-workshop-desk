# Samer Rayen Ncib — 3D Workshop Desk Portfolio

A responsive, scroll-driven 3D portfolio website for **Samer Rayen Ncib** — *Systems & Software Engineer | Cloud & DevOps Specialist | Multi-Platform Developer (Web, Mobile, Desktop)* — pairing a late-90s System 7 editorial interface with an interactive Three.js workbench.

![3D Workshop Desk Preview](public/images/desk-fallback.jpg)

---

## Highlights

- **Split-Screen Interactive 3D Desk (Desktop & Mobile)** — Sticky Three.js workbench on desktop and live inline 3D scene on mobile, running a single WebGL context at a time with automatic fallback if WebGL is unavailable.
- **Scroll-Driven Camera & Floppy Sync** — Camera keyframes glide between the Macintosh CRT, orange floppy caddy, cutting mat, and desktop Rolodex as you scroll. Hovering or clicking project cards highlights matching floppy disks and updates the live CRT screen.
- **Authentic Project Architecture Previews** — Each Work card and Case Study modal renders crisp, code-based architecture & terminal diagrams tailored to the exact project stack (no blurry raster placeholders).
- **About, Skills & Experience** — Framed portrait (`samer.pict`), interactive `stack.app` widget with custom SVG logos for all 16 technical skills, education, AWS Academy Graduate certification, and full experience ledger.
- **Tabbed Rolodex Contact & CV Drawer** — Interactive Email / LinkedIn / GitHub / Resume tabs synced with the 3D Rolodex card on the desk, plus direct PDF CV viewing and download.
- **Accessible & Config-Driven** — Semantic HTML, keyboard navigation, `prefers-reduced-motion` support, and a single editable config layer (`src/app/data/portfolio.config.ts`).

---

## Project Previews

| ERP & CI/CD Pipeline | OpenStack Private Cloud |
| :---: | :---: |
| ![ERP & CI/CD Pipeline](docs/screenshots/project-erp-cicd.svg) | ![OpenStack Private Cloud](docs/screenshots/project-openstack-cloud.svg) |

| Containers & Proxmox | Azure Infrastructure (IaC) |
| :---: | :---: |
| ![Containers & Proxmox](docs/screenshots/project-docker-proxmox.svg) | ![Azure Infrastructure (IaC)](docs/screenshots/project-azure-iac.svg) |

| AWS App Migration | Workshop Wall Poster |
| :---: | :---: |
| ![AWS App Migration](docs/screenshots/project-aws-migration.svg) | <img src="public/images/poster-workshop.jpg" alt="Workshop Wall Poster" width="320" /> |

> Want full-page browser screenshots here too? Capture `hero.png`, `work.png`, `about.png`, and `contact.png` from your deployed URL and drop them into `docs/screenshots/`.

---

## Tech Stack

- **Framework**: Angular 21 (zoneless, standalone components, signals, OnPush, SSR via `@angular/ssr`)
- **3D Graphics**: Three.js (`RoomEnvironment`, procedural meshes, dynamic CRT canvas texture, adaptive pixel ratio)
- **Styling**: Tailwind CSS v4, IBM Plex Mono, Silkscreen pixel font, Angular Material Icons
- **Server**: Express 5 Node SSR runtime (`src/server.ts`)
- **Tooling**: TypeScript, ESLint (`angular-eslint`), Vitest

---

## Project Structure

```text
├── docs/screenshots/          # SVG architecture previews for README
├── public/
│   ├── assets/aistudio/       # Portrait photo & downloadable CV PDF
│   └── images/                # 3D wall poster & WebGL fallback desk art
├── src/
│   ├── app/
│   │   ├── components/        # Header, DeskCanvas, ProjectPreview, Modals, SkillLogo, etc.
│   │   ├── data/              # portfolio.config.ts (single source of truth for all content)
│   │   └── three/             # Workshop Three.js scene, procedural models & textures
│   ├── index.html             # Document metadata & Google Fonts
│   ├── server.ts              # Express SSR entrypoint
│   └── styles.css             # Tailwind v4 theme & retro System 7 utilities
├── Dockerfile                 # Multi-stage production SSR container
└── package.json
```

---

## Getting Started Locally

### Prerequisites

- **Node.js** 20+ (22 recommended)
- **npm** 10+

### Install & Run

```bash
# Install dependencies
npm install

# Start development server on http://localhost:3000
npm run dev
```

### Lint, Build & Serve SSR

```bash
# Lint TypeScript & Angular templates
npm run lint

# Build production bundle (browser + SSR server)
npm run build

# Run production Express SSR server (default http://localhost:4000)
npm run serve:ssr:app
```

---

## Deployment

### Option 1: GitHub Pages (Automated with GitHub Actions)

This repository includes `.github/workflows/deploy.yml`, which automatically builds the static Angular bundle (`--configuration=github-pages`), sets the matching `--base-href` for your repository name (or `/` for `<username>.github.io`), adds `404.html` and `.nojekyll`, and publishes to GitHub Pages on every push to `main`.

1. Push this repository to GitHub (default branch: `main`).
2. Open your repository **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Open the **Actions** tab (or push a commit to `main`) — once **Deploy to GitHub Pages** turns green, your live URL appears right inside the workflow job and under **Settings → Pages**:
   - Project repo: `https://<username>.github.io/<repo-name>/`
   - User site repo (`<username>.github.io`): `https://<username>.github.io/`

You can test the exact static GitHub Pages bundle locally with:

```bash
npm run build:pages
```

### Option 2: Docker (Cloud Run, Railway, Fly.io, VPS)

This repository includes a multi-stage `Dockerfile` configured to serve the compiled Angular SSR app on `PORT` (default `4000`):

```bash
docker build -t samer-portfolio .
docker run -p 4000:4000 samer-portfolio
```

### Option 3: Node.js Hosting (Render, Railway, etc.)

- **Build command**: `npm install && npm run build`
- **Start command**: `npm run serve:ssr:app`
- **Environment variable**: `PORT` (automatically provided by most hosts)

### Customizing Content

All text, links, project descriptions, skills, education, and experience rows live in one file:

```text
src/app/data/portfolio.config.ts
```

---

## Contact

- **Email**: [samerrayenncib@gmail.com](mailto:samerrayenncib@gmail.com)
- **LinkedIn**: [linkedin.com/in/samer-ryan-ncib-984b9b278](https://www.linkedin.com/in/samer-ryan-ncib-984b9b278/)
- **GitHub**: [github.com/samerxryan](https://github.com/samerxryan)
