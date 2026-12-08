import { defineCollection, z } from 'astro:content';

/** Note: Astro reserves frontmatter `slug`; URL slug comes from the filename. */

const caseSchema = z.object({
  title: z.string(),
  summary: z.string(),
  year: z.union([z.number(), z.string()]),
  role: z.string().optional(),
  tags: z.array(z.string()).default([]),
  cover: z.string().optional(),
  problem: z.string(),
  process: z.string().optional(),
  solution: z.string(),
  outcome: z.string(),
  gallery: z.array(z.string()).default([]),
  links: z
    .array(z.object({ label: z.string(), url: z.string() }))
    .default([]),
  featured: z.boolean().default(false),
  order: z.number().default(0),
  confidentiality: z.enum(['public', 'anonymized', 'draft']).default('draft'),
  translationStatus: z.enum(['complete', 'missing']).default('missing'),
  locale: z.enum(['zh', 'en']),
});

const toolSchema = z.object({
  name: z.string(),
  oneLiner: z.string(),
  status: z.enum(['live', 'beta', 'archived', 'coming-soon']),
  url: z.string().url(),
  detailMode: z.enum(['external', 'internal']).default('external'),
  category: z
    .enum(['app', 'plugin', 'agent-tool', 'skill', 'extension', 'other'])
    .default('other'),
  stackTags: z.array(z.string()).default([]),
  icon: z.string().optional(),
  platforms: z.array(z.string()).default([]),
  order: z.number().default(0),
  locale: z.enum(['zh', 'en']),
  draft: z.boolean().default(false),
});

const articleSchema = z.object({
  title: z.string(),
  date: z.coerce.date(),
  updated: z.coerce.date().optional(),
  summary: z.string().optional(),
  tags: z.array(z.string()).default([]),
  topic: z.string().optional(),
  source: z.enum(['internal', 'external']),
  externalUrl: z.string().url().optional(),
  cover: z.string().optional(),
  draft: z.boolean().default(false),
  locale: z.enum(['zh', 'en']),
});

const knowledgeSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  url: z.string(),
  kind: z.enum(['notes', 'course', 'library', 'column']).default('notes'),
  order: z.number().default(0),
  locale: z.enum(['zh', 'en']),
  draft: z.boolean().default(false),
});

export const collections = {
  cases: defineCollection({ type: 'content', schema: caseSchema }),
  tools: defineCollection({ type: 'content', schema: toolSchema }),
  articles: defineCollection({ type: 'content', schema: articleSchema }),
  knowledge: defineCollection({ type: 'content', schema: knowledgeSchema }),
};
