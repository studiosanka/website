# Studio Sanka website

Static site built with [Astro](https://astro.build), hosted on Vercel. GitHub (`studiosanka/sixeyes`) stays the source of truth; this site is the friendly front door.

Built with AI assistance (Claude, by Anthropic) and reviewed by the team.

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # syncs from GitHub (soft-fails offline), then builds to dist/
pnpm sync       # just the sync, and fail loudly
```

## Where to edit things

| To change | Edit |
|---|---|
| Site name, one-liner, tagline, top nav, links, licences, principles, team | `src/data/site.ts` |
| The list of products (names, part numbers, status, sub-nav sections) | `src/data/products.ts` |
| OpenActua copy, features, specs, status (hand-written from the SixEyes board docs, not synced) | `src/data/openactua.ts` and `src/pages/openactua/index.astro` |
| OpenESC copy, targets, status, known limits (hand-copied from its README, not synced yet) | `src/data/openesc.ts` and `src/pages/openesc/index.astro` |
| SixEyes specs, DOF wording, parts callouts, joint chain, cost receipt, build stages (time, difficulty, tools), comparison | `src/data/sixeyes.ts` |
| Downloads cards, how-to-order steps | `src/data/downloads.ts` |
| Accent colour, paper/ink, fonts, buttons | top of `src/styles/global.css` (CSS variables) |
| A page's layout and copy | `src/pages/*.astro` |
| Another project (e.g. teleop gripper) | copy `src/content/projects/_template.md` |
| Phone controller build | `scripts/sync-drive.mjs`; the copy in `public/drive/app/` (do not edit) |

## Site structure

```
/                  home: shows the SixEyes page until OpenESC launches, then becomes the studio catalogue
/sixeyes           SixEyes product page   (+ /specs, /build, /build/<stage>, /drive, /downloads)
/openactua          OpenActua product page (SK-02)
/openesc           OpenESC product page (SK-03)
/schools /community /about   studio-level pages
```

Old addresses (`/build`, `/drive`, `/downloads`) redirect to `/sixeyes/...` (see `astro.config.mjs`). The phone controller app itself stays at `/drive/app/`.
To add a product: add it to `src/data/products.ts`, create `src/pages/<slug>/`, pass `product="<slug>"` to `<Base>` so it gets the sub-nav.

Anything not ready is a labelled stub (look for "Stub", "Draft", "TBC", `TODO`).

## Content sync (the "write docs once" part)

`scripts/sync-sixeyes.mjs` fetches from the SixEyes repo and writes **committed** files, so the site builds even offline:

- `src/content/guides/*.md`: the six `docs/` guides (do not hand-edit; links rewritten to site/GitHub URLs)
- `src/data/status.json`: the README status table (drives the LED board)
- `src/data/bom.json`: the LCSC BOM (drives the download card and the receipt's electronics line)

`pnpm build` runs it on every deploy, so a Vercel rebuild picks up repo changes. To rebuild when the repo changes, add a Vercel Deploy Hook and call it from a GitHub Action in the sixeyes repo (not set up).

## Deploy

Push this folder as its own repo, import it in Vercel. No settings needed (Astro is auto-detected, output `dist`). Set the real domain in `astro.config.mjs` and `src/data/site.ts`.
