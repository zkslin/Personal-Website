#!/usr/bin/env node
/**
 * Flatten DTCG tokens → CSS custom properties with --pbs- prefix.
 * Resolves {path.to.token} aliases to concrete values.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const input = join(root, 'design-tokens/Personal-Brand-Site-tokens-v1.json');
const outCss = join(root, 'src/styles/tokens.css');

const tokens = JSON.parse(readFileSync(input, 'utf8'));

/** Collect leaf tokens: path → { type, value, raw } */
const leaves = new Map();

function walk(node, path = []) {
  if (!node || typeof node !== 'object' || Array.isArray(node)) return;
  if ('$value' in node) {
    leaves.set(path.join('.'), {
      type: node.$type,
      value: node.$value,
      description: node.$description,
    });
    return;
  }
  for (const [k, v] of Object.entries(node)) {
    if (k.startsWith('$')) continue;
    walk(v, [...path, k]);
  }
}

walk(tokens);

function resolveRef(ref, stack = []) {
  const key = ref.replace(/^\{|\}$/g, '');
  if (stack.includes(key)) throw new Error(`Circular alias: ${key}`);
  const leaf = leaves.get(key);
  if (!leaf) throw new Error(`Missing token: ${key}`);
  return resolveValue(leaf.value, leaf.type, [...stack, key]);
}

function shadowToCss(v) {
  if (typeof v === 'string') return v;
  const { color, offsetX, offsetY, blur, spread } = v;
  return `${offsetX} ${offsetY} ${blur} ${spread} ${color}`;
}

function cubicToCss(v) {
  if (typeof v === 'string') return v;
  return `cubic-bezier(${v.join(', ')})`;
}

function resolveValue(value, type, stack = []) {
  if (typeof value === 'string' && value.startsWith('{') && value.endsWith('}')) {
    return resolveRef(value, stack);
  }
  if (type === 'shadow') return shadowToCss(value);
  if (type === 'cubicBezier') return cubicToCss(value);
  if (Array.isArray(value)) return value.join(', ');
  return String(value);
}

function toCssName(path) {
  return `--pbs-${path.replace(/\./g, '-')}`;
}

const lines = [];
lines.push('/* AUTO-GENERATED from design-tokens/Personal-Brand-Site-tokens-v1.json');
lines.push(' * Do not edit by hand. Re-run: node scripts/generate-tokens.mjs');
lines.push(' * Mapping: color.bg.canvas → --pbs-color-bg-canvas (replace . with -, prefix --pbs-)');
lines.push(' */');
lines.push('');
lines.push(':root {');

// Font stacks from extensions first for clarity
const fontStack = tokens.$extensions?.['pbs.meta']?.fontStack;
if (fontStack?.sans) {
  lines.push(`  --pbs-font-sans: ${fontStack.sans};`);
}
if (fontStack?.mono) {
  lines.push(`  --pbs-font-mono: ${fontStack.mono};`);
}

const darkPaths = [];
const rootEntries = [];

for (const [path, leaf] of [...leaves.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
  if (path.startsWith('color.dark.')) {
    darkPaths.push([path, leaf]);
    continue;
  }
  // Skip typography.font-family if we already set from extensions (same values)
  let resolved;
  try {
    resolved = resolveValue(leaf.value, leaf.type);
  } catch (e) {
    console.warn(`Skip ${path}: ${e.message}`);
    continue;
  }
  rootEntries.push([path, resolved, leaf.type]);
}

for (const [path, resolved] of rootEntries) {
  // Prefer extension font stacks for font-family keys
  if (path === 'typography.font-family.sans' || path === 'typography.font-family.mono') continue;
  lines.push(`  ${toCssName(path)}: ${resolved};`);
}

// Convenience aliases matching handoff docs (semantic shortcuts)
const aliases = {
  '--pbs-color-bg-canvas': 'color.semantic.bg.canvas',
  '--pbs-color-bg-surface': 'color.semantic.bg.surface',
  '--pbs-color-bg-elevated': 'color.semantic.bg.elevated',
  '--pbs-color-bg-muted': 'color.semantic.bg.muted',
  '--pbs-color-bg-inverse': 'color.semantic.bg.inverse',
  '--pbs-color-bg-accent-subtle': 'color.semantic.bg.accent-subtle',
  '--pbs-color-text-primary': 'color.semantic.text.primary',
  '--pbs-color-text-secondary': 'color.semantic.text.secondary',
  '--pbs-color-text-tertiary': 'color.semantic.text.tertiary',
  '--pbs-color-text-inverse': 'color.semantic.text.inverse',
  '--pbs-color-text-accent': 'color.semantic.text.accent',
  '--pbs-color-text-link': 'color.semantic.text.link',
  '--pbs-color-text-on-accent': 'color.semantic.text.on-accent',
  '--pbs-color-border-default': 'color.semantic.border.default',
  '--pbs-color-border-strong': 'color.semantic.border.strong',
  '--pbs-color-border-accent': 'color.semantic.border.accent',
  '--pbs-color-border-focus': 'color.semantic.border.focus',
  '--pbs-color-accent-default': 'color.semantic.accent.default',
  '--pbs-color-accent-hover': 'color.semantic.accent.hover',
  '--pbs-color-accent-active': 'color.semantic.accent.active',
  '--pbs-color-status-danger': 'color.semantic.status.danger',
  '--pbs-color-status-success': 'color.semantic.status.success',
  '--pbs-font-size-xs': 'typography.font-size.xs',
  '--pbs-font-size-sm': 'typography.font-size.sm',
  '--pbs-font-size-md': 'typography.font-size.md',
  '--pbs-font-size-lg': 'typography.font-size.lg',
  '--pbs-font-size-xl': 'typography.font-size.xl',
  '--pbs-font-size-2xl': 'typography.font-size.2xl',
  '--pbs-font-size-3xl': 'typography.font-size.3xl',
  '--pbs-font-size-4xl': 'typography.font-size.4xl',
  '--pbs-font-size-5xl': 'typography.font-size.5xl',
  '--pbs-font-size-display': 'typography.font-size.display',
  '--pbs-font-weight-regular': 'typography.font-weight.regular',
  '--pbs-font-weight-medium': 'typography.font-weight.medium',
  '--pbs-font-weight-semibold': 'typography.font-weight.semibold',
  '--pbs-font-weight-bold': 'typography.font-weight.bold',
  '--pbs-line-height-tight': 'typography.line-height.tight',
  '--pbs-line-height-snug': 'typography.line-height.snug',
  '--pbs-line-height-normal': 'typography.line-height.normal',
  '--pbs-line-height-relaxed': 'typography.line-height.relaxed',
  '--pbs-nav-height': 'component.nav.height',
};

lines.push('');
lines.push('  /* Semantic / handoff convenience aliases */');
for (const [alias, path] of Object.entries(aliases)) {
  const leaf = leaves.get(path);
  if (!leaf) continue;
  const resolved = resolveValue(leaf.value, leaf.type);
  lines.push(`  ${alias}: ${resolved};`);
}

lines.push('}');
lines.push('');
lines.push('/* Dark theme reserved — unused in MVP; enable with [data-theme="dark"] later */');
lines.push('/*');
lines.push('[data-theme="dark"] {');
for (const [path, leaf] of darkPaths) {
  const short = path.replace(/^color\.dark\./, 'color.semantic.');
  const aliasName = `--pbs-${short.replace(/\./g, '-')}`;
  // Also emit literal dark path
  const darkName = toCssName(path);
  try {
    const resolved = resolveValue(leaf.value, leaf.type);
    lines.push(`  ${aliasName}: ${resolved};`);
    lines.push(`  ${darkName}: ${resolved};`);
  } catch (e) {
    lines.push(`  /* skip ${path} */`);
  }
}
lines.push('}');
lines.push('*/');
lines.push('');

mkdirSync(dirname(outCss), { recursive: true });
writeFileSync(outCss, lines.join('\n'));
console.log(`Wrote ${outCss} (${rootEntries.length} root tokens, ${darkPaths.length} dark reserved)`);
