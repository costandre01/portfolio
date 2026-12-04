# André Costa — Software Developer portfolio

React, TypeScript, Vite and Tailwind CSS. The existing blue palette, navigation rail, light/dark themes, native links and interactive galleries are retained.

## Development and validation

```sh
npm install
npm run dev
npm run lint
npx tsc -b
npm test
npm run build
npm run check:pages
npm run preview
```

Vitest, React Testing Library and user-event cover themes, keyboard activation, persisted preferences, blocked storage, image errors, gallery controls, dragging, resizing, reduced motion and recruitment navigation. These are jsdom component tests, not browser E2E or full accessibility certification. There is no Playwright E2E dependency. The existing tests remain; four navigation tests were added.

`check:pages` checks all seven prerendered pages: metadata, one H1, unique IDs, same-page and cross-page anchors, assets, PDF access, published/draft boundaries, project order, content scope, structured data, sitemap and robots. Its old Front-End positioning expectations were updated to the requested Software Developer positioning.

## Pages and content

- `/`: identity, main projects, compact CadSolid experience, core technologies and contact.
- `/about`: profile, full work history, education, skills, portfolio test scope, languages, CV and contact.
- `/projects`: Deskentra and Vekstoria first; two supporting academic projects below.
- `/projects/deskentra`, `/projects/vekstoria`, `/projects/3d-product-experience`, `/projects/iot-smart-home`: case studies, real screenshots, demo and repository links.

`src/data/profile.ts` shares the professional profile and real dates. `src/data/projects.ts` shares project content and publication state. Online Store and World Cup Manager remain unpublished drafts. Main project cards show a short stack; detail pages retain the complete stack.

Deskentra and Vekstoria use six compact blocks: overview, capabilities, system architecture, engineering decisions, quality/validation and project demonstration. Deskentra retains the supplied architecture information; its external repository was inaccessible without authentication. Vekstoria was checked against the current local source on 4 December 2026. No test counts, coverage or performance metrics were inferred.

Vekstoria's Play demo action remains `https://vekstoria.vercel.app/`. Local code includes a TypeScript rules engine, Vitest scenarios, browser auto-save/named saves, Node.js/Socket.IO multiplayer and a Capacitor Android project with an APK. Multiplayer and Android public availability are unconfirmed; neither was tested end to end. IoT continues to distinguish the original hardware system from its browser simulation.

Vekstoria uses six real screenshots captured by playing a build of `C:\Users\Andre Costa\Documents\Stuff\Projeto2\Vekstoria`: current board, combat, character inspection, travel decision, Anomaly event and mobile browser dice test. The board leads Home, cards, gallery and social metadata, with 640/960px WebP variants. Unreferenced old Vekstoria assets were retired. No game source was modified. Screenshots from the earlier local copy were discarded. Cards stay lazy-loaded, the first hero image retains high fetch priority, and dimensions reserve layout space. Other projects and the site design are unchanged.

## Identity, accessibility and navigation

All visitor content remains English. The Hero says Software Developer with React, TypeScript and C#/.NET, and provides direct project, PDF and email actions. CadSolid is described as CAM/CNC and C# post-processor work; earlier industrial roles are not counted as professional software development.

Skills are grouped as Core technologies, Software engineering and Additional experience. Unsupported AI/RAG/OCR/LLM emphasis was removed from the page and Person metadata. Repeated project descriptions were removed from About, and technical paragraphs were shortened instead of adding new marketing sections.

Mobile retains visible navigation. The fixed header and document minimum width were corrected to avoid scrollbars at 320px with desktop-style scrollbar gutters. Architecture flows turn vertical on narrow screens. The hero keeps its two preview links side by side on mobile. CV access is also available in the shared footer. Hover feedback, gallery keyboard controls, pointer interactions, native section navigation, focus indicators and reduced-motion behavior remain available. Essential content is immediately visible instead of waiting for a reveal animation.

## Static production and SEO

`npm run build` runs TypeScript, Vite and React server rendering, generating seven route documents, `404.html`, `.nojekyll`, sitemap and robots. React hydrates the real page HTML. No router dependency or SPA redirect workaround is required. Native links preserve browser history and direct requests.

For a GitHub Pages subpath, set `VITE_BASE_PATH` (for example `/portfolio/`) before build. URL helpers apply it to pages, screenshots, srcset candidates, galleries and the PDF. `npm run check:pages` uses the same base.

The production address defaults to `https://andre-costa-portfolio.vercel.app/` in `src/data/site.ts`. Canonical URLs, `og:url`, social image URLs, structured data and the seven-entry sitemap share that address. Image filenames containing spaces are URL-encoded. `robots.txt` declares the absolute sitemap URL. `VITE_SITE_URL` may override the address for another real deployment; the prerender rejects local/example hostnames and non-HTTPS URLs. Unique titles, descriptions, Open Graph/Twitter metadata and ProfilePage/Person, SoftwareSourceCode and CollectionPage structured data are preserved.

The original PDF at `public/cv/andre-costa-cv.pdf` is unchanged. The portrait retains its original 308 × 410 dimensions. CV buttons open the PDF in a new tab; the browser provides download controls.

CV review: the existing one-page PDF still says Front-End Developer and seeks a Front-End role. It does not yet include Deskentra or Vekstoria, and its CadSolid/previous industry dates (2025) differ from the confirmed web profile (February/January 2026). Its degree wording and IoT stack also differ from the current portfolio. The file remains accessible but is not fully aligned with the Software Developer positioning; updating it requires the user's authorization and confirmation of these discrepancies.

## External links and remaining manual work

A read-only HTTP check on 3 December 2026 returned 200 for all four demos, the profile, the 3D repository and the IoT repository. Deskentra and Vekstoria repository URLs returned 404 without authentication; confirm whether they are private, renamed or inaccessible, then provide the intended public source links. Existing destinations were preserved. LinkedIn returned 999, which blocks automatic verification and does not establish that the profile is invalid.

`node scripts/check-external-links.mjs` repeats the link check and writes `output/link-check.json`. It does not change external state. A 200 response confirms reachability, not every application workflow.

Audit artifacts, test screenshots, the read-only CV review render and the original text-count baseline are in `output/`, now excluded from Git. These are local evidence, not production site assets. `dist/` and `node_modules/` also remain ignored. Screenshots in `public/images/projects/` are actual site assets and should be included. Lighthouse results are local lab measurements; they do not represent production field data. No pre-change Lighthouse measurement was captured. No dependencies were added to package.json or the lockfile. Lighthouse and Sharp were run from the npm tool cache. No commit, push or deployment was performed.

## Validation results — 3 December 2026

All 17 tests, lint, TypeScript, build and the seven-page static checks passed. Browser checks covered 320, 375, 768, 1024 and 1440px with both themes; document and fixed-header overflow were corrected. Compact section navigation, theme keyboard activation and gallery controls were checked.

Lighthouse 13.7.0 measured 100 for Performance, Accessibility, Best Practices and SEO on Home mobile, Home desktop, Deskentra mobile and Vekstoria mobile. Home mobile LCP was 0.9s, TBT 40ms and CLS 0; the other measured pages had TBT 0ms and CLS 0. These are local lab results with no pre-change Lighthouse baseline. See `output/audit-summary.json` and the four HTML/JSON reports for measurements and remaining diagnostics.

The full Portuguese completion report, including changed files, removed redundancy, test scope and manual follow-up, is `output/recruitment-report.txt`.
