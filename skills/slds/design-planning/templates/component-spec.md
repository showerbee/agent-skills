# Component Specification Template

Use this template to document each component in the design plan.

---

## [Component Name]

### Classification

| Property | Value |
|----------|-------|
| **Type** | [button / input / card / modal / navigation / table / list / badge / ...] |
| **Category** | [navigation / action / input / display / feedback / layout] |
| **Priority** | Phase [N] |
| **Complexity** | [simple / moderate / complex] |

### Description

[1-2 sentences describing the component's purpose and primary use case]

---

### Variants

| Variant | Description | Use When |
|---------|-------------|----------|
| [Name] | [Description] | [Usage context] |
| [Name] | [Description] | [Usage context] |

---

### States

| State | Trigger | Visual Changes |
|-------|---------|----------------|
| Default | Initial render | Base styling |
| Hover | Mouse over | [describe changes] |
| Focus | Keyboard focus | [describe focus ring/changes] |
| Active | Mouse down / touch | [describe changes] |
| Disabled | `disabled` attribute | [describe changes] |
| Loading | Async operation | [describe changes] |
| Error | Validation failure | [describe changes] |
| Success | Validation pass | [describe changes] |

**Required states for this component:**
- [ ] Default
- [ ] Hover
- [ ] Focus
- [ ] Active
- [ ] Disabled
- [ ] Loading
- [ ] Error
- [ ] Success

---

### Visual Properties

#### Base Styles

| Property | Value | Token Reference |
|----------|-------|-----------------|
| Background | [hex/value] | `--color-[token]` |
| Text Color | [hex/value] | `--color-[token]` |
| Border | [style] | `--color-border` |
| Border Radius | [px] | `--radius-[token]` |
| Shadow | [value] | `--shadow-[token]` |
| Font Size | [px] | `--font-size-[token]` |
| Font Weight | [number] | `--font-weight-[token]` |
| Line Height | [ratio] | `--line-height-[token]` |
| Padding | [px] | `--spacing-[token]` |
| Min Height | [px] | - |

#### State Variations

| State | Property | Change |
|-------|----------|--------|
| Hover | Background | [new value] |
| Focus | Border | [new value] |
| Active | Background | [new value] |
| Disabled | Opacity | 0.5 |

---

### Sizing

| Size | Height | Padding | Font Size |
|------|--------|---------|-----------|
| Small | [px] | [x]px [y]px | --font-size-xs |
| Medium | [px] | [x]px [y]px | --font-size-sm |
| Large | [px] | [x]px [y]px | --font-size-md |

**Default size:** Medium

---

### Content

#### Required Content
- [Content type 1]: [description]
- [Content type 2]: [description]

#### Optional Content
- [Content type]: [description, when to use]
- [Content type]: [description, when to use]

#### Content Guidelines
- Maximum text length: [characters or "no limit"]
- Truncation behavior: [ellipsis / wrap / none]
- Icon position: [left / right / both / none]

---

### Layout & Spacing

#### Internal Spacing
```
┌─────────────────────────────────────┐
│  padding-block: [--spacing-token]   │
│  ┌───────────────────────────────┐  │
│  │                               │  │
│  │  padding-inline: [token]      │  │
│  │                               │  │
│  └───────────────────────────────┘  │
└─────────────────────────────────────┘
```

#### External Spacing
- Minimum gap between instances: `--spacing-[token]`
- Stack spacing: `--spacing-[token]`

---

### Interaction Behavior

#### Mouse/Touch
- Click/tap: [action]
- Double-click: [action or "none"]
- Long press: [action or "none"]
- Drag: [action or "not supported"]

#### Keyboard
| Key | Action |
|-----|--------|
| Tab | Focus component |
| Enter | [action] |
| Space | [action] |
| Escape | [action or "none"] |
| Arrow keys | [action or "none"] |

#### Focus Management
- Focus order: [description]
- Focus trap: [yes/no, when]
- Return focus: [where focus goes after close]

---

### Accessibility

#### ARIA Role
```html
role="[role]"
```

#### Required ARIA Attributes
| Attribute | Value | Purpose |
|-----------|-------|---------|
| `aria-[attr]` | [value/dynamic] | [purpose] |

#### Labels
- Visible label: [required/optional]
- aria-label: [when to use]
- aria-labelledby: [when to use]
- aria-describedby: [when to use]

#### Announcements
- State changes announced: [list]
- Live region: [polite/assertive/none]

#### Screen Reader Experience
[Describe what a screen reader user should hear/experience]

---

### Responsive Behavior

| Breakpoint | Changes |
|------------|---------|
| Mobile (<[px]) | [layout/size changes] |
| Tablet ([px]-[px]) | [changes] |
| Desktop (>[px]) | [changes] |

---

### Code Example (Semantic HTML)

```html
<!-- Basic usage -->
<[element] class="[component-class]">
  [content]
</[element]>

<!-- With variants -->
<[element] class="[component-class] [variant-class]">
  [content]
</[element]>

<!-- With state -->
<[element] class="[component-class]" [state-attribute]>
  [content]
</[element]>
```

---

### Dependencies

#### Requires
- [Other component or token]
- [Other component or token]

#### Used By
- [Parent components that use this]
- [Page/layout that uses this]

---

### Related Components

| Component | Relationship |
|-----------|--------------|
| [Name] | [similar / alternative / parent / child] |
| [Name] | [relationship] |

---

### Implementation Notes

- [Note about implementation consideration]
- [Note about edge cases]
- [Note about browser compatibility]

---

### Design System Mapping

| This Component | Maps To |
|----------------|---------|
| [Semantic name] | [SLDS component] (future) |

*Note: Component implementation uses the `slds-component-authoring` skill*

---

### Revision History

| Date | Change |
|------|--------|
| [DATE] | Initial specification |
