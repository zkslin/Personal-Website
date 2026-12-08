import zh from './zh.json';
import en from './en.json';
import type { Locale } from '../config/site';

const dictionaries = { zh, en } as const;

export type Dictionary = typeof zh;

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.zh;
}

/** Locale-aware path helpers */
export function localizePath(locale: Locale, path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (locale === 'zh') return clean === '/en' ? '/' : clean.replace(/^\/en(?=\/|$)/, '') || '/';
  if (clean === '/') return '/en';
  if (clean.startsWith('/en')) return clean;
  return `/en${clean}`;
}

/** Swap locale while preserving path (e.g. /work/abc ↔ /en/work/abc) */
export function switchLocalePath(currentPath: string, targetLocale: Locale): string {
  const path = currentPath.split('?')[0].split('#')[0] || '/';
  const withoutEn = path.replace(/^\/en(?=\/|$)/, '') || '/';
  if (targetLocale === 'en') {
    return withoutEn === '/' ? '/en' : `/en${withoutEn}`;
  }
  return withoutEn;
}
