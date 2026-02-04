# Design Validation Checklists

Use these checklists before finalizing designs. Each section focuses on a specific quality dimension.

---

## Visual Hierarchy Checklist

- [ ] Most important content is immediately visible
- [ ] Heading levels create clear structure (H1 → H2 → H3)
- [ ] No skipped heading levels
- [ ] Related items are visually grouped
- [ ] Accent color used sparingly (< 5% of surface area)
- [ ] Primary action is visually prominent
- [ ] Secondary actions are clearly subordinate
- [ ] Eye flows naturally to key content first

---

## Color and Contrast Checklist

- [ ] Body text meets 4.5:1 contrast ratio
- [ ] Large text (18px+) meets 3:1 contrast ratio
- [ ] UI components meet 3:1 contrast ratio
- [ ] Focus indicators meet 3:1 contrast ratio
- [ ] Color is never the sole indicator of meaning
- [ ] Status colors paired with icons or text
- [ ] Color distribution follows 85-5-10 guideline
- [ ] Brand colors applied consistently

---

## Spacing and Layout Checklist

- [ ] All spacing values from base-8 scale (4, 8, 12, 16, 24, 32, 48px)
- [ ] Consistent padding within similar components
- [ ] Related elements have less space than unrelated
- [ ] Content has breathing room from container edges
- [ ] Cards/containers aligned to grid
- [ ] No content touching viewport edges
- [ ] Line height appropriate for text size (1.4-1.6)
- [ ] Paragraph spacing consistent

---

## Component Consistency Checklist

- [ ] Same component looks the same everywhere
- [ ] Button hierarchy clear (primary, secondary, tertiary)
- [ ] Form fields consistent in style and behavior
- [ ] Icons from same family, consistent size
- [ ] Card structures match across similar use cases
- [ ] Modal patterns consistent (close button, actions)
- [ ] Error/success/warning styling consistent

---

## Interaction States Checklist

- [ ] All interactive elements have hover state
- [ ] All interactive elements have focus state
- [ ] Focus state visible (3:1 contrast)
- [ ] Active/pressed state provides feedback
- [ ] Disabled state clearly indicates unavailability
- [ ] Loading states defined for async actions
- [ ] Selected states clear for selectable items
- [ ] No state is communicated by color alone

---

## Accessibility Checklist

- [ ] All functionality keyboard accessible
- [ ] Tab order follows visual/logical order
- [ ] No keyboard traps
- [ ] Focus managed properly in modals
- [ ] Form fields have visible labels
- [ ] Required fields clearly marked
- [ ] Error messages descriptive and actionable
- [ ] Touch targets minimum 44×44 points
- [ ] Links distinguishable from body text
- [ ] Images have meaningful alt text (or empty for decorative)
- [ ] Semantic HTML structure used
- [ ] ARIA labels provided where HTML insufficient

---

## Responsive Design Checklist

- [ ] Tested at standard breakpoints (320, 480, 768, 1024, 1440px)
- [ ] Content reflows appropriately, no horizontal scroll
- [ ] Navigation adapts to smaller screens
- [ ] Touch targets sized appropriately on mobile
- [ ] Text readable without zooming
- [ ] Layout works at 200% zoom
- [ ] Critical actions accessible at all sizes
- [ ] Images scale appropriately
- [ ] No fixed widths preventing adaptation

---

## Empty and Error States Checklist

- [ ] Empty states explain why empty
- [ ] Empty states provide clear next action
- [ ] Error messages don't blame user
- [ ] Error messages are actionable
- [ ] Errors appear near the source
- [ ] Recovery path is clear
- [ ] Loading states for operations > 300ms
- [ ] Progress indication for long operations

---

## Content Checklist

- [ ] Headlines are scannable and descriptive
- [ ] Body text is concise
- [ ] Technical jargon avoided or explained
- [ ] Action labels describe what will happen
- [ ] Microcopy is helpful, not clever
- [ ] Consistent terminology throughout
- [ ] No ambiguous pronouns ("it", "this")
- [ ] Numbers and dates appropriately formatted

---

## Pre-Handoff Final Review

Before handing design to development:

### Completeness
- [ ] All states designed (default, hover, focus, active, disabled, loading)
- [ ] All scenarios covered (empty, error, success)
- [ ] All responsive breakpoints addressed
- [ ] Edge cases considered (long text, missing data)

### Specification Quality
- [ ] Spacing values specific, not "some space"
- [ ] Colors referenced by token, not raw hex
- [ ] Typography using scale, not arbitrary sizes
- [ ] Interactive behavior clearly described
- [ ] Animation/transition details if applicable

### Developer Experience
- [ ] Design system components clearly identified
- [ ] Custom components clearly marked
- [ ] Deviations from patterns justified
- [ ] Content requirements clear (length limits, formats)
- [ ] All questions answered or marked for follow-up

---

## Quick Quality Check (5-Minute Review)

For fast validation:

1. **Squint test:** Does hierarchy still read when blurred?
2. **F-pattern scan:** Does content work with typical eye movement?
3. **Touch test:** Are all buttons/links easily tappable?
4. **Grayscale test:** Does information survive without color?
5. **Speed test:** Could a user accomplish the goal in 10 seconds?
