# Ritik Gupta · Portfolio

[Home](https://ritikgupta8.in/) · [Work](https://ritikgupta8.in/work/) · [About](https://ritikgupta8.in/about/) · [Photography](https://ritikgupta8.in/photography/) · [Contact](https://ritikgupta8.in/contact/)

My portfolio brings together full-stack and applied AI projects, my experience and a photography journal. Each page has its own Canvas 2D sky. Move the pointer or draw on a touch screen to trace a constellation with **Memory of Motion**. You can save the drawing as a PNG. The optional soundtrack starts only when you turn it on.

Built with React 18, TypeScript, Vite 6, Tailwind CSS 4 and Lucide. The site uses the browser history API for navigation. Vite generates a static HTML entry for each page so links work on a fresh visit or refresh.

## Run locally

Use Node.js 22.13 or newer in the 22.x line and npm. From the repository root, run these commands in PowerShell.

```powershell
npm ci
npm run dev
```

Open the URL printed by Vite, usually <http://localhost:5173/>. No environment file is required. The contact form uses the live Formspree endpoint, including in development. Submitting the form sends a real message.

## Check a release

```powershell
npm run lint
npm run typecheck
npm run build
npm test
npm run preview
```

Run the build before the tests. They inspect `dist/` for page metadata, the sitemap, domain settings, public documents and media. In the preview, check the project dialogs, keyboard and swipe navigation in the journal, sound controls and reduced-motion mode.

## Update content

| Where | What to edit |
| --- | --- |
| [Profile](src/data/content.ts) | Contact details, education, experience and skills |
| [Work](src/data/projects.ts) | Project stories, repositories, demos and screenshots. Set `selected` to feature a project on Home. |
| [Credentials](src/data/credentials.ts) | Verification links, public certificates and the Featured Builder badge |
| [Photography](src/data/photography.ts) | Captions, stories, alt text, locations, dates and image dimensions |
| [Pages](src/data/pages.ts) | Routes, titles and social descriptions |
| [Sky](src/sky.ts) and [scenes](src/scenes.ts) | Particle motion, interaction and page-specific layouts |

### How images are served

Files with the same name and different size suffixes let the browser choose a resolution for the screen. Keep each set together when replacing an image.

- **Journal** — Export a WebP at the largest available display width, then at 640 and 1280 pixels when those widths are smaller than the largest version. For example, `snow-ridge-640.webp`, `snow-ridge-1280.webp` and `snow-ridge-1920.webp` belong to one photo. Use the largest version’s dimensions in the journal data and remove camera and GPS metadata before publishing.
- **Projects** — Store a 640-pixel `-small.webp` preview and a 1260-pixel `.webp` screenshot under `public/work/`. The `shot` field holds the shared filename without the suffix or extension.
- **Badge** — The page loads a thumbnail and links to the full-size badge.

Everything in `public/` is copied to the website. Keep original photos, drafts, private documents and sign-in links outside the published files. Only the public résumé and selected certificates belong in the PDF set.

## Deployment

A push to `main` triggers [Deploy portfolio to Pages](https://github.com/Ritik-Gupta8/My-Portfolio/actions/workflows/static.yml). GitHub Actions runs `npm ci` and `npm run build`, then publishes `dist/` to [ritikgupta8.in](https://ritikgupta8.in/). Build output stays out of Git.

The custom domain is set in [CNAME](public/CNAME). When changing it, update `src/data/pages.ts`, `index.html`, `public/robots.txt` and the [release tests](tests/site.test.mjs) together. The build generates the sitemap.

## License

The source code uses the [MIT license](LICENSE). Personal writing and photography © 2026 Ritik Gupta. Inter and Space Grotesk are self-hosted with their [font licenses](public/fonts/). The optional instrumental track was created with Sound.
