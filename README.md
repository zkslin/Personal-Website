# Personal Brand Site (Astro MVP skeleton)

Static bilingual personal-brand / portfolio / knowledge portal scaffolded from IA Tech Spec v1 + Design Handoff v1. All visible copy is placeholder / 【内容槽位】. **Do not deploy with sample content as production brand copy.**

## Directory tree

```
personal-brand-site/
├── design-tokens/
│   └── Personal-Brand-Site-tokens-v1.json   # DTCG source of truth
├── scripts/
│   └── generate-tokens.mjs                 # → src/styles/tokens.css
├── public/
│   ├── _headers                            # Cloudflare Pages headers
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── components/                         # Button, Tag, ExternalLink, LangSwitch,
│   │                                       # TopNav, Hero, MethodCard, CaseCard,
│   │                                       # ToolCard, KnowledgeCard, Footer, Seo
│   ├── config/site.ts                      # Site name, hero, methodology, social, SEO
│   ├── content/                            # Astro Content Collections
│   │   ├── config.ts                       # Zod schemas (cases, tools, articles, knowledge)
│   │   ├── cases/{zh,en}/
│   │   ├── tools/{zh,en}/
│   │   ├── articles/{zh,en}/
│   │   └── knowledge/{zh,en}/
│   ├── i18n/{zh,en}.json + index.ts        # UI chrome strings + path helpers
│   ├── layouts/BaseLayout.astro
│   ├── pages/                              # zh at / ; en at /en/
│   │   ├── index.astro, about.astro, 404.astro
│   │   ├── work/, blog/
│   │   └── en/...
│   ├── styles/{tokens.css,global.css}
│   └── utils/content.ts                    # Published filters (hide draft / empty)
├── astro.config.mjs                        # output: 'static', i18n, sitemap
├── package.json
└── README.md
```

## Design tokens → `--pbs-*`

1. Source: `design-tokens/Personal-Brand-Site-tokens-v1.json`
2. Generate: `npm run tokens` (runs `scripts/generate-tokens.mjs`)
3. Mapping rule: replace `.` with `-` and prefix `--pbs-`
   - Full path example: `color.primitive.teal.600` → `--pbs-color-primitive-teal-600`
   - Handoff convenience aliases also emitted: `color.semantic.bg.canvas` → `--pbs-color-bg-canvas`
4. DTCG `{alias}` references are resolved to concrete hex / dimension values in CSS.
5. Font stacks come from `$extensions.pbs.meta.fontStack` → `--pbs-font-sans` / `--pbs-font-mono` (system fonts only; **never Inter** as product font).
6. `color.dark.*` is emitted commented under `[data-theme=dark]` for a later theme; unused in MVP.

Bind components to semantic / component tokens (e.g. `var(--pbs-color-accent-default)`), not raw primitives, when possible.

## Commands

```bash
npm install
npm run tokens    # regenerate CSS variables (optional; tokens.css is committed)
npm run dev       # http://localhost:4321
npm run build     # → dist/
npm run preview   # preview dist/
```

Node **≥ 20** recommended (Pages: set environment variable `NODE_VERSION=22` or `20`).

## Cloudflare Pages settings

| Setting | Value |
|--------|--------|
| Framework preset | Astro (or None) |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | repo root (this folder) |
| Node version | `22` (or `20`) via `NODE_VERSION` env / `.nvmrc` |
| Branch previews | enable PR previews on non-`main` |

Optional: `public/_headers` is copied into `dist/` for security / cache headers.

Analytics: leave the HTML comment placeholder in `BaseLayout.astro`; paste Cloudflare Web Analytics beacon only when approved. MVP does **not** show public traffic numbers.

## Hide empty / placeholder modules

1. **Empty collections auto-hide** on the home page: 0 published tools → tools section omitted; same for cases / knowledge.
2. **Draft cases**: set frontmatter `confidentiality: draft` — excluded from build listings and static paths.
3. **Draft tools / articles / knowledge**: set `draft: true`.
4. **Hard switches** in `src/config/site.ts` → `modules.cases | tools | knowledge | community | metrics`.
5. Before launch: replace all 【内容槽位】 and neutral placeholders (`Site name`, `Case title`, `hello@example.com`, `example.com` socials), or hide modules / set draft.

## Bilingual URL rules

| Locale | Prefix | Example |
|--------|--------|---------|
| Chinese (default) | none | `/`, `/work`, `/work/sample-case-a` |
| English | `/en` | `/en`, `/en/work`, `/en/work/sample-case-a` |

- `LangSwitch` preserves the current path (`/work/abc` ↔ `/en/work/abc`).
- Every page emits `hreflang` for `zh-CN`, `en`, and `x-default` (zh).
- `@astrojs/sitemap` generates locale-aware sitemap entries.
- UI strings: `src/i18n/zh.json` & `en.json`. Content bodies: per-locale files under `src/content/*/`.

## Content slug note

Astro reserves frontmatter `slug`. Case/tool/article URL slugs come from the **filename** (e.g. `src/content/cases/zh/sample-case-a.md` → `/work/sample-case-a`). Locale is a frontmatter field + folder.

## Known limits

- Sample MD is **placeholder / draft** for skeleton preview only — not real brand content.
- Internal blog articles are listed but have no `/blog/[slug]` detail route yet (MVP list + external cards; add detail pages when needed).
- Single shared `404.astro` (zh-first + EN CTA); Cloudflare Pages uses one `404.html`.
- Dark mode tokens reserved but not active.
- Metrics module forced off (`modules.metrics: false`).
- `site` in `astro.config.mjs` is `https://example.pages.dev` — change when you have a real Pages URL.
- No GitHub remote, no deploy, no DNS, no domain purchase in this skeleton.

## C.1 checklist

- [x] Home seven modules (Hero, Method×3, Cases, Tools, Knowledge, Community links-only, Footer+contact+lang)
- [x] `/work`, `/work/[slug]`, `/blog`, `/about`, custom 404
- [x] zh + en routes, LangSwitch, hreflang, sitemap
- [x] SEO title/description/OG
- [x] Content collections + Zod (A.5 fields)
- [x] System font stack / `--pbs-*` tokens
- [x] Cloudflare Pages-oriented `dist/` + README settings
