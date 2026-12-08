import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '../config/site';
import { siteConfig } from '../config/site';

/** Filename slug without locale folder prefix (zh/sample-a → sample-a). */
export function entrySlug(entry: { slug: string; id?: string }): string {
  const raw = entry.slug || entry.id || '';
  const parts = raw.split('/');
  return parts[parts.length - 1]!.replace(/\.mdx?$/, '');
}

export async function getPublishedCases(locale: Locale) {
  if (!siteConfig.modules.cases) return [];
  const all = await getCollection('cases', (entry) => {
    const d = entry.data;
    return d.locale === locale && d.confidentiality !== 'draft';
  });
  return all.sort((a, b) => (a.data.order ?? 0) - (b.data.order ?? 0));
}

export async function getFeaturedCases(locale: Locale, limit = 3) {
  const cases = await getPublishedCases(locale);
  const featured = cases.filter((c) => c.data.featured);
  return (featured.length ? featured : cases).slice(0, limit);
}

export async function getCaseBySlug(locale: Locale, slug: string) {
  const cases = await getPublishedCases(locale);
  return cases.find((c) => entrySlug(c) === slug);
}

export async function getPublishedTools(locale: Locale) {
  if (!siteConfig.modules.tools) return [];
  const all = await getCollection('tools', (entry) => {
    return entry.data.locale === locale && !entry.data.draft;
  });
  return all.sort((a, b) => (a.data.order ?? 0) - (b.data.order ?? 0));
}

export async function getPublishedArticles(locale: Locale) {
  const all = await getCollection('articles', (entry) => {
    return entry.data.locale === locale && !entry.data.draft;
  });
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getPublishedKnowledge(locale: Locale) {
  if (!siteConfig.modules.knowledge) return [];
  const all = await getCollection('knowledge', (entry) => {
    return entry.data.locale === locale && !entry.data.draft;
  });
  return all.sort((a, b) => (a.data.order ?? 0) - (b.data.order ?? 0));
}

export type CaseEntry = CollectionEntry<'cases'>;
export type ToolEntry = CollectionEntry<'tools'>;
export type ArticleEntry = CollectionEntry<'articles'>;
export type KnowledgeEntry = CollectionEntry<'knowledge'>;
