# Personal Portfolio — Navy Professional

A responsive personal portfolio built with Next.js (App Router), TypeScript, Tailwind CSS v4 and Motion.
Design concept: **Navy Professional — Digital Identity**.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (all pages are statically generated)
npm run lint
```

## Editing content

All content lives in `src/data/` — UI components never need to change for content updates.

| File | What it holds |
| --- | --- |
| `src/data/profile.ts` | Name, headline, intro, photo, CV, email, About section, site URL |
| `src/data/socials.ts` | GitHub, LinkedIn, email and other links |
| `src/data/experiences.ts` | Experience timeline (Pelindo, FOIS) |
| `src/data/projects.ts` | Project cards and full case-study content |
| `src/data/skills.ts` | Skill groups (no percentages by design) |
| `src/data/achievements.ts` | Certifications, bootcamps, competitions |
| `src/data/navigation.ts` | Navbar items |

**Placeholders.** Any value wrapped in square brackets, such as `"[Full Name]"`, is a placeholder.
It is rendered with a dashed outline so unfinished content is easy to spot. Replace it with verified
information, or remove the entry. Nothing in this repository should be invented.

**Assets**

- Profile photo: add `public/images/profile.jpg`, then set `profile.photo` in `profile.ts`.
- CV: add `public/documents/cv.pdf`, then set `profile.cv.available = true`. Until then the button is shown as "coming soon" instead of a broken link.
- Project screenshots: add files under `public/images/projects/<slug>/`, then set `cover` and `caseStudy.gallery` in `projects.ts`. Without a cover, each project shows an illustrated cover drawn in the brand palette.
- Links in `socials.ts` without `href` are hidden from icon rows and shown as placeholders in the Contact section.

## Structure

```
src/
  app/                    # routes: /, /projects/[slug], sitemap.xml, robots.txt, 404
  components/
    layout/               # Navbar, Footer, Logo
    sections/             # Hero, About, Experience, Projects, Skills, Achievements, Contact
    projects/             # ProjectCard, ProjectCover, CaseStudy
    ui/                   # Buttons, tags, Reveal (motion), icons, placeholder-aware Content
  data/                   # all editable content
  lib/                    # types and helpers
```

## Design tokens

Defined in `src/app/globals.css` (`@theme`):

| Token | Value | Use |
| --- | --- | --- |
| `navy-950` | `#0B1730` | Primary text, buttons, dark sections |
| `navy-800` | `#142B4D` | Secondary dark surfaces |
| `steel-500` | `#3976B9` | Accent |
| `cloud` | `#F3F6FA` | Alternate section background |
| `slate-500` | `#64748B` | Secondary text |

Typography: Manrope (headings), Inter (body), JetBrains Mono (labels, dates, metadata), with fluid
`clamp()` sizes (`text-display`, `text-h1`, `text-h2`, `text-h3`, `text-lead`).

Motion is subtle (short fade-up reveals, card hover, navbar indicator, page fade) and fully disabled
for `prefers-reduced-motion`.

## Deploy

Import the repository in Vercel; no environment variables are needed. After deploying, set
`profile.siteUrl` to the final domain so the sitemap, robots and Open Graph URLs are correct.
