# Common Design Patterns

Reusable patterns for common design challenges. Each pattern includes the problem, solution, and when to apply.

---

## Navigation Patterns

### Primary Navigation

**Problem:** Users need to move between major sections.

**Pattern:**
```
Horizontal (top):
┌────────────────────────────────────────────┐
│ Logo   Home   Products   About   Contact   │
└────────────────────────────────────────────┘

Vertical (sidebar):
┌──────────────┐
│ Logo         │
├──────────────┤
│ Dashboard    │
│ Projects     │
│ Settings     │
└──────────────┘
```

**Use when:**
- Horizontal: 5-7 top-level items, marketing sites, simple apps
- Vertical: Many items, complex apps, deep hierarchies

### Breadcrumbs

**Problem:** Users lose context in deep hierarchies.

**Pattern:**
```
Home > Products > Electronics > Phones > iPhone 15
```

**Guidelines:**
- Show full path, not just parent
- Each segment clickable
- Current page not a link
- Truncate middle for very deep paths

---

## Content Patterns

### Card Grid

**Problem:** Display multiple related items.

**Pattern:**
```
┌─────────┐  ┌─────────┐  ┌─────────┐
│ Image   │  │ Image   │  │ Image   │
│ Title   │  │ Title   │  │ Title   │
│ Desc    │  │ Desc    │  │ Desc    │
│ [Action]│  │ [Action]│  │ [Action]│
└─────────┘  └─────────┘  └─────────┘
```

**Guidelines:**
- Consistent card heights in each row
- Same internal structure across cards
- Clear visual separation (gap or dividers)
- Responsive: stack on mobile

### Master-Detail

**Problem:** Show list and detail of selected item.

**Pattern:**
```
┌──────────────┬───────────────────────────┐
│ List         │ Detail                    │
│ · Item 1     │                           │
│ · Item 2 ◄── │ Title of Item 2           │
│ · Item 3     │ Full details here...      │
│ · Item 4     │                           │
└──────────────┴───────────────────────────┘
```

**Guidelines:**
- Clear selection indication in list
- Detail updates without page reload
- On mobile: list view → detail view (full screen)
- Empty state when nothing selected

---

## Form Patterns

### Single Column Form

**Problem:** Collect user input efficiently.

**Pattern:**
```
┌─────────────────────────────────────────┐
│ Label                                   │
│ ┌─────────────────────────────────────┐ │
│ │ Input                               │ │
│ └─────────────────────────────────────┘ │
│ Help text if needed                     │
│                                         │
│ Label                                   │
│ ┌─────────────────────────────────────┐ │
│ │ Input                               │ │
│ └─────────────────────────────────────┘ │
│                                         │
│                    [Cancel] [Submit]    │
└─────────────────────────────────────────┘
```

**Guidelines:**
- One column for most forms (faster completion)
- Labels above inputs (not inline)
- Required fields marked, or note which are optional
- Actions right-aligned, primary rightmost

### Inline Validation

**Problem:** Guide users before submission.

**Pattern:**
```
Email                     Email
┌─────────────────┐       ┌─────────────────┐
│ invalid-email   │  →    │ invalid-email   │ ⚠
└─────────────────┘       └─────────────────┘
                          Enter a valid email address
```

**Guidelines:**
- Validate on blur, not on every keystroke
- Show errors below the field, not in tooltips
- Use color + icon + text (not color alone)
- Clear error when user starts correcting

---

## Feedback Patterns

### Toast Notification

**Problem:** Confirm action completion without blocking.

**Pattern:**
```
┌────────────────────────────────────────────────┐
│ ✓ Project saved successfully          [×]      │
└────────────────────────────────────────────────┘
```

**Guidelines:**
- Auto-dismiss after 4-6 seconds (success)
- Errors should persist until dismissed
- Stack multiple toasts vertically
- Position: top-right or bottom-center

### Inline Confirmation

**Problem:** Confirm destructive action.

**Pattern:**
```
[Delete]  →  Are you sure? [Cancel] [Delete]
             This action cannot be undone.
```

**Guidelines:**
- Destructive action requires explicit confirmation
- Explain consequences clearly
- "Cancel" escapes without action
- Consider undo instead of confirmation for reversible actions

---

## Modal Patterns

### Confirmation Modal

**Problem:** Require decision before proceeding.

**Pattern:**
```
┌─────────────────────────────────────────┐
│ Delete project?                    [×]  │
├─────────────────────────────────────────┤
│ This will permanently delete "My App"  │
│ and all associated data.               │
│                                         │
│ This action cannot be undone.          │
│                                         │
│                  [Cancel] [Delete]      │
└─────────────────────────────────────────┘
```

**Guidelines:**
- Title states the action
- Body explains consequences
- Primary action matches title verb
- Escape key and backdrop click cancel

### Form Modal

**Problem:** Collect input without leaving context.

**Pattern:**
```
┌─────────────────────────────────────────┐
│ Create new project                 [×]  │
├─────────────────────────────────────────┤
│ Name                                    │
│ ┌─────────────────────────────────────┐ │
│ │                                     │ │
│ └─────────────────────────────────────┘ │
│                                         │
│                  [Cancel] [Create]      │
└─────────────────────────────────────────┘
```

**Guidelines:**
- Keep forms short (3-5 fields max)
- Longer forms should be separate pages
- Focus first input on open
- Warn before closing with unsaved changes

---

## Empty State Patterns

### First-Time Empty

**Problem:** New users have no content yet.

**Pattern:**
```
┌─────────────────────────────────────────┐
│                                         │
│           [Illustration]                │
│                                         │
│        Welcome to Projects              │
│   Create your first project to get      │
│   started building something great.     │
│                                         │
│          [Create Project]               │
│                                         │
└─────────────────────────────────────────┘
```

**Guidelines:**
- Explain the value, not just the emptiness
- Single clear call to action
- Optional illustration adds warmth
- Don't overwhelm with options

### No Results

**Problem:** Search or filter returns nothing.

**Pattern:**
```
┌─────────────────────────────────────────┐
│ Search: "xyz123"                        │
├─────────────────────────────────────────┤
│                                         │
│        No results found                 │
│   Try adjusting your search terms       │
│   or filters.                           │
│                                         │
│   [Clear filters]                       │
│                                         │
└─────────────────────────────────────────┘
```

**Guidelines:**
- Acknowledge the search attempt
- Suggest how to improve results
- Offer to clear filters/search
- Don't make user feel they did something wrong

---

## Loading Patterns

### Skeleton Screen

**Problem:** Content is loading, show structure.

**Pattern:**
```
┌─────────────────────────────────────────┐
│ ████████████████                        │ ← Title placeholder
│                                         │
│ ██████████████████████████████████████  │ ← Content
│ ████████████████████████████████        │
│ ██████████████████████████              │
│                                         │
│ ┌─────────┐  ┌─────────┐  ┌─────────┐  │ ← Cards
│ │ ██████  │  │ ██████  │  │ ██████  │  │
│ │ ██████  │  │ ██████  │  │ ██████  │  │
│ └─────────┘  └─────────┘  └─────────┘  │
└─────────────────────────────────────────┘
```

**Guidelines:**
- Match the structure of actual content
- Subtle animation (pulse or shimmer)
- Use for loads > 1 second
- Transition smoothly to real content

### Inline Loading

**Problem:** Action is processing.

**Pattern:**
```
[Submit] → [⟳ Saving...] → [✓ Saved]
```

**Guidelines:**
- Replace button text, keep button visible
- Disable button during loading
- Show success state briefly
- Return to default state after completion
