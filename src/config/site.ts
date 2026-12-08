/**
 * Single site config — all values are placeholders / 【内容槽位】.
 * Set `modules.*.enabled` or leave content empty to hide sections.
 */
export type Locale = 'zh' | 'en';

export const siteConfig = {
  siteName: 'Site name',
  defaultLocale: 'zh' as Locale,
  locales: ['zh', 'en'] as const,
  /** Set true only when real content exists; empty collections also hide. */
  modules: {
    cases: true,
    tools: true,
    knowledge: true,
    community: true,
    /** MVP: never show public metrics digits */
    metrics: false,
  },
  zh: {
    siteName: 'Site name',
    slogan: '【内容槽位：个人 slogan / 一句话定位】',
    hero: {
      title: 'Site name',
      subtitle: '【内容槽位：副标题，说明设计 × 产品 × 工程 × AI 的复合身份】',
      primaryCta: { label: '【内容槽位：主 CTA】', href: '/work' },
      secondaryCta: { label: '【内容槽位：次 CTA】', href: '#contact' },
    },
    methodology: {
      sectionTitle: '【内容槽位：方法论小节标题】',
      sectionLead: '【内容槽位：方法论导语】',
      cards: [
        {
          index: '01',
          title: '【内容槽位：方法论 1 名称】',
          description: '【内容槽位：方法论 1 说明 — 定位问题】',
        },
        {
          index: '02',
          title: '【内容槽位：方法论 2 名称】',
          description: '【内容槽位：方法论 2 说明 — 沉淀经验】',
        },
        {
          index: '03',
          title: '【内容槽位：方法论 3 名称】',
          description: '【内容槽位：方法论 3 说明 — 实践想法】',
        },
      ],
    },
    community: {
      sectionTitle: '【内容槽位：社区小节标题】',
      sectionLead: '【内容槽位：一句个人叙述】',
    },
    contact: {
      email: 'hello@example.com',
      blurb: '【内容槽位：联系语】',
    },
    social: [
      { platform: 'GitHub', url: 'https://github.com/example', label: 'GitHub' },
      { platform: 'X', url: 'https://x.com/example', label: 'X' },
      { platform: 'Figma', url: 'https://www.figma.com/@example', label: 'Figma' },
    ],
    seo: {
      title: 'Site name',
      description: '【内容槽位：默认 SEO description】',
      ogImage: '/favicon.svg',
    },
    about: {
      title: '【内容槽位：关于页标题】',
      intro: '【内容槽位：自我介绍段落】',
      traitsTitle: '【内容槽位：特质小节标题】',
      traits: [
        '【内容槽位：特质 1】',
        '【内容槽位：特质 2】',
        '【内容槽位：特质 3】',
      ],
      timelineTitle: '【内容槽位：时间线标题】',
      timeline: [
        { year: '2024', text: '【内容槽位：时间线条目】' },
        { year: '2025', text: '【内容槽位：时间线条目】' },
      ],
    },
  },
  en: {
    siteName: 'Site name',
    slogan: '【内容槽位：personal slogan】',
    hero: {
      title: 'Site name',
      subtitle: '【内容槽位：subtitle — design × product × eng × AI】',
      primaryCta: { label: '【内容槽位：primary CTA】', href: '/en/work' },
      secondaryCta: { label: '【内容槽位：secondary CTA】', href: '#contact' },
    },
    methodology: {
      sectionTitle: '【内容槽位：methodology section title】',
      sectionLead: '【内容槽位：methodology lead】',
      cards: [
        {
          index: '01',
          title: '【内容槽位：method 1 title】',
          description: '【内容槽位：method 1 — frame the problem】',
        },
        {
          index: '02',
          title: '【内容槽位：method 2 title】',
          description: '【内容槽位：method 2 — capture learnings】',
        },
        {
          index: '03',
          title: '【内容槽位：method 3 title】',
          description: '【内容槽位：method 3 — ship ideas】',
        },
      ],
    },
    community: {
      sectionTitle: '【内容槽位：community section title】',
      sectionLead: '【内容槽位：short personal note】',
    },
    contact: {
      email: 'hello@example.com',
      blurb: '【内容槽位：contact blurb】',
    },
    social: [
      { platform: 'GitHub', url: 'https://github.com/example', label: 'GitHub' },
      { platform: 'X', url: 'https://x.com/example', label: 'X' },
      { platform: 'Figma', url: 'https://www.figma.com/@example', label: 'Figma' },
    ],
    seo: {
      title: 'Site name',
      description: '【内容槽位：default SEO description】',
      ogImage: '/favicon.svg',
    },
    about: {
      title: '【内容槽位：about page title】',
      intro: '【内容槽位：about intro paragraph】',
      traitsTitle: '【内容槽位：traits section title】',
      traits: [
        '【内容槽位：trait 1】',
        '【内容槽位：trait 2】',
        '【内容槽位：trait 3】',
      ],
      timelineTitle: '【内容槽位：timeline title】',
      timeline: [
        { year: '2024', text: '【内容槽位：timeline item】' },
        { year: '2025', text: '【内容槽位：timeline item】' },
      ],
    },
  },
} as const;

export function getLocaleConfig(locale: Locale) {
  return locale === 'en' ? siteConfig.en : siteConfig.zh;
}
