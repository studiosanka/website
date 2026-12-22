import { defineConfig } from 'astro/config'

// Static site. Vercel detects Astro automatically: connect the repo, no settings needed.
export default defineConfig({
  site: 'https://studio-sanka.vercel.app',
  // SixEyes pages moved under /sixeyes when the site became a multi-product studio.
  redirects: {
    '/build': '/sixeyes/build',
    '/build/[slug]': '/sixeyes/build/[slug]',
    '/drive': '/sixeyes/drive',
    '/downloads': '/sixeyes/downloads',
    // Renamed from OpenACTR, then OpenActua, to Actua.
    '/openactr': '/actua',
    '/openactr/specs': '/actua/specs',
    '/openactr/power': '/actua/power',
    '/openactr/control': '/actua/control',
    '/openactr/build': '/actua/build',
    '/openactr/build/[slug]': '/actua/build/[slug]',
    '/openactua': '/actua',
    '/openactua/specs': '/actua/specs',
    '/openactua/power': '/actua/power',
    '/openactua/control': '/actua/control',
    '/openactua/build': '/actua/build',
    '/openactua/build/[slug]': '/actua/build/[slug]',
  },
})
