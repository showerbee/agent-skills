# SLDS Guidance

This folder contains **raw, channel-agnostic guidance** for the Salesforce Lightning Design System.

## Recent Updates

**2026-02-12**: Expanded utilities from 9 to 26 category guides:
- Split `spacing.md` into separate `margin.md` and `padding.md` guides
- Split borders content into `borders.md` (4 utilities) and `box.md` (5 utilities)
- Extracted theme utilities from borders into `themes.md` (11 utilities)
- Added 18 new utility categories: `alignment`, `color`, `dark-mode`, `description-list`, `floats`, `horizontal-list`, `hyphenation`, `interactions`, `layout`, `line-clamp`, `media-object`, `name-value-list`, `print`, `scrollable`, `vertical-list`

---

## Purpose

The guidance in this folder answers **when** and **why** questions about SLDS usage:

- **When** to use specific styling hooks, components, or patterns
- **Why** certain design decisions are preferred over alternatives
- **How** to apply SLDS principles correctly in different contexts

---

## Content Principles

This guidance is intentionally **free of delivery-mechanism specifics**:

- No tool references or syntax
- No IDE-specific instructions
- No agent-specific formatting
- Cross-references use stable content IDs (e.g., `slds.guidance.hooks.color`)

The content here can be consumed by any delivery channel that transforms it appropriately.

---

## Structure

```
guidance/
├── README.md                 ← You are here
│
├── guides/                   ← Root-level guides
│   ├── design-general-guide.md    ← UX/visual design principles
│   ├── slds-development-guide.md  ← Implementation guidance
│   └── slds-uplift-guide.md       ← SLDS 1→2 migration workflow
│
├── accessibility/            ← Accessibility guidance
│   └── accessibility-overview.md
│
├── blueprints/               ← Blueprint usage guidance
│   └── index.md
│
├── icons/                    ← Icon selection and usage
│   └── guidance.md
│
├── overviews/                ← Foundational design concepts
│   ├── borders/
│   ├── color/
│   ├── display-density/
│   ├── icons/
│   ├── illustrations/
│   ├── shadows/
│   ├── spacing-and-sizing/
│   └── typography/
│
├── styling-hooks/            ← CSS custom property guidance
│   ├── index.md
│   ├── borders/
│   ├── color/
│   │   ├── index.md
│   │   ├── expressive-palette-hooks.md
│   │   ├── system-hooks.md
│   │   └── semantic/
│   ├── shadows/
│   ├── spacing-and-sizing/
│   └── typography/
│
├── uplift/                   ← SLDS 2 migration rules
│   └── rules/
│       ├── lwc-token-to-slds-hook.md
│       ├── no-hardcoded-values.md
│       └── slds-class-overrides.md
│
└── utilities/                ← Utility class guidance (26 categories)
    ├── index.md
    ├── alignment.md
    ├── borders.md
    ├── box.md
    ├── color.md
    ├── dark-mode.md
    ├── description-list.md
    ├── floats.md
    ├── grid.md
    ├── horizontal-list.md
    ├── hyphenation.md
    ├── interactions.md
    ├── layout.md
    ├── line-clamp.md
    ├── margin.md              (split from spacing.md)
    ├── media-object.md
    ├── name-value-list.md
    ├── padding.md             (split from spacing.md)
    ├── position.md
    ├── print.md
    ├── scrollable.md
    ├── sizing.md
    ├── themes.md
    ├── truncate.md
    ├── typography.md
    ├── vertical-list.md
    └── visibility.md
```

---

## Relationship to Knowledge

| Folder | Purpose |
|--------|---------|
| `packages/guidance/` | When/why guidance (channel-agnostic, conceptual) |
| `packages/knowledge/` | What/how data (structured metadata: JSON, YAML) |

**Guidance** explains principles and decision-making.
**Knowledge** provides the data and structured references.

---

## Contributing

When adding guidance:

1. **Keep it channel-agnostic** — No tool names, template variables, or deployment-specific syntax
2. **Add front-matter** — Every `.md` file needs an `id`, `title`, `artifact_type`, and `refs`
3. **Use content IDs for cross-references** — e.g., `slds.guidance.hooks.color`
4. **Focus on when/why** — Leave the "what exists" to knowledge metadata files
5. **Include practical examples** — CSS snippets, use cases, do/don't lists
6. **Organize by topic** — Create subfolders for new categories

---

**Last Updated:** February 2026
