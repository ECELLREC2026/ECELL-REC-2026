# E-Cell REC — Website

The digital home of **E-Cell REC**, the Entrepreneurship Cell of Raghu Engineering College.

A static-first website built with Next.js (App Router), React, TypeScript, Tailwind CSS 4 and Framer Motion, organized as a pnpm + Turborepo monorepo. No backend, database or admin dashboard is needed: all content lives in typed data files.

Project initiated on 21st of November 2026.

---

## Tech stack

| Area        | Tool                                   |
| ----------- | -------------------------------------- |
| Framework   | Next.js 16 (App Router, static output) |
| UI          | React 19 + TypeScript 5.9              |
| Styling     | Tailwind CSS 4 (CSS-first tokens)      |
| Motion      | Framer Motion 12                       |
| Icons       | Lucide React                           |
| Monorepo    | pnpm workspaces + Turborepo            |
| Lint        | ESLint 9 + `eslint-config-next`        |

## Repository structure

```
.
├── apps/
│   └── web/                   # The Next.js website
│       ├── public/            # Static files (logo, photos go here)
│       └── src/
│           ├── app/           # Routes: one folder per page
│           ├── components/    # Reusable UI, layout, motion and section components
│           ├── content/       # ✏️  All editable site content (typed data files)
│           └── lib/           # Small utilities
├── packages/
│   └── tsconfig/              # Shared TypeScript config
├── package.json               # Root scripts (run through Turborepo)
├── pnpm-workspace.yaml
└── turbo.json
```

### Pages

| Route          | Page                                                    |
| -------------- | ------------------------------------------------------- |
| `/`            | Home: hero, intro, initiatives, events, gallery, impact |
| `/about`       | Story, vision & mission, values, objectives, journey    |
| `/members`     | Faculty, leadership and core team                       |
| `/initiatives` | Programs, workshops, competitions                       |
| `/events`      | Upcoming and past events                                |
| `/gallery`     | Filterable gallery with a keyboard-accessible viewer    |
| `/resources`   | Curated guides, books, programs and tools               |
| `/faqs`        | Accessible accordion FAQs                               |
| `/contact`     | Email, location, socials and ways to get involved       |

## Getting started

**Requirements:** Node.js 20.9 or newer and pnpm 9.

If pnpm isn't installed, enable it with Corepack (`corepack enable`) or prefix the commands with `npx pnpm@9.15.4`.

```bash
pnpm install       # install all workspace dependencies
pnpm dev           # start the dev server → http://localhost:3000
```

### Scripts (run from the repo root)

| Command          | What it does                                |
| ---------------- | ------------------------------------------- |
| `pnpm dev`       | Start the development server                |
| `pnpm build`     | Production build (all pages pre-rendered)   |
| `pnpm start`     | Serve the production build                  |
| `pnpm lint`      | Run ESLint                                  |
| `pnpm typecheck` | Run the TypeScript compiler without emitting |

## Updating content

Everything editable lives in `apps/web/src/content/`. You don't need to touch any components.

| File             | Controls                                                    |
| ---------------- | ----------------------------------------------------------- |
| `site.ts`        | Name, logo, email, address, social links, join CTA          |
| `navigation.ts`  | Menu items and each page's hero tone (light/dark)           |
| `members.ts`     | Team groups and member profiles                             |
| `initiatives.ts` | Initiatives / programs                                      |
| `events.ts`      | Upcoming and past events                                    |
| `gallery.ts`     | Gallery items and categories                                |
| `resources.ts`   | Resource categories and links                               |
| `faqs.ts`        | FAQ categories, questions and answers                       |
| `about.ts`       | About page copy: story, vision, mission, values, journey    |
| `impact.ts`      | Home page outcomes and (verified) metrics                   |

The shapes of all content are defined in `content/types.ts`, so TypeScript flags missing or mistyped fields.

### Adding the official logo

1. Put the file in `apps/web/public/brand/`, e.g. `ecell-rec-logo.svg`.
2. In `content/site.ts`, set `logo.src` to `"/brand/ecell-rec-logo.svg"` and adjust `width`/`height`.

Until then, a typographic wordmark is shown. To change the favicon, replace `apps/web/src/app/icon.svg`.

### Adding photos

Any item with an optional `image` field (members, initiatives, events, gallery) shows designed placeholder artwork until you provide one:

```ts
image: { src: "/images/gallery/pitch-night.jpg", alt: "Students pitching to the judging panel" }
```

Put images in `apps/web/public/images/...`. They're optimized automatically by `next/image`. Suggested ratios: members 4:5, initiatives 16:10, events 4:3.

### Adding a real event

In `content/events.ts`, set `date: "2027-01-15"` (ISO format), `status: "upcoming"` or `"past"`, add an optional `registrationUrl`, and remove `isSample`.

## ⚠️ Placeholder content to replace before launch

The site deliberately avoids inventing official details. These are placeholders:

- **Email:** `ecell@example.com` in `site.ts`
- **Social links:** all `url: null` in `site.ts` (they show as "coming soon")
- **Members:** all entries are "To be announced" (`placeholder: true`)
- **Events:** all sample events (`isSample: true`) with "Date TBA"
- **Impact metrics:** `value: null` shows "TBA" in `impact.ts`
- **Gallery and other images:** placeholder artwork
- **About copy and initiative descriptions:** draft text, to be reviewed by E-Cell REC
- **Address:** verify the college address in `site.ts`

## Design system

Design tokens are defined once in `apps/web/src/app/globals.css` (`@theme`):

- **Colors:** `ink`, `charcoal`, `graphite` (dark), `paper`, `mist`, `fog` (light), plus brand `iris` (purple), `lavender`, `lilac`, `plum`
- **Type:** Bricolage Grotesque (display/body), Instrument Serif italic (accents, via the `accent` utility), JetBrains Mono (labels, via `eyebrow`). Fluid sizes: `text-mega`, `text-display`, `text-title`, `text-heading`, `text-lead`
- **Radii:** `rounded-xs` → `rounded-lg`, kept deliberately restrained
- **Layout:** `container-x` gives a centered container with a minimum 16px gutter

## Accessibility and performance

- Every page is statically pre-rendered. Client JavaScript is limited to interactive pieces (header, gallery, FAQ, animations).
- Semantic landmarks, a skip link, visible focus styles, `aria-current` navigation, an accessible accordion, and a focus-trapped gallery viewer with keyboard controls (Esc / ← / →).
- `prefers-reduced-motion` is respected by both Framer Motion and CSS animations.

## Deployment

The site works on any Next.js host (e.g. Vercel). Set the project root to `apps/web`, or keep the repo root and use `pnpm build`.
