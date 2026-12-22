# Sagar Reddy — Developer Portfolio

### Full Stack Developer | Applied AI

[![Live Portfolio](https://img.shields.io/badge/Live-Portfolio-0078D4?style=for-the-badge&logo=github)](https://sagar13m.github.io/portfolio/)

A professional developer portfolio showcasing my experience in full-stack engineering, mobile application development, cloud infrastructure, Generative AI integration, and client-focused software solutions.

Built with React, TypeScript, Tailwind CSS, and Vite, the portfolio delivers an interactive, responsive experience highlighting my professional contributions, independent products, technical capabilities, and engineering work.

## Live Portfolio

**Website:** https://sagar13m.github.io/portfolio/

## Featured Projects

| Project | Description | Links |
|---|---|---|
| SplitArcX | AI-powered expense splitting and financial management application with voice input, receipt scanning and multi-currency support | [Website](https://splitarcx.com/) · [Google Play](https://play.google.com/store/apps/details?id=com.splitarcx.app) |
| Knowvia AI | Document intelligence platform featuring Retrieval-Augmented Generation (RAG), hybrid search, OCR and source-grounded answers | [Live Demo](https://knowvia-ai.duckdns.org/) · [GitHub](https://github.com/sagar13m/knowvia-ai) |

### Client Projects

- [Adharva Jewels](https://adharvajewels.com/) — Jewellery business website
- [BlackBeads](https://blackbeads.in/) — E-commerce platform
- [The First Craft](https://www.thefirstcraft.com/) — Business website
- [Magantix Solutions](https://www.magantixsolutions.com/) — Corporate website

## Portfolio Features

- Responsive, mobile-friendly design
- Interactive project showcases and screenshot galleries
- Animated technical architecture illustrations
- Professional experience and engineering case studies
- Interactive technology and skills visualization
- Light and dark theme support
- Simulated API-style developer console
- Downloadable resume
- SEO metadata and structured data
- Open Graph social sharing preview
- Static HTML pre-rendering
- GitHub Pages deployment

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React, TypeScript |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Icons | Lucide React, Simple Icons |
| Build Tool | Vite |
| Rendering | React Server Rendering, Static Pre-rendering |
| Version Control | Git, GitHub |
| Hosting | GitHub Pages |

## Project Structure

```text
portfolio/
├── app/
│   ├── public/
│   │   ├── assets/
│   │   ├── og.png
│   │   └── site.webmanifest
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── data/
│   │   ├── lib/
│   │   ├── sections/
│   │   ├── App.tsx
│   │   ├── index.css
│   │   ├── entry-server.tsx
│   │   └── main.tsx
│   └── index.html
├── scripts/
│   ├── prerender.mjs
│   └── release.mjs
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 24 or a compatible Node.js version
- npm
- Git

### Clone the Repository

```bash
git clone https://github.com/sagar13m/portfolio.git
cd portfolio
```

### Install Dependencies

```bash
npm ci
```

### Start Development Server

```bash
npm run dev
```

Open the local URL displayed in the terminal, normally:

```text
http://localhost:5173/portfolio/
```

### Type Checking

```bash
npm run typecheck
```

### Production Build

```bash
npm run build
```

The production-ready application is generated in the `dist/` directory, including pre-rendered HTML.

### Preview Production Build

```bash
npm run preview
```

## Deployment

The portfolio is hosted on GitHub Pages with HTTPS support.

**Production URL:** https://sagar13m.github.io/portfolio/

The Vite configuration uses `/portfolio/` as its base path to ensure that assets, screenshots, fonts and resume links resolve correctly.

### Generate Release Build

For Windows PowerShell:

```powershell
$env:SITE_URL = "https://sagar13m.github.io/portfolio/"
npm run release
```

For Linux or macOS:

```bash
SITE_URL=https://sagar13m.github.io/portfolio/ npm run release
```

The release script builds the application, generates pre-rendered HTML, and copies the production files to the repository root.

### GitHub Pages Configuration

| Setting | Value |
|---|---|
| Deployment Source | Deploy from a branch |
| Branch | main |
| Publishing Directory | / (root) |
| HTTPS | Enabled |

### Publish Updates

```bash
git add .
git commit -m "Update portfolio"
git push origin main
```

GitHub Pages publishes the updated production files after a successful deployment.

## Content Management

| Content | Location |
|---|---|
| Profile and professional experience | `app/src/data/content.ts` |
| Projects and technical skills | `app/src/data/content.ts` |
| UI sections | `app/src/sections/` |
| Reusable components | `app/src/components/` |
| Project screenshots and branding | `app/src/assets/` |
| Global styling and animations | `app/src/index.css` |
| Resume | `app/public/assets/` |
| SEO metadata | `app/index.html` |
| Social sharing image | `app/public/og.png` |

## Developer

**Gunduboyina Sagar Reddy**

Full Stack Developer | Applied AI

Hyderabad, India

- Portfolio: [sagar13m.github.io/portfolio](https://sagar13m.github.io/portfolio/)
- GitHub: [sagar13m](https://github.com/sagar13m)
- LinkedIn: [Gunduboyina Sagar Reddy](https://www.linkedin.com/in/gunduboyina-sagar-reddy/)
- Email: [sagargunduboyina@gmail.com](mailto:sagargunduboyina@gmail.com)