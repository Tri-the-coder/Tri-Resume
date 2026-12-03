# Trijeet Halder — 3D Interactive Portfolio

Interactive 3D résumé and project showcase for **Trijeet Halder** — SaaS Developer & AI Automation Engineer (Bangladesh).

The scroll-driven 3D scene (React Three Fiber, the original `.glb` character and its pre-baked camera animation) sits behind an English content layer built from a single data file. A downloadable A4 PDF résumé is generated from the same data.

Forked from the open-source `sen-3d-resume` project (MIT). See [`LICENSE`](LICENSE) and [`NOTICE`](NOTICE) for attribution and content ownership.

## Stack

React 18 · TypeScript · Vite 5 · @react-three/fiber · @react-three/drei · @react-three/postprocessing · three · framer-motion · zustand · ReportLab (PDF generation, Python)

## Quick start

```bash
cd web
npm install
npm run dev        # http://localhost:5173
```

Other scripts (run inside `web/`):

```bash
npm run build      # type-check (tsc -b) + production bundle → dist/
npm run preview    # serve dist/ locally
npm run typecheck  # TypeScript only
npm run lint       # ESLint
```

Node.js 20+ is required.

## Editing content

All résumé content lives in **`web/src/data/resume.json`**. The website and the PDF both read it.

| Section | JSON key |
| --- | --- |
| Name, title, intro, location | `person` |
| Hero call-to-action labels | `cta` |
| Contact (only verified fields) | `contact` |
| Experience timeline (5 entries, mapped to camera focus points) | `experience` |
| Awards, university partnership, learning experience, media feature | `recognition` |
| Projects | `projects` |
| Skill groups | `skills` |
| Education, certifications, languages | `education`, `certifications`, `languages` |

Typed accessor: `web/src/data/resume.ts`.

Keep `experience` at exactly 5 entries. The camera path is pre-baked to 5 focus anchors (`web/src/data/focusPoints.ts`). Changing the count requires updating the anchors in the `.glb` as well.

## Generating the PDF résumé

```bash
cd web
pip install reportlab      # Python 3.10+ recommended
python3 scripts/build_resume_pdf.py
```

This writes `web/public/resume.pdf`, which the site serves at `/resume.pdf` and copies into `dist/` on build. Re-run it after every edit to `resume.json`.

## Deployment

`vite.config.ts` uses `base: './'`, so `dist/` works from any subdirectory.

```bash
cd web
npm run build      # → web/dist/
```

Upload `web/dist/` to any static host (GitHub Pages, Cloudflare Pages, Netlify, Vercel). The included workflow `.github/workflows/deploy.yml` deploys to GitHub Pages on push to `main`. Review it before enabling. This repository has not been deployed.

## Project layout

```
web/
  src/
    App.tsx             Hero, 3D canvas, layout
    data/resume.json    Single source of truth (site + PDF)
    data/resume.ts      Typed accessor
    data/focusPoints.ts Camera focus anchors (5)
    scene/              3D scene (unchanged engine)
    ui/                 SiteNav, Resume (timeline + recognition + skills + education),
                        Works (projects + detail dialog), Contact (+ footer)
    styles.css          3D overlay styles
    site.css            Content layer styles, responsive and reduced-motion rules
  public/
    models/me.glb       3D character + camera animation (preserved)
    resume.pdf          Generated résumé
  scripts/build_resume_pdf.py
```

## Known limitations

- The `me.glb` character still depicts the original upstream author. Replace it before publishing (see `NOTICE`).
- The `tutor/` folder still contains the upstream tutorials, which are in Chinese. They are not part of the website.
- The camera-to-timeline sync and the 3D effects were not checked visually in a browser (see the verification report).
