#!/usr/bin/env node

/**
 * Generate quick-reference markdown files from SLDS corpus metadata.
 *
 * Usage:
 *   node scripts/generate-quick-refs.js
 *
 * Outputs:
 *   - skills/slds/core/reference/hooks-quick-ref.md
 *   - skills/slds/core/reference/utilities-quick-ref.md
 */

const fs = require('fs');
const path = require('path');

// Paths
const CORPUS_PATH = path.join(__dirname, '../skills/slds/_corpus');
const OUTPUT_PATH = path.join(__dirname, '../skills/slds/core/reference');

const HOOKS_SOURCE = path.join(CORPUS_PATH, 'metadata/styling-hooks/hooks-index.json');
const UTILITIES_SOURCE = path.join(CORPUS_PATH, 'metadata/utilities/utilities-index.json');

/**
 * Generate hooks quick reference
 */
function generateHooksQuickRef() {
  console.log('Reading hooks metadata...');
  const data = JSON.parse(fs.readFileSync(HOOKS_SOURCE, 'utf8'));

  const output = [];
  output.push('# SLDS Styling Hooks Quick Reference');
  output.push('');
  output.push(`Auto-generated from corpus metadata. Total hooks: ${data.total_hooks}`);
  output.push('');
  output.push('---');
  output.push('');

  // Group hooks by category and semantic meaning
  const colorHooks = data.hooks.filter(h => h.category === 'color');
  const spacingHooks = data.hooks.filter(h => h.category === 'spacing');
  const fontHooks = data.hooks.filter(h => h.category === 'font' || h.category === 'fontFamily');
  const shadowHooks = data.hooks.filter(h => h.category === 'shadow');
  const radiusHooks = data.hooks.filter(h => h.category === 'radius');
  const sizingHooks = data.hooks.filter(h => h.category === 'sizing');

  // Color hooks - organized by semantic meaning
  output.push('## Color Hooks');
  output.push('');

  // Surface colors
  output.push('### Surface (Page/Modal Backgrounds)');
  output.push('');
  output.push('| Hook | Description | Fallback |');
  output.push('|------|-------------|----------|');
  colorHooks
    .filter(h => h.token.includes('surface') && !h.token.includes('container') && !h.token.includes('on-'))
    .slice(0, 10)
    .forEach(h => {
      const fallback = h.values?.cosmos?.light || h.values?.slds?.resolved || '';
      output.push(`| \`${h.token}\` | ${h.description || ''} | \`${fallback}\` |`);
    });
  output.push('');

  // Container colors
  output.push('### Container (Cards/Panels)');
  output.push('');
  output.push('| Hook | Description | Fallback |');
  output.push('|------|-------------|----------|');
  colorHooks
    .filter(h => h.token.includes('surface-container'))
    .slice(0, 10)
    .forEach(h => {
      const fallback = h.values?.cosmos?.light || h.values?.slds?.resolved || '';
      output.push(`| \`${h.token}\` | ${h.description || ''} | \`${fallback}\` |`);
    });
  output.push('');

  // Accent colors
  output.push('### Accent (Interactive Elements)');
  output.push('');
  output.push('| Hook | Description | Fallback |');
  output.push('|------|-------------|----------|');
  colorHooks
    .filter(h => h.token.includes('accent') && !h.token.includes('on-'))
    .slice(0, 15)
    .forEach(h => {
      const fallback = h.values?.cosmos?.light || h.values?.slds?.resolved || '';
      output.push(`| \`${h.token}\` | ${h.description || ''} | \`${fallback}\` |`);
    });
  output.push('');

  // On-colors (text on backgrounds)
  output.push('### On-Colors (Text/Icons on Backgrounds)');
  output.push('');
  output.push('| Hook | Use With | Fallback |');
  output.push('|------|----------|----------|');
  colorHooks
    .filter(h => h.token.includes('on-'))
    .slice(0, 15)
    .forEach(h => {
      const useWith = h.token.replace('on-', '').replace('--slds-g-color-', '');
      const fallback = h.values?.cosmos?.light || h.values?.slds?.resolved || '';
      output.push(`| \`${h.token}\` | \`${useWith}\` backgrounds | \`${fallback}\` |`);
    });
  output.push('');

  // Border colors
  output.push('### Border');
  output.push('');
  output.push('| Hook | Description | Fallback |');
  output.push('|------|-------------|----------|');
  colorHooks
    .filter(h => h.token.includes('border'))
    .slice(0, 10)
    .forEach(h => {
      const fallback = h.values?.cosmos?.light || h.values?.slds?.resolved || '';
      output.push(`| \`${h.token}\` | ${h.description || ''} | \`${fallback}\` |`);
    });
  output.push('');

  // Feedback colors
  output.push('### Feedback States');
  output.push('');
  output.push('| Hook | Description | Fallback |');
  output.push('|------|-------------|----------|');
  colorHooks
    .filter(h => h.token.match(/(error|success|warning|info)-/))
    .slice(0, 15)
    .forEach(h => {
      const fallback = h.values?.cosmos?.light || h.values?.slds?.resolved || '';
      output.push(`| \`${h.token}\` | ${h.description || ''} | \`${fallback}\` |`);
    });
  output.push('');

  // Spacing hooks
  output.push('---');
  output.push('');
  output.push('## Spacing Hooks');
  output.push('');
  output.push('**Important:** Use numbered hooks only. Named hooks like `--slds-g-spacing-medium` do not exist.');
  output.push('');
  output.push('| Hook | Value | Pixels | Legacy Name |');
  output.push('|------|-------|--------|-------------|');

  const legacyNames = {
    '1': 'xxx-small', '2': 'x-small', '3': 'small', '4': 'medium',
    '5': 'large', '6': 'x-large', '7': 'xx-large', '8': 'xxx-large'
  };

  spacingHooks
    .filter(h => h.token.match(/spacing-\d+$/))
    .sort((a, b) => {
      const numA = parseInt(a.token.match(/\d+$/)?.[0] || '0');
      const numB = parseInt(b.token.match(/\d+$/)?.[0] || '0');
      return numA - numB;
    })
    .forEach(h => {
      const num = h.token.match(/\d+$/)?.[0] || '';
      const value = h.values?.slds?.value || h.values?.cosmos?.light || '';
      const pixels = {
        '1': '4px', '2': '8px', '3': '12px', '4': '16px',
        '5': '24px', '6': '32px', '7': '40px', '8': '48px',
        '9': '56px', '10': '64px', '11': '72px', '12': '80px'
      }[num] || '';
      const legacy = legacyNames[num] || '-';
      output.push(`| \`${h.token}\` | ${value} | ${pixels} | ${legacy} |`);
    });
  output.push('');

  // Typography hooks
  output.push('---');
  output.push('');
  output.push('## Typography Hooks');
  output.push('');

  output.push('### Font Weight');
  output.push('');
  output.push('**Important:** Use numbered hooks only. Named hooks like `--slds-g-font-weight-bold` do not exist.');
  output.push('');
  output.push('| Hook | Value | Common Name |');
  output.push('|------|-------|-------------|');

  const weightNames = {
    '1': 'Light', '2': 'Light', '3': 'Regular', '4': 'Regular',
    '5': 'Medium', '6': 'Semi-Bold', '7': 'Bold'
  };

  fontHooks
    .filter(h => h.token.includes('weight'))
    .sort((a, b) => {
      const numA = parseInt(a.token.match(/\d+$/)?.[0] || '0');
      const numB = parseInt(b.token.match(/\d+$/)?.[0] || '0');
      return numA - numB;
    })
    .forEach(h => {
      const num = h.token.match(/\d+$/)?.[0] || '';
      const value = h.values?.slds?.value || h.values?.cosmos?.light || '';
      const name = weightNames[num] || '';
      output.push(`| \`${h.token}\` | ${value} | ${name} |`);
    });
  output.push('');

  output.push('### Font Family');
  output.push('');
  output.push('| Hook | Description |');
  output.push('|------|-------------|');
  fontHooks
    .filter(h => h.token.includes('family'))
    .forEach(h => {
      output.push(`| \`${h.token}\` | ${h.description || ''} |`);
    });
  output.push('');

  // Shadow hooks
  output.push('---');
  output.push('');
  output.push('## Shadow Hooks');
  output.push('');
  output.push('| Hook | Description |');
  output.push('|------|-------------|');
  shadowHooks.slice(0, 10).forEach(h => {
    output.push(`| \`${h.token}\` | ${h.description || ''} |`);
  });
  output.push('');

  // Radius hooks
  output.push('---');
  output.push('');
  output.push('## Border Radius Hooks');
  output.push('');
  output.push('| Hook | Description |');
  output.push('|------|-------------|');
  radiusHooks.forEach(h => {
    output.push(`| \`${h.token}\` | ${h.description || ''} |`);
  });
  output.push('');

  // Usage examples
  output.push('---');
  output.push('');
  output.push('## Usage Examples');
  output.push('');
  output.push('### Card with Surface Background');
  output.push('```css');
  output.push('.my-card {');
  output.push('  background: var(--slds-g-color-surface-container-1, #ffffff);');
  output.push('  color: var(--slds-g-color-on-surface-1, #181818);');
  output.push('  padding: var(--slds-g-spacing-4, 1rem);');
  output.push('  border: 1px solid var(--slds-g-color-border-1, #c9c9c9);');
  output.push('  border-radius: var(--slds-g-radius-border-2, 0.25rem);');
  output.push('}');
  output.push('```');
  output.push('');
  output.push('### Button with Accent Colors');
  output.push('```css');
  output.push('.my-button {');
  output.push('  background: var(--slds-g-color-accent-container-1, #0176d3);');
  output.push('  color: var(--slds-g-color-on-accent-1, #ffffff);');
  output.push('  padding: var(--slds-g-spacing-2, 0.5rem) var(--slds-g-spacing-4, 1rem);');
  output.push('  font-weight: var(--slds-g-font-weight-6, 600);');
  output.push('}');
  output.push('');
  output.push('.my-button:hover {');
  output.push('  background: var(--slds-g-color-accent-container-2, #014486);');
  output.push('}');
  output.push('```');
  output.push('');
  output.push('### Error State');
  output.push('```css');
  output.push('.my-error {');
  output.push('  background: var(--slds-g-color-error-container-1, #feded8);');
  output.push('  color: var(--slds-g-color-on-error-1, #8e030f);');
  output.push('  border-left: 4px solid var(--slds-g-color-error-1, #ea001e);');
  output.push('  padding: var(--slds-g-spacing-3, 0.75rem);');
  output.push('}');
  output.push('```');
  output.push('');

  const outputFile = path.join(OUTPUT_PATH, 'hooks-quick-ref.md');
  fs.writeFileSync(outputFile, output.join('\n'));
  console.log(`Generated: ${outputFile}`);
}

/**
 * Generate utilities quick reference
 */
function generateUtilitiesQuickRef() {
  console.log('Reading utilities metadata...');
  const data = JSON.parse(fs.readFileSync(UTILITIES_SOURCE, 'utf8'));

  const output = [];
  output.push('# SLDS Utility Classes Quick Reference');
  output.push('');
  output.push(`Auto-generated from corpus metadata. Total utilities: ${data.total_utilities}`);
  output.push('');
  output.push('---');
  output.push('');

  // Grid utilities
  const gridUtils = data.utilities.filter(u => u.category_key === 'grid');
  output.push('## Grid Layout');
  output.push('');
  output.push('### Core Grid Classes');
  output.push('');
  output.push('| Class | Description |');
  output.push('|-------|-------------|');

  const coreGrid = ['slds-grid', 'slds-col', 'slds-wrap', 'slds-nowrap', 'slds-gutters'];
  gridUtils
    .filter(u => coreGrid.includes(u.class))
    .forEach(u => {
      const desc = u.description?.replace(/\* @summary /g, '') || u.css_rules?.join('; ') || '';
      output.push(`| \`${u.class}\` | ${desc.substring(0, 60)} |`);
    });
  output.push('');

  output.push('### Grid Alignment');
  output.push('');
  output.push('| Class | Description |');
  output.push('|-------|-------------|');
  gridUtils
    .filter(u => u.class.includes('align'))
    .slice(0, 10)
    .forEach(u => {
      const desc = u.description?.replace(/\* @summary /g, '') || '';
      output.push(`| \`${u.class}\` | ${desc.substring(0, 60)} |`);
    });
  output.push('');

  output.push('### Column Sizing');
  output.push('');
  output.push('Pattern: `slds-size_X-of-Y` where X/Y is the fraction');
  output.push('');
  output.push('| Class | Width |');
  output.push('|-------|-------|');
  output.push('| `slds-size_1-of-1` | 100% |');
  output.push('| `slds-size_1-of-2` | 50% |');
  output.push('| `slds-size_1-of-3` | 33.33% |');
  output.push('| `slds-size_2-of-3` | 66.67% |');
  output.push('| `slds-size_1-of-4` | 25% |');
  output.push('| `slds-size_3-of-4` | 75% |');
  output.push('| `slds-size_1-of-6` | 16.67% |');
  output.push('| `slds-size_1-of-12` | 8.33% |');
  output.push('');

  output.push('### Responsive Prefixes');
  output.push('');
  output.push('| Prefix | Breakpoint |');
  output.push('|--------|------------|');
  output.push('| (none) | All sizes |');
  output.push('| `slds-small-` | 480px+ |');
  output.push('| `slds-medium-` | 768px+ |');
  output.push('| `slds-large-` | 1024px+ |');
  output.push('| `slds-x-large-` | 1280px+ |');
  output.push('');
  output.push('Example: `slds-size_1-of-1 slds-medium-size_1-of-2 slds-large-size_1-of-3`');
  output.push('');

  // Spacing - Padding
  output.push('---');
  output.push('');
  output.push('## Spacing');
  output.push('');
  output.push('### Padding');
  output.push('');
  output.push('Pattern: `slds-p-[direction]_[size]`');
  output.push('');
  output.push('**Directions:** `around`, `vertical`, `horizontal`, `top`, `right`, `bottom`, `left`');
  output.push('');
  output.push('**Sizes:** `none`, `xxx-small` (4px), `xx-small` (8px), `x-small` (8px), `small` (12px), `medium` (16px), `large` (24px), `x-large` (32px), `xx-large` (48px)');
  output.push('');
  output.push('| Class | Description |');
  output.push('|-------|-------------|');
  output.push('| `slds-p-around_none` | No padding |');
  output.push('| `slds-p-around_x-small` | 8px all sides |');
  output.push('| `slds-p-around_small` | 12px all sides |');
  output.push('| `slds-p-around_medium` | 16px all sides |');
  output.push('| `slds-p-around_large` | 24px all sides |');
  output.push('| `slds-p-vertical_small` | 12px top/bottom |');
  output.push('| `slds-p-horizontal_medium` | 16px left/right |');
  output.push('| `slds-p-top_small` | 12px top |');
  output.push('| `slds-p-bottom_medium` | 16px bottom |');
  output.push('');

  // Spacing - Margin
  output.push('### Margin');
  output.push('');
  output.push('Pattern: `slds-m-[direction]_[size]`');
  output.push('');
  output.push('Same directions and sizes as padding.');
  output.push('');
  output.push('| Class | Description |');
  output.push('|-------|-------------|');
  output.push('| `slds-m-around_none` | No margin |');
  output.push('| `slds-m-around_medium` | 16px all sides |');
  output.push('| `slds-m-bottom_small` | 12px bottom |');
  output.push('| `slds-m-bottom_medium` | 16px bottom |');
  output.push('| `slds-m-top_large` | 24px top |');
  output.push('| `slds-m-right_x-small` | 8px right |');
  output.push('| `slds-m-left_small` | 12px left |');
  output.push('');

  // Typography
  output.push('---');
  output.push('');
  output.push('## Typography');
  output.push('');
  output.push('### Headings');
  output.push('');
  output.push('| Class | Size |');
  output.push('|-------|------|');
  output.push('| `slds-text-heading_large` | 1.5rem (24px) |');
  output.push('| `slds-text-heading_medium` | 1.25rem (20px) |');
  output.push('| `slds-text-heading_small` | 1rem (16px) |');
  output.push('');

  output.push('### Body Text');
  output.push('');
  output.push('| Class | Size |');
  output.push('|-------|------|');
  output.push('| `slds-text-body_regular` | 0.8125rem (13px) |');
  output.push('| `slds-text-body_small` | 0.75rem (12px) |');
  output.push('');

  output.push('### Text Color');
  output.push('');
  output.push('| Class | Description |');
  output.push('|-------|-------------|');
  output.push('| `slds-text-color_default` | Default text color |');
  output.push('| `slds-text-color_weak` | Secondary/muted text |');
  output.push('| `slds-text-color_inverse` | White text for dark bg |');
  output.push('| `slds-text-color_error` | Error text color |');
  output.push('| `slds-text-color_success` | Success text color |');
  output.push('');

  output.push('### Text Alignment');
  output.push('');
  output.push('| Class | Alignment |');
  output.push('|-------|-----------|');
  output.push('| `slds-text-align_left` | Left |');
  output.push('| `slds-text-align_center` | Center |');
  output.push('| `slds-text-align_right` | Right |');
  output.push('');

  // Visibility
  output.push('---');
  output.push('');
  output.push('## Visibility');
  output.push('');
  output.push('### Show/Hide');
  output.push('');
  output.push('| Class | Description |');
  output.push('|-------|-------------|');
  output.push('| `slds-hide` | Hide element |');
  output.push('| `slds-show` | Show element (display: block) |');
  output.push('| `slds-hidden` | visibility: hidden |');
  output.push('| `slds-visible` | visibility: visible |');
  output.push('');

  output.push('### Responsive Visibility');
  output.push('');
  output.push('| Class | Description |');
  output.push('|-------|-------------|');
  output.push('| `slds-hide_small` | Hide on small screens |');
  output.push('| `slds-hide_medium` | Hide on medium screens |');
  output.push('| `slds-hide_large` | Hide on large screens |');
  output.push('| `slds-show_small` | Show on small screens only |');
  output.push('| `slds-show_medium` | Show on medium screens+ |');
  output.push('| `slds-show_large` | Show on large screens+ |');
  output.push('');

  output.push('### Accessibility');
  output.push('');
  output.push('| Class | Description |');
  output.push('|-------|-------------|');
  output.push('| `slds-assistive-text` | Visually hidden, screen reader only |');
  output.push('| `slds-is-absolute-center` | Absolute center positioning |');
  output.push('');

  // Truncation
  output.push('---');
  output.push('');
  output.push('## Text Truncation');
  output.push('');
  output.push('| Class | Description |');
  output.push('|-------|-------------|');
  output.push('| `slds-truncate` | Single line truncation with ellipsis |');
  output.push('| `slds-line-clamp_2` | Truncate after 2 lines |');
  output.push('| `slds-line-clamp_3` | Truncate after 3 lines |');
  output.push('');

  // Borders
  output.push('---');
  output.push('');
  output.push('## Borders');
  output.push('');
  output.push('| Class | Description |');
  output.push('|-------|-------------|');
  output.push('| `slds-border_bottom` | Bottom border |');
  output.push('| `slds-border_top` | Top border |');
  output.push('| `slds-border_left` | Left border |');
  output.push('| `slds-border_right` | Right border |');
  output.push('');

  // Usage examples
  output.push('---');
  output.push('');
  output.push('## Usage Examples');
  output.push('');
  output.push('### Responsive Grid');
  output.push('```html');
  output.push('<div class="slds-grid slds-wrap slds-gutters">');
  output.push('  <div class="slds-col slds-size_1-of-1 slds-medium-size_1-of-2 slds-large-size_1-of-3">');
  output.push('    Column 1');
  output.push('  </div>');
  output.push('  <div class="slds-col slds-size_1-of-1 slds-medium-size_1-of-2 slds-large-size_1-of-3">');
  output.push('    Column 2');
  output.push('  </div>');
  output.push('  <div class="slds-col slds-size_1-of-1 slds-medium-size_1-of-2 slds-large-size_1-of-3">');
  output.push('    Column 3');
  output.push('  </div>');
  output.push('</div>');
  output.push('```');
  output.push('');
  output.push('### Card with Padding');
  output.push('```html');
  output.push('<div class="slds-card slds-p-around_medium slds-m-bottom_small">');
  output.push('  <h2 class="slds-text-heading_medium slds-m-bottom_small">Title</h2>');
  output.push('  <p class="slds-text-body_regular">Content here</p>');
  output.push('</div>');
  output.push('```');
  output.push('');
  output.push('### Mobile-First Visibility');
  output.push('```html');
  output.push('<!-- Show on mobile, hide on desktop -->');
  output.push('<div class="slds-show slds-hide_large">Mobile Only</div>');
  output.push('');
  output.push('<!-- Hide on mobile, show on desktop -->');
  output.push('<div class="slds-hide slds-show_large">Desktop Only</div>');
  output.push('```');
  output.push('');

  const outputFile = path.join(OUTPUT_PATH, 'utilities-quick-ref.md');
  fs.writeFileSync(outputFile, output.join('\n'));
  console.log(`Generated: ${outputFile}`);
}

// Main
function main() {
  console.log('SLDS Quick Reference Generator');
  console.log('==============================');
  console.log('');

  // Check corpus exists
  if (!fs.existsSync(HOOKS_SOURCE)) {
    console.error(`Error: Hooks source not found at ${HOOKS_SOURCE}`);
    console.error('Make sure _corpus symlinks are set up. See _corpus/README.md');
    process.exit(1);
  }

  if (!fs.existsSync(UTILITIES_SOURCE)) {
    console.error(`Error: Utilities source not found at ${UTILITIES_SOURCE}`);
    console.error('Make sure _corpus symlinks are set up. See _corpus/README.md');
    process.exit(1);
  }

  // Ensure output directory exists
  if (!fs.existsSync(OUTPUT_PATH)) {
    fs.mkdirSync(OUTPUT_PATH, { recursive: true });
  }

  generateHooksQuickRef();
  generateUtilitiesQuickRef();

  console.log('');
  console.log('Done!');
}

main();
