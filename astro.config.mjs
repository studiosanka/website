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
  },
})
