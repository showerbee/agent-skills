# Brand Sheet Generation Guide

This guide explains how to generate a brand sheet from `tokens.json` using the `brand-sheet.html` template.

## Template Placeholders

The template uses a simple placeholder syntax:

- `{{PLACEHOLDER}}` — Simple value replacement
- `<!-- {{#SECTION}} -->...<!-- {{/SECTION}} -->` — Conditional section (include if data exists)
- `{{ITEMS}}` — Repeated items generated from arrays

## Generation Process

### Step 1: Load tokens.json

Read the tokens file and parse the JSON:

```javascript
const tokens = JSON.parse(fs.readFileSync('.planning/brand/tokens.json'));
```

### Step 2: Prepare Replacement Map

Build a map of placeholder → value:

```javascript
const replacements = {
  'BRAND_NAME': tokens.metadata?.brandName || 'Brand',
  'GENERATED_DATE': new Date().toISOString().split('T')[0],
  'SOURCE': tokens.metadata?.source || 'extracted',
  'PRIMARY_COLOR': tokens.colors?.primary || '#0070D2',

  // Colors
  'COLOR_PRIMARY': tokens.colors?.primary,
  'COLOR_SECONDARY': tokens.colors?.secondary,
  'COLOR_ACCENT': tokens.colors?.accent,
  'COLOR_SURFACE_1': tokens.colors?.surface?.['1'] || tokens.colors?.['surface-1'],
  'COLOR_SURFACE_2': tokens.colors?.surface?.['2'] || tokens.colors?.['surface-2'],
  'COLOR_SURFACE_3': tokens.colors?.surface?.['3'] || tokens.colors?.['surface-3'],
  'COLOR_ON_SURFACE_1': tokens.colors?.['on-surface']?.['1'] || tokens.colors?.['on-surface-1'],
  'COLOR_ON_SURFACE_2': tokens.colors?.['on-surface']?.['2'] || tokens.colors?.['on-surface-2'],
  'COLOR_ON_SURFACE_3': tokens.colors?.['on-surface']?.['3'] || tokens.colors?.['on-surface-3'],
  'COLOR_SUCCESS': tokens.colors?.feedback?.success || tokens.colors?.success,
  'COLOR_WARNING': tokens.colors?.feedback?.warning || tokens.colors?.warning,
  'COLOR_ERROR': tokens.colors?.feedback?.error || tokens.colors?.error,
  'COLOR_INFO': tokens.colors?.feedback?.info || tokens.colors?.info,
  'COLOR_BORDER': tokens.colors?.border,
  'COLOR_COUNT': countTokens(tokens.colors),

  // Typography
  'FONT_FAMILY_BASE': tokens.typography?.['font-family']?.base?.value || tokens.typography?.['font-family-base'],
  'FONT_FAMILY_HEADING': tokens.typography?.['font-family']?.heading?.value || tokens.typography?.['font-family-heading'],
  'FONT_FAMILY_MONO': tokens.typography?.['font-family']?.mono?.value || tokens.typography?.['font-family-mono'],
  'TYPOGRAPHY_COUNT': countTokens(tokens.typography),

  // ... continue for all token categories
};
```

### Step 3: Generate Repeated Items

For arrays of tokens, generate HTML fragments:

#### Font Size Items
```javascript
function generateFontSizeItems(typography) {
  const sizes = ['3xl', '2xl', 'xl', 'lg', 'md', 'sm', 'xs'];
  return sizes.map(size => {
    const value = typography?.['font-size']?.[size]?.value || typography?.[`font-size-${size}`];
    if (!value) return '';
    return `
      <div class="type-sample">
        <div class="label">${size.toUpperCase()}</div>
        <div class="preview" style="font-size: ${value};">The quick brown fox</div>
        <div class="meta">${value}</div>
      </div>
    `;
  }).join('');
}
```

#### Spacing Items
```javascript
function generateSpacingItems(spacing) {
  const sizes = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'];
  return sizes.map(size => {
    const value = spacing?.[size]?.value || spacing?.[size];
    if (!value) return '';
    const width = parseInt(value);
    return `
      <div class="spacing-item">
        <div class="label">${size.toUpperCase()}</div>
        <div class="bar" style="width: ${width}px;"></div>
        <div class="value">${value}</div>
      </div>
    `;
  }).join('');
}
```

#### Radius Items
```javascript
function generateRadiusItems(radius) {
  const sizes = ['none', 'sm', 'md', 'lg', 'xl', 'full'];
  return sizes.map(size => {
    const value = radius?.[size]?.value || radius?.[size];
    if (!value) return '';
    return `
      <div class="radius-item">
        <div class="preview" style="border-radius: ${value};"></div>
        <div class="label">${size}</div>
        <div class="value">${value}</div>
      </div>
    `;
  }).join('');
}
```

#### Shadow Items
```javascript
function generateShadowItems(shadows) {
  const sizes = ['sm', 'md', 'lg', 'xl'];
  return sizes.map(size => {
    const value = shadows?.[size]?.value || shadows?.[size];
    if (!value) return '';
    return `
      <div class="shadow-item">
        <div class="preview" style="box-shadow: ${value};">Elevation</div>
        <div class="label">${size.toUpperCase()}</div>
        <div class="value">${value}</div>
      </div>
    `;
  }).join('');
}
```

#### Gradient Items
```javascript
function generateGradientItems(gradients) {
  if (!gradients) return '';
  return Object.entries(gradients)
    .filter(([key]) => !key.startsWith('_'))
    .map(([name, data]) => {
      const value = data?.value || data;
      return `
        <div class="gradient-item">
          <div class="preview" style="background: ${value};"></div>
          <div class="info">
            <div class="name">${name}</div>
            <div class="value">${value}</div>
          </div>
        </div>
      `;
    }).join('');
}
```

#### Motion Duration Items
```javascript
function generateMotionDurationItems(motion) {
  if (!motion?.duration) return '';
  return Object.entries(motion.duration)
    .map(([name, data]) => {
      const value = data?.value || data;
      return `
        <div class="motion-item">
          <div class="label">${name}</div>
          <div class="preview-container">
            <div class="preview-ball" style="transition: left ${value} ease-out;"></div>
          </div>
          <div class="value">${value}</div>
        </div>
      `;
    }).join('');
}
```

#### Motion Easing Items
```javascript
function generateMotionEasingItems(motion) {
  if (!motion?.easing) return '';
  return Object.entries(motion.easing)
    .map(([name, data]) => {
      const value = data?.value || data;
      return `
        <div class="motion-item">
          <div class="label">${name}</div>
          <div class="preview-container">
            <div class="preview-ball" style="transition: left 500ms ${value};"></div>
          </div>
          <div class="value">${value}</div>
        </div>
      `;
    }).join('');
}
```

### Step 4: Handle Conditional Sections

Remove sections where data doesn't exist:

```javascript
function processConditionalSections(html, tokens) {
  // Logo section
  if (!tokens.logo) {
    html = removeSection(html, 'LOGO');
  }

  // Gradients section
  if (!tokens.gradients) {
    html = removeSection(html, 'GRADIENTS');
  }

  // Motion section
  if (!tokens.motion) {
    html = removeSection(html, 'MOTION');
  }

  // Border width section
  if (!tokens['border-width']) {
    html = removeSection(html, 'BORDER_WIDTH');
  }

  // Letter spacing section
  if (!tokens['letter-spacing']) {
    html = removeSection(html, 'LETTER_SPACING');
  }

  return html;
}

function removeSection(html, sectionName) {
  const regex = new RegExp(
    `<!-- \\{\\{#${sectionName}\\}\\} -->[\\s\\S]*?<!-- \\{\\{/${sectionName}\\}\\} -->`,
    'g'
  );
  return html.replace(regex, '');
}
```

### Step 5: Apply Replacements

```javascript
function applyReplacements(html, replacements) {
  let result = html;

  // Replace simple placeholders
  for (const [key, value] of Object.entries(replacements)) {
    if (value !== undefined && value !== null) {
      result = result.replace(new RegExp(`\\{\\{${key}\\}\\}`, 'g'), value);
    }
  }

  // Clean up any remaining empty placeholders
  result = result.replace(/\{\{[A-Z_]+\}\}/g, '');

  return result;
}
```

### Step 6: Write Output

```javascript
fs.writeFileSync('.planning/brand/brand-sheet.html', finalHtml);
```

## Complete Generation Function

```javascript
function generateBrandSheet(tokensPath, outputPath) {
  // Load tokens
  const tokens = JSON.parse(fs.readFileSync(tokensPath, 'utf8'));

  // Load template
  let html = fs.readFileSync('templates/brand-sheet.html', 'utf8');

  // Build replacements
  const replacements = buildReplacementMap(tokens);

  // Generate repeated items
  replacements['FONT_SIZE_ITEMS'] = generateFontSizeItems(tokens.typography);
  replacements['FONT_WEIGHT_ITEMS'] = generateFontWeightItems(tokens.typography);
  replacements['SPACING_ITEMS'] = generateSpacingItems(tokens.spacing);
  replacements['RADIUS_ITEMS'] = generateRadiusItems(tokens.radius);
  replacements['SHADOW_ITEMS'] = generateShadowItems(tokens.shadows);
  replacements['GRADIENT_ITEMS'] = generateGradientItems(tokens.gradients);
  replacements['BORDER_WIDTH_ITEMS'] = generateBorderWidthItems(tokens['border-width']);
  replacements['LETTER_SPACING_ITEMS'] = generateLetterSpacingItems(tokens['letter-spacing']);
  replacements['MOTION_DURATION_ITEMS'] = generateMotionDurationItems(tokens.motion);
  replacements['MOTION_EASING_ITEMS'] = generateMotionEasingItems(tokens.motion);

  // Process conditional sections
  html = processConditionalSections(html, tokens);

  // Apply all replacements
  html = applyReplacements(html, replacements);

  // Write output
  fs.writeFileSync(outputPath, html);

  return outputPath;
}
```

## Agent Instructions

When generating the brand sheet as part of brand extraction:

1. After writing `tokens.json`, read the template file
2. Parse the tokens and build the replacement map
3. Generate all repeated item HTML fragments
4. Remove sections for missing optional tokens
5. Apply all replacements to the template
6. Write the final HTML to `.planning/brand/brand-sheet.html`
7. Report the output location to the user

The brand sheet should be generated automatically after tokens are confirmed and saved. Users can open it in any browser to preview their brand visually.
