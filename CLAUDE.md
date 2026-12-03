# Studio Sanka website

Astro 7 static site (pnpm), hosted on Vercel. Front door for the SixEyes open-source robot arm. GitHub `studiosanka/sixeyes` is the source of truth. See [README.md](README.md) for the full "where to edit things" table.

## Commits and attribution

- **Commit only under the user's own name (Vincent Santosa).** Do not add `Co-Authored-By` lines or any "Generated with Claude Code" text to commit messages or PR descriptions.
- Why: AI assistance is already credited in the README, so per-commit credit is not wanted.
- Only commit or push when asked.

## Commands

- `pnpm dev` (http://localhost:4321), `pnpm build`, `pnpm sync`, `pnpm sync:drive`

## Do not hand-edit (auto-synced; edit upstream instead)

- `src/content/guides/*.md`, `src/data/status.json`, `src/data/bom.json` come from the SixEyes repo via `scripts/sync-sixeyes.mjs`.
- `public/drive/app/**` and `src/data/drive.json` come from the `sixeyes-drive` repo via `scripts/sync-drive.mjs`.

## Content rules

- Honest status: anything not built, tested or finished is labelled (Draft, Stub, TBC). Never claim hardware or phone testing that has not happened.
- Site copy lives in `src/data/site.ts`, `sixeyes.ts`, `downloads.ts` and `src/pages/*.astro`. Styling variables are at the top of `src/styles/global.css`.
