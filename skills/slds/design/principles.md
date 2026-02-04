# Design Principles Reference

Deep dive on each core design principle. Reference this for detailed guidance on applying principles in practice.

---

## Principle 1: Prioritize Intuitive Navigation

Interfaces should be easy to learn, understand, and navigate without explicit instruction.

### What This Means

- Users can accomplish goals on first visit
- Patterns are discoverable through exploration
- Behavior is predictable across the system
- Learning transfers between different areas

### Application

**Navigation structure:**
- Primary navigation visible on every page
- Breadcrumbs for deep hierarchies
- Clear indication of current location
- Consistent placement across pages

**Interactive elements:**
- Buttons look like buttons (affordance)
- Links are distinguishable from text
- Clickable areas are generous
- Hover states preview behavior

**Information architecture:**
- Logical grouping of related items
- Labels match user mental models
- Search available for complex content
- Most common paths are shortest

### Anti-Patterns

- Hidden navigation requiring discovery (hamburger as only nav on desktop)
- Icons without labels for infrequent actions
- Non-standard gestures or interactions
- Different patterns for similar actions

---

## Principle 2: Practice Progressive Disclosure

Present only essential information initially. Reveal complexity as users need it.

### What This Means

- Primary actions immediately visible
- Secondary options accessible but not prominent
- Advanced features discoverable, not in the way
- Complexity proportional to expertise

### Application

**Content layering:**
```
Layer 1 (immediate): Title, key data, primary action
Layer 2 (on demand): Details, metadata, secondary actions
Layer 3 (deep dive): Full history, advanced options, raw data
```

**Component patterns:**
- Accordions for collapsible sections
- "Show more" for truncated content
- Detail panels/modals for deep information
- Tooltips for contextual help

**Form design:**
- Required fields first
- Optional fields in collapsible sections
- Advanced settings behind explicit expansion
- Smart defaults reduce decisions

### Anti-Patterns

- All options visible all the time
- Hiding essential information behind clicks
- Requiring users to understand everything upfront
- Infinite horizontal tabs with all categories

---

## Principle 3: Use Space Strategically

Spacing creates clarity, establishes relationships, and prevents cognitive overload.

### What This Means

- White space is intentional, not leftover
- Proximity indicates relationship
- Consistent rhythm across the interface
- Density appropriate to use case

### Application

**Relationship through proximity:**
```
Close (4-8px):   Tightly related (label + input)
Medium (16px):   Related but distinct (form fields)
Far (24-32px):   Different groups (form sections)
Very far (48px): Major divisions (page sections)
```

**Breathing room:**
- Content doesn't touch container edges
- Sufficient line height for readability (1.4-1.6)
- Paragraphs separated by appropriate space
- Cards have internal padding

**Density decisions:**
```
Compact: Power users, data-heavy, frequent use
Default: General purpose, balanced
Comfortable: Reading, marketing, occasional use
```

### Anti-Patterns

- Cramming content to avoid scrolling
- Inconsistent spacing values
- Giant empty areas with no purpose
- Text touching edges or other elements

---

## Principle 4: Maintain Interaction Consistency

Use consistent interaction patterns across flows, applications, and pages.

### What This Means

- Same action behaves the same way everywhere
- Users build reliable mental models
- Learned patterns transfer between contexts
- Exceptions are rare and justified

### Application

**Action patterns:**
- Primary action always rightmost in button groups
- Save/Cancel order consistent across all forms
- Delete always requires confirmation
- Success/error feedback follows same pattern

**Navigation patterns:**
- Back behavior is predictable
- Links in body text open same tab
- External links clearly marked
- Modal dismissal consistent (X, escape, backdrop click)

**Feedback patterns:**
- Loading indicators same style throughout
- Error messages same location and format
- Success confirmations same duration
- Empty states same structure

### Anti-Patterns

- Primary button position changing between screens
- Different confirmation patterns for similar actions
- Inconsistent keyboard shortcuts
- Mixed feedback styles (sometimes toast, sometimes inline)

---

## Principle 5: Design for All Users

Accessibility is a fundamental requirement, not an optional enhancement.

### What This Means

- Users of all abilities can use the interface
- Assistive technologies are first-class citizens
- Content is perceivable, operable, understandable
- No single modality is required

### Application

**Visual accessibility:**
- Color contrast meets WCAG requirements
- Color never sole indicator of meaning
- Text resizable to 200% without loss
- Focus indicators clearly visible

**Motor accessibility:**
- All actions keyboard accessible
- Touch targets minimum 44×44 points
- No time-based interactions required
- Click/tap areas generous

**Cognitive accessibility:**
- Clear, concise language
- Consistent layout and navigation
- Error prevention before error messages
- Help available in context

**Screen reader accessibility:**
- Semantic HTML structure
- ARIA labels where needed
- Logical reading order
- Meaningful link text

### Anti-Patterns

- "Click here" or "Read more" as link text
- Keyboard traps (focus can't escape)
- Auto-playing media without controls
- CAPTCHAs without alternatives
- Flashing content
- Removing focus outlines for aesthetics

---

## Applying Principles Together

When principles seem to conflict, use this hierarchy:

1. **Accessibility** — Non-negotiable requirements
2. **Consistency** — User expectations from system patterns
3. **Progressive disclosure** — Complexity management
4. **Intuitive navigation** — First-time discoverability
5. **Strategic spacing** — Visual refinement

Example conflict resolution:

> "Should I show all options for power users (breaking progressive disclosure) or hide them (breaking intuitive discovery)?"

Resolution: Use progressive disclosure with clear access. Default to simple, make power features discoverable but not hidden. Maintain consistency with how other parts of the system handle this trade-off.
