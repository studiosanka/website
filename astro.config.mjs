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
    // Renamed from OpenACTR to OpenActua.
    '/openactr': '/openactua',
    '/openactr/specs': '/openactua/specs',
    '/openactr/power': '/openactua/power',
    '/openactr/control': '/openactua/control',
    '/openactr/build': '/openactua/build',
    '/openactr/build/[slug]': '/openactua/build/[slug]',
  },
})
