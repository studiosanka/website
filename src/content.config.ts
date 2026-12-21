import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

// Build guides: auto-synced from the SixEyes repo's docs/ by scripts/sync-sixeyes.mjs. Do not hand-edit.
const guides = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    status: z.string().default(''),
    source: z.string().url(),
  }),
})

// Other projects (the teleop gripper next). Hand-written: copy _template.md to add one.
const projects = defineCollection({
  loader: glob({ pattern: ['*.md', '!_*'], base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    partNo: z.string(),
    state: z.enum(['idea', 'in-progress', 'ready']),
    summary: z.string(),
    repo: z.string().url().optional(),
  }),
})

// OpenACTR build guides: hand-adapted from the SixEyes guides (same board). Not synced, so edit them here.
const openactrGuides = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/openactr' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    status: z.string().default(''),
    source: z.string().url(),
  }),
})

export const collections = { guides, projects, openactr: openactrGuides }
