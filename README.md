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
| `/`            | Home: hero, what we run, statement, events, gallery     |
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
| `funding-guide.ts` | Funding notes (terms, sources, checklist) on the Resources page |
| `faqs.ts`        | FAQ categories, questions and answers                       |
| `about.ts`       | About page copy: story, vision, mission, values, journey    |

The shapes of all content are defined in `content/types.ts`, so TypeScript flags missing or mistyped fields.

### Logo

The official E-Cell logo is at `apps/web/public/brand/ecell-rec-logo.png`, taken from the IIC event reports. It's inverted to white automatically in the dark footer. To replace it, for example with a higher-resolution SVG, update `logo` in `content/site.ts`. The Raghu Engineering College and IIC logos in the same folder appear on the About page. To change the favicon, replace `apps/web/src/app/icon.svg`.

### Sources of real content

Event details, results and photos come from two official IIC event reports:
- *Eureka! Road to Enterprise 2026*
- *Funding Essentials for Student Startups*

Participant contact details in those reports are deliberately **not** published.

### Adding photos

Any item with an optional `image` field (members, initiatives, events, gallery) shows a plain labelled placeholder until you provide one:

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
- **Members:** the two faculty coordinators are "To be announced" (`placeholder: true`)
- **Eureka 2026:** exact date not yet published (the report says "to be inserted"). There are no photographs yet.
- **Funding Essentials:** the report marks the title, date (29 Aug 2026) and speaker details as "[confirm]".
- **Upcoming events:** Build & Deploy (2 January 2027) still needs its venue. After it runs, set its `status` to `"past"`.
- **Freshie Intro '26 and Social Media Challenge:** Instagram gives no event dates.
- **Photos:** initiatives and faculty portraits still use labelled placeholders.
- **About copy and initiative descriptions:** draft text, to be reviewed by E-Cell REC
- **Address:** verify the college address in `site.ts`

## Design system

Design tokens are defined once in `apps/web/src/app/globals.css` (`@theme`).

- **Direction: smoke & violet, sticker-pop** (after sweet-tape.com). Flat, full-bleed colour sections that meet on curved edges (`Edge`: arch, dip, hang, wave); giant condensed capitals; round stickers (`Sticker`) and tilted, taped photo cards; smooth inertial scrolling (`SmoothScroll`).
- **Colors (OKLCH, hue ≈ 290–300):** `paper` grey-lilac (the page), `sand` near-white (cards, alternate sections), `stone`, `line`, `charcoal` near-black (bands, footer), `orchid` light violet and `periwinkle` pale violet (pop band, stickers); text `ink`, `ink-soft`, `muted`; `accent` for links/buttons with `on-accent`. `.on-dark` lightens text and accent for the dark bands. Every text pair is WCAG AA or better; don't put `muted` on orchid. Never use opacity modifiers.
- **Type:** Barlow Condensed 800 in capitals for page and section titles (`text-giant`, `text-mega`, `text-display`, `text-title`), tight leading, never negative tracking. Inter Tight, sentence case, for everything else, including subtitles.
- **Radii:** square or 2–4px (`rounded-xs`, `rounded-sm`). No pills or squircles.
- **Spacing:** a strict 4px grid. Use whole Tailwind steps only (`p-4` = 16px), never half steps such as `p-1.5`.
- **Layout:** `container-x` gives 16 / 32 / 48px gutters and respects device safe areas. `touch-target` gives small links a 44px hit area. `scrollbar-gutter: stable` stops layout shift when scroll is locked.

### Design rules

- Violet is the accent: buttons, the active nav marker, links and focus rings. Hovers use a small springy overshoot (`ease-spring`).
- Team portraits: 4:5, at least 800×1000px, head and shoulders. They're shown as taped, tilted cards, violet-tinted, that straighten and turn full colour on hover; missing photos show initials on near-black.
- Avoid: eyebrows, ALL-CAPS labels, tags and pills, gradients, dithering, ASCII art, section numbering, periods at the end of titles, bordered containers, decorative dividers (rules only for table rows and FAQ rows), heavy italics, mono fonts, Instrument Serif.
- Keep copy short; don't repeat what a heading already says.
- Use one primary button per section. Secondary actions are underlined text links.
- Home sequence: grey-lilac hero → near-black story collage → light violet wave ticker (`WaveMarquee`) → pinned sideways run of "To ideate / learn / pitch / build" (`Programs`) → events → gallery → closing call to action → near-black footer with the name on an arc and sticker links.
- Parallax: photos drift inside their frames (`MediaFrame`, on by default; pass `parallax={false}` to opt out) and headings move at their own speed (`<Parallax speed={n}>`). Transform-only, so no layout shift.
- Motion uses springs so it can be interrupted mid-way. Menus grow from the control that opened them; gallery photos and nav/filter markers use shared-element (`layoutId`) transitions; lists stagger in. Reduced-motion users get fades only.
- Never add statistics, testimonials or achievements that aren't verified.

## Accessibility and performance

- Every page is statically pre-rendered. Client JavaScript is limited to interactive pieces (header, gallery, FAQ, animations).
- Semantic landmarks, a skip link, visible focus styles, `aria-current` navigation, an accessible accordion, and a focus-trapped gallery viewer with keyboard controls (Esc / ← / →).
- `prefers-reduced-motion` is respected by both Framer Motion and CSS animations.

## Deployment

The site works on any Next.js host (e.g. Vercel). Set the project root to `apps/web`, or keep the repo root and use `pnpm build`.
