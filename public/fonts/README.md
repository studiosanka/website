# Heading font slot: Etna

Headings (h1, h2) use Etna if `Etna-Bold.woff2` is in this folder, and fall back to Space Grotesk if it isn't.

Etna (Mark Simonson) is a paid font, so it is not bundled. To switch it on:
1. Buy a **web** licence (Mark Simonson Studio / Fontspring), and download the webfont kit.
2. Convert or copy the bold weight to `public/fonts/Etna-Bold.woff2`.
3. Reload. No code changes needed. If your file has another name or weight, edit the `@font-face` at the top of `src/styles/global.css`.
