# Sagar Reddy — Developer Portfolio

Personalized adaptation of the supplied React, TypeScript, Tailwind CSS and Vite portfolio. Preserves the original name and title animation, API-style console, light/dark theme, skills orbit, case study layout, and pre-rendering workflow.

## Run locally

Use Node.js 24 (or another version compatible with the template's dependencies).

```powershell
npm ci
npm run dev
```

Open the local address printed by Vite, normally http://localhost:5173/.

## Build

```powershell
npm run build
npm run preview
```

The production build is pre-rendered into dist/. The original template's generated root HTML and assets are not included, so no old personal data is accidentally published.

## Update content

- Profile, experience, projects, skills and links: app/src/data/content.ts
- Colors and animations: app/src/index.css
- Resume: app/public/assets/Gunduboyina-Sagar-Reddy-Resume.pdf (unchanged supplied PDF; Knowvia AI is on the site but not listed in the resume yet)
- Profile identity card: app/src/sections/About.tsx (replace initials with your own photograph if desired)
- Page and social metadata: app/index.html; app/public/og.png

The console displays simulated local portfolio data, not live API requests. Diagrams are conceptual illustrations. Verify links and resume contact details before publishing. Set an absolute Open Graph image URL after choosing your final public site URL.

## GitHub Pages

Run npm run release to build and copy the generated files to the repository root. Commit and push them to your own repository. Enable GitHub Pages from the main branch and root directory. Edit source under app/, not generated files.

## Attribution and licensing

The supplied template was authored by Bibhab Mukhopadhyay (https://github.com/BIBHAB22/portfolio). The archive supplied did not include a license; obtain permission to publish or redistribute the adaptation if you do not already have it. The original author's personal photos, resume, project images and links are excluded from this adaptation. Knowvia AI adapts Manideep Karre's MIT-licensed RAG starter; required copyright and permission notices must be retained in the Knowvia repository.
