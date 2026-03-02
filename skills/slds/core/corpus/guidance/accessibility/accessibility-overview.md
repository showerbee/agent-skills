---
id: slds.guidance.accessibility.overview
title: Accessibility Overview
description: Comprehensive accessibility guidance for SLDS component implementation
summary: "Complete accessibility reference covering WCAG compliance, semantic HTML, keyboard navigation, focus management, screen readers, ARIA patterns, color contrast, forms, and mobile accessibility. The primary accessibility reference for all SLDS implementations."

artifact_type: overview
domain: accessibility
topic: accessibility

content_format: narrative
complexity: foundational
audience: [implementer, designer, reviewer]

tasks: [learn, implement, review, troubleshoot]

refs: []

tags: [accessibility, wcag, a11y, keyboard, screen-reader, focus, aria]
keywords: [WCAG, accessibility, keyboard navigation, screen reader, focus management, ARIA, semantic HTML, color contrast, touch targets]
---

# Accessibility Overview for SLDS Implementation

**Purpose:** This document provides comprehensive accessibility guidance for implementing Salesforce Lightning Design System components and interfaces. When working with SLDS, follow this guidance to ensure inclusive, compliant, and usable experiences for all users, including those navigating with keyboard, screen readers, or assistive technologies.

---

## Core Goal

When building UI components and interfaces, the primary goal is to provide a consistent user experience for all users, whether they're navigating with a mouse/touchscreen, keyboard, or screen reader. Accessibility is a fundamental requirement, not an optional enhancement.

---

## Accessibility Best Practices

### Use Existing SLDS Components When Possible

When implementing new UIs, leverage existing SLDS patterns and components as they incorporate global web interaction patterns and visual accessibility affordances, creating an accessible starting point.

**When designing new UIs:**
- Rely on existing, accessible SLDS patterns where applicable
- When specifications reference existing components, include links to relevant components
- If creating a component or pattern that doesn't exist in SLDS, consult accessibility requirements before implementation

### Use Semantic HTML

When building accessible software, rely on semantic HTML as the foundation, using ARIA attributes only when absolutely necessary. This approach helps ensure a consistent experience across device types by clearly defining the type of element and its placement in the navigation structure.

**Semantic elements to use:**
- Use `<button>` for button actions
- Use `<a>` for navigation links
- Use `<input>`, `<select>`, `<textarea>` for form controls
- Use heading tags (`<h1>`-`<h6>`) to establish content hierarchy
- Use `<nav>`, `<main>`, `<aside>`, `<article>`, `<section>` for structural landmarks

### Use Color Carefully

When implementing color in components, follow two main accessibility rules:

1. **Never use color as the only means of providing information or requesting an action.** Always pair color with additional indicators such as text labels, icons, or patterns.

2. **Ensure text and background color combinations maintain proper contrast ratios.** The combinations should not fall below the [WCAG Contrast (AA)](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html) recommended threshold ratio of 4.5:1 for standard or small text and 3:1 for larger text.

> **For detailed color usage guidance,** refer to the Color Overview documentation which provides comprehensive information about SLDS color tokens, semantic meaning, and the numerical color system that ensures automatic accessibility compliance.

### Create Accessible Forms & Inputs

When implementing forms, provide proper use of `<fieldset>` and `<legend>` tags as well as appropriate labeling for input controls.

**Important requirements:**
- Placeholder text alone is insufficient — it can confuse users when it disappears after input
- Always provide persistent labels for form fields
- Use visually hidden labels only in these specific exceptions:
  - Search fields, where the magnifying glass icon serves as a visible label
  - Publishers' rich text area, where surrounding elements provide context
- Even when using visual-only labels, include visually hidden text for assistive technology users

### Communicate Clearly

When authoring content for interfaces, documentation, or training materials, recognize that approximately 20% of people have some type of vision loss; are deaf or have a partial hearing loss; or have physical, speech, cognitive, or neurological disabilities. The meaning and value provided must be available to all users, regardless of their individual capabilities.

### Make Links Obvious

When placing links within blocks of text, use both color and underline to differentiate the interactive link from its surrounding non-interactive text. This dual-indicator approach ensures links are identifiable to users with color vision deficiencies.

### Create Accessible Images

When implementing images, icons, and SVGs, provide text-based alternatives for all visual elements that convey new information to the user.

**Implementation requirements:**
- Use `alt` attributes on images to describe their content or function
- Use `aria-label` or `aria-labelledby` for SVG icons
- Be mindful of redundancies — use `aria-hidden="true"` on decorative elements that don't convey information
- When icons accompany text that already conveys the meaning, hide the icon from screen readers

### Use ARIA Where Necessary

When implementing interactive components, create them in accordance with the latest [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/). This resource provides detailed patterns for complex widgets and ensures attributes are understandable by screen reader users on key page elements.

**Reference the ARIA Authoring Practices when implementing:**
- Custom interactive widgets (comboboxes, menus, dialogs, tabs)
- Dynamic content that changes state
- Complex navigation patterns
- Data grids and tree views

It is important to note that as a component is interacted with, the ARIA attributes may need updating to reflect the new state. Implement dynamic ARIA state management where components have changing states.

### Test With Accessibility in Mind

When finalizing implementations, review the accessibility of applications before release to ensure they meet the [WCAG Standard conformance at the AA Level](https://www.w3.org/TR/WCAG20/#conformance). While the design system provides a foundation for accessible application development, final implementations must be validated for compliance.

---

## Accessibility Resources

When seeking additional accessibility guidance or validation tools, use these resources:

- [**Salesforce a11y Blog Posts**](https://medium.com/salesforce-ux/tagged/accessibility) - Learn from Salesforce accessibility designers and developers with practical implementation examples
- [**W3C Web Accessibility Initiative**](https://www.w3.org/WAI/) - Strategies, standards, and supporting resources for making the Web more accessible
- [**W3C WAI-ARIA Authoring Practices**](https://www.w3.org/WAI/ARIA/apg) - Learn to use accessibility semantics defined by the ARIA specification. Reference this when implementing complex interactive patterns
- [**WebAIM**](https://webaim.org/) - Accessibility training and resources, particularly useful for understanding user impact
- [**The A11Y Project**](https://www.a11yproject.com/) - Learn fundamentals and principles behind accessible design
- [**Are My Colors Accessible?**](https://www.aremycolorsaccessible.com/) - Test color contrast ratios when using custom color combinations
- [**Trailhead - Web Accessibility**](https://trailhead.salesforce.com/content/learn/trails/get-started-with-web-accessibility) - Learn what accessibility is and how to make websites and apps accessible

---

## Text and Color Contrast

When working with color in web design, it plays a critical role but must be used thoughtfully to ensure an inclusive experience for all users. People with visual impairments, color vision deficiencies, or other disabilities may interact with content differently than expected. Implement accessibility best practices for color usage to make applications usable and understandable for everyone.

### Never Rely on Color Alone

When conveying information, prompting actions, or providing feedback, ensure color is not the sole indicator. 

**Implementation requirements:**
- Pair color-coded indicators with text labels or icons
- Use shapes, patterns, or labels to differentiate elements in addition to color
- When indicating errors, warnings, or success states, include both color changes and textual/iconographic feedback

**Example Implementation:**
- ❌ **Avoid:** Using only a red border to indicate an error
- ✅ **Do:** Use a red border combined with an error icon and a clear error message, such as "This field is required"

### Maintain Adequate Contrast

When implementing text and important visual elements, ensure they have sufficient contrast against their background. This helps all users, including those with low vision or color vision deficiencies, read and understand content.

#### Contrast Ratio Guidelines

When selecting foreground and background color combinations, follow these minimum requirements:

| Element Type | Minimum Contrast Ratio | WCAG Level |
|-------------|----------------------|------------|
| Regular text and icons | **4.5:1** | AA (required) |
| Large text (18pt or 14pt bold) | **3:1** | AA (required) |
| UI components and graphical objects | **3:1** | AA (required) |

**Special requirement for links:**
When placing links within blocks of text, use both color and **underline** to differentiate the interactive link from its surrounding non-interactive text. This ensures contrast requirements are met for users who may not perceive color differences.

**Validation approach:**
Use color contrast analyzer tools to verify compliance with these standards before finalizing implementations.

**Example Implementation:**
- ❌ **Avoid:** Light gray text (#999999) on white background (#FFFFFF) - fails contrast requirements
- ✅ **Do:** Dark gray text (#333333) on white background (#FFFFFF) - passes contrast requirements

#### SLDS Automatic Accessibility System

When using SLDS semantic color tokens, leverage the numerical color system that guarantees accessibility compliance:

**Magic Numbers for Automatic Compliance:**
- **50-point separation** = 4.5:1 contrast (WCAG AA for text)
- **40-point separation** = 3:1 contrast (WCAG AA for UI elements)

These separations work both vertically within a color lane and horizontally across different hues, ensuring consistent contrast ratios throughout the system.

**Example Application:**
- Page background: Gray-95
- Button background: Any-50 (45 point difference = compliant)
- Button hover: Any-40 (55 point difference = compliant)
- Button text: Any-0 or Any-100 depending on background

> **For complete details** about the numerical color system and semantic token usage, refer to the Color Overview documentation.

### Account for Color Vision Deficiency (CVD)

When selecting color combinations, recognize that people with CVD may have difficulty distinguishing between certain colors, like red and green, or blue and purple.

**Design requirements for CVD:**
- Avoid problematic color combinations (e.g., red and green, blue and purple as the only differentiators)
- Use patterns, textures, or labels to supplement color differentiation
- Test designs with colorblind simulation tools
- Never rely on color hue alone to convey information

**Example Implementation:**
- ❌ **Avoid:** Differentiating chart categories only by color
- ✅ **Do:** Use striped backgrounds, distinct shapes, or icons to distinguish categories in charts or graphs, in addition to color

### Use Styling Hooks

When implementing components, use styling hooks as they allow components to automatically adapt to any user-provided or selected themes, including high contrast mode or color blind themes.

**Benefits of styling hooks:**
- Automatic theme adaptation (light/dark/branded)
- High contrast mode support
- Colorblind theme compatibility
- Consistent token-based color management

> **Reference:** See the Color Overview and Styling Hooks documentation for complete token listings and usage patterns.

### Implementation Examples

#### Form Validation

**When indicating form errors:**
- ❌ **Avoid:** Highlighting errors with a red border alone
- ✅ **Do:** Combine a red border with an error icon and a clear message, such as "Please enter your email address"

**Implementation pattern:**
```html
<!-- Use this approach -->
<div class="slds-has-error">
  <input aria-describedby="error-message" aria-invalid="true" />
  <div id="error-message" class="slds-form-element__help">
    <span class="slds-icon-utility-error" aria-hidden="true"></span>
    Please enter your email address.
  </div>
</div>
```

#### Data Visualization

**When creating charts and graphs:**
- ❌ **Avoid:** Differentiating chart categories only by color
- ✅ **Do:** Combine color with patterns, shapes, or labels to distinguish data points

**Implementation requirements:**
- Use distinct patterns or textures for each data series
- Include data labels that don't rely on color perception
- Provide a legend that uses both color and text/symbols
- Offer a data table alternative for complex visualizations

---

## Global Focus Management

When building dynamic interfaces such as single page apps and large web applications, keyboard navigation can become complex. Use focus management appropriately to guide keyboard users through dynamic UIs.

Many users navigate web interfaces with only their keyboard, tabbing between focusable elements and using arrow keys to navigate interactive widgets such as menus. In dynamic user interfaces, the set of focusable elements on the screen changes as the user interacts with it.

When a user's action causes a UI change, such as an element appearing or disappearing from the screen, use focus management techniques to prevent the user from getting lost. When focus management is implemented properly, it helps keyboard and screen reader users discover UI changes and easily reach the next logical step in their flow.

### Key Principles

#### Maintain Logical Focus Order

When implementing interactive elements, ensure the focus order follows the visual and logical order of the content. Users should be able to tab through interactive elements, such as links, buttons, and form fields, in a predictable and intuitive sequence.

**Implementation requirements:**
- Use semantic HTML elements like `<button>`, `<a>`, and `<input>`, which have built-in focus behavior
- Avoid skipping focusable elements or creating confusing jumps in the focus sequence
- Use the `tabindex` attribute sparingly to adjust focus order, ensuring it aligns with user expectations
- Reading order in the DOM must match visual presentation order

#### Provide Visual Focus Indicators

When implementing custom components, utilize the Lightning Design System's global styling hook for all focus states. This creates a visual cue for sighted keyboard users, users working in low visibility situations, and those with cognitive disabilities.

**Implementation requirements:**
- Use the focus styling hook to define focus styles consistently across the application
- Avoid removing the focus outline with `outline: none` unless replacing it with an equally visible alternative
- Ensure focus indicators have sufficient contrast (minimum 3:1) against adjacent colors
- Focus indicators must be visible in all themes (light, dark, high contrast)

**CSS example:**
```css
/* Avoid removing focus outlines without replacement */
:focus {
  outline: none; /* Don't do this alone */
}

/* Use SLDS focus hooks instead */
:focus {
  outline: var(--slds-g-color-border-focus);
  outline-offset: var(--slds-g-spacing-focus-offset);
}
```

#### Manage Focus Programmatically

When implementing dynamic interfaces, such as modals or single-page applications, programmatically manage focus to guide the user experience.

**When to use programmatic focus management:**

**Opening Modals:**
- When a modal opens, move focus to the first interactive element in the modal or to the modal's heading
- This announces the modal's presence to screen reader users

**Closing Modals:**
- When a modal closes, return focus to the element that triggered the modal
- This prevents users from losing their place in the interface

**Error Handling:**
- When form submission fails, move focus to an error message or the first invalid field
- This helps users quickly identify and correct errors

**Example implementation:**
```javascript
// When opening a modal, move focus
const modal = document.querySelector('.slds-modal');
const firstFocusable = modal.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
if (firstFocusable) {
  firstFocusable.focus();
}

// When closing, return focus to trigger
const triggerButton = document.querySelector('.modal-trigger');
if (triggerButton) {
  triggerButton.focus();
}
```

#### Prevent Focus Traps

When implementing modals, menus, and other contained interfaces, be aware that focus traps can occur when users cannot navigate out of a particular section of the interface.

**Implementation requirements:**
- Ensure users can tab forward and backward through all focusable elements within the trapped area
- Provide an escape mechanism, such as the `Escape` key, to exit the trapped area
- When implementing focus traps for modals, loop focus back to the first element when users tab past the last focusable element

**Example pattern:**
In a modal dialog, when a user tabs from the last focusable element, return focus to the first focusable element to maintain the focus trap until the modal is dismissed.

#### Skip Navigation Links

When implementing page structures, provide a "Skip to Main Content" link at the top of the page to allow keyboard users to bypass repetitive navigation elements.

**Implementation example:**
```html
<!-- Add this at the top of the page -->
<a href="#main-content" class="slds-assistive-text slds-assistive-text_focus">
  Skip to Main Content
</a>

<!-- Then mark your main content area -->
<main id="main-content">
  <!-- Main content here -->
</main>
```

#### Handle Focus Loss Gracefully

When implementing dynamic interfaces, ensure focus never disappears or becomes "lost" when users interact with the application. This often happens when elements are removed or replaced.

**Implementation requirements:**
- When removing an element that currently has focus, move focus to a relevant nearby element
- Ensure focus transitions are seamless and logical
- When content updates dynamically, determine whether focus should move or remain in place

#### Error Focus Management

When implementing form validation and error handling, determine where focus should move when the user attempts to save and is presented with an error:

**If there are form element errors:**
- Place focus on the first input field with an associated error message
- This makes it easy for the user to quickly correct the value

**If an error popover appears:**
- Place focus inside the popover (such as in the Docked Form Footer component)
- This announces the error to screen reader users

**If a page-level error appears:**
- Place focus on the error message itself
- This ensures users are aware of the error condition

**For error toasts:**
- Refer to the Toasts section below for specific focus guidelines

### Lists and Tables

When implementing lists or tables with interactive elements, follow these focus management patterns.

**Component references:**
- [Data Table](https://www.lightningdesignsystem.com/2e1ef8501/p/86f13a) - For complex table implementations
- [Vertical List](https://www.lightningdesignsystem.com/2e1ef8501/p/2131a9) - For vertical list patterns
- [Horizontal List](https://www.lightningdesignsystem.com/2e1ef8501/p/24ab86) - For horizontal list patterns

#### Removing an Item

When implementing list item deletion, where a row is removed from a list via a button or menu on that list item, place focus based on where the item sits within the list:

**First row or any middle row:**
- Place focus on the first focusable element in the next row
- This moves focus "downhill" through the list

**Last row in the list:**
- Place focus on the last focusable element of the previous row
- This prevents focus from being lost at the end of the list

**Only row in the list:**
- Place focus on the list container or any content identifying the list as being empty
- This maintains focus within the context of the list

#### Displaying More Items in a List

When implementing expandable lists, follow these patterns. The important aspect is to ensure that focus is never lost and that when new items are added, focus continues to move "downhill."

**"Show More" / "Show Less" toggle button pattern:**

When implementing this pattern (as seen in Vertical Navigation with Expandable Sections):
- User tabs through the items in the list
- If there is a "Show More" button, user tabs to this button after the last item in the list
- When pressing the "Show More" button, reveal more items below the toggle while keeping focus on the button
- When pressing **Tab** after activating the button, move focus to the first item after the button

**Disappearing "Show More" button pattern:**

When implementing a single "Show More" button that disappears when pressed:
- Place focus on the first new item that is added to the list
- This ensures users can immediately interact with the newly revealed content

**Lazy loading or infinite scrolling lists:**

When implementing lazy loading or infinite scroll:
- Ensure the list loads as a user tabs through items, not just when scrolling
- There should be no hiccups when tabbing through a lazy loading list
- Load new items as the user's focus approaches the end of the list — don't wait until they reach the last item or tab beyond it
- **Provide a keyboard mechanism for moving beyond an infinitely loading list** to prevent keyboard-only users from getting stuck
- Use these options:
  - A skip link before the list to take users to the first focusable element after the list
  - A keyboard shortcut to move users to the first focusable element after the list

### Dialogs

When implementing dialogs, note that they come in two forms: **modal** and **non-modal**.

**Modal dialog:**
- A window that sits above the main application
- When displayed, the content behind is inactive
- Users cannot interact with content behind the modal until they close the dialog

**Non-modal dialog:**
- A small application window that sits above the main application
- Displayed and focusable at the same time as the main application
- Users can switch back and forth between the non-modal dialog and the main application

**Modal Dialog Examples:** Modals, Welcome Mat
**Non-Modal Examples:** Docked Composers, Notification Card, Panels, Popovers, Trial Bar

#### Opening Dialogs

When implementing dialog opening behavior:

**Trigger requirements:**
- The user must initiate the action to open a dialog by clicking or pressing **Enter**/**Spacebar** on a button (known as the dialog's trigger)

**Focus behavior:**
- When the dialog opens, move focus into the dialog
- Focus should always be trapped inside the dialog — when tabbing from the last item in the dialog, focus goes back to the first item in the dialog

**Determining initial focus placement:**

When implementing modal opening, follow this decision tree to determine where focus should go:

1. **Is it a multi-step modal?**
   - If yes, and there's a subtitle that changes for each step: Focus the subtitle that changes
   - If no, proceed to question 2

2. **Is there a Title inside the modal header?**
   - If yes: Focus the title inside the modal header
   - If no, proceed to question 3

3. **Are there interactive elements anywhere within the modal body, excluding modal footer (i.e., links, buttons, inputs)?**
   - If yes, and the first interactive element is a tooltip: Focus the close button
   - If yes, and the first interactive element is not a tooltip: Focus the first interactive element
   - If no: Focus the close button

If none of these patterns apply, consult accessibility requirements for the specific use case.

#### Closing Dialogs

When implementing dialog closing behavior:

**Escape key:**
- Ensure the **Escape** key closes the dialog
- Other actions such as "OK," "Cancel," or any other closing buttons may also apply

**Focus return:**
- When closing the dialog via any mechanism, return focus to the item that triggered the dialog
- **If the dialog was triggered from within a menu:** Place focus on the menu's trigger
- **If the trigger no longer exists in the DOM:** Place focus in a logical location based on the new state of the page

**Example scenario:**
When deleting a record from a table view using an action menu, the row and menu will be gone after deletion. In this case, refer to the "Removing an item" guidance under Lists and Tables to determine focus placement.

**Toast confirmation:**
- If closing a dialog results in a Toast or other confirmation, place focus inside the toast
- When the toast closes, return focus to the element that initially triggered the dialog

#### Moving In and Out of Non-Modal Dialogs

When implementing non-modal dialogs, ensure that pressing **Cmd/Ctrl + F6** moves focus between the dialog, other open dialogs, and the application.

### Notification Cards

When implementing notification cards, note that they appear as a series of non-modal dialogs, preceded by a visually hidden DOM element with a defined `aria-live` attribute.

**Implementation requirements:**

**Announcing arrival:**
- When a notification card appears, keep focus where it is
- Update the text inside the `aria-live` element to announce the card's arrival to screen readers

**Navigating to cards:**
- Pressing **Cmd/Ctrl + F6** moves through the various non-modal dialogs that are open on the screen, and ultimately onto the notification card
- If there are multiple cards, **Cmd/Ctrl + F6** should move focus through the cards
- From the last card, **Cmd/Ctrl + F6** should move focus out of the notification cards and back to the app

### Rich Text Editors

When implementing rich text editors, ensure that newly loaded rich text editors do not automatically grab focus.

**Component reference:**
- [Rich Text Editor](https://www.lightningdesignsystem.com/2e1ef8501/p/35614c) - A versatile textarea input with a customizable toolbar

Users should intentionally move focus into the editor via keyboard navigation or by clicking into it.

### Toasts

When implementing toast notifications, note that toasts work like dialogs but with the attribute `role="alert"`. This attribute ensures that their contents are read by screen readers.

#### Launching a Toast

When implementing toast launching behavior:
- Toasts may only be launched based on a user action, such as saving, creating, deleting, or converting a record
- This is because toast components act as dialogs, and focus must go into them for their contents to be read by screen readers
- Moving focus into a dialog without the user triggering this action would be confusing and inappropriate

#### Exiting a Toast

When implementing toast dismissal:
- When exiting, focus should go to the item that triggered the toast, such as the button that launched a create dialog

#### Multiple Toasts

When implementing multiple simultaneous toasts:
- **Cmd/Ctrl + F6** should move focus from toast to toast and then back to the application

### Global Orchestration

When implementing interfaces with multiple alerts, panels, composers, and major sections of the page, focus orchestration at an app-wide level allows users to easily navigate the application. The industry standard is to use the **F6** key for global focus management.

**Implementation requirements:**
- For web UIs, combine the **F6** key with the **Cmd** key on Mac or the **Ctrl** key on other operating systems so as not to conflict with browsers' app-wide keyboard shortcuts
- Pressing **Cmd/Ctrl + F6** should cycle users through regions in a reliable and consistent sequence:
  - Open non-modal dialogs
  - Open utility panels
  - Open docked composers
  - Task notifications
  - Toast messages
  - Main content
  - Split view

**Focus behavior within regions:**
- When the user presses **Cmd/Ctrl + F6** to navigate to the next region, move focus to:
  - The first focusable element in that region if nothing was previously focused there, OR
  - The element in that region that last held focus
- Pressing **Shift + Cmd/Ctrl + F6** follows these same rules but moves focus into the previous region instead of the next one

### Page Loads and Refreshes

When implementing page navigation, focus placement varies depending on how a page is loaded. The guidelines below are based on Salesforce's Lightning UI and may not universally apply to all applications.

**Refresh or direct navigation to URL:**
- Place focus at the very beginning of the page, before the skip navigation links

**Global Navigation:**
- When opening an object or record from the global navigation, place focus on center stage

**Global Navigation (Console):**
- When choosing a record or object in Console apps, place focus on the workspace tab for the new item added
- When opening a new subtab from a workspace tab, place focus on the subtab's tab

**Vertical Navigation:**
- When choosing an item from a vertical navigation (such as in Reports, Dashboards, Files, or Chatter), place focus on center stage for this object

**App Launcher:**
- When switching applications, place focus at the very beginning of the page, before the skip navigation links

**Global Search:**
- When performing a global search, place focus on the results

**Skip Links:**
- When clicking on a skip link, place focus where the skip link indicates it will go (e.g., main navigation, main content area, etc.)

---

## Keyboard Interaction

When implementing interactive components, ensure that whenever a mouse user can click on and perform an action with an item, a keyboard-only user must be able to perform the same action using just keyboard focus and key presses.

### Prerequisites for Testing

When testing keyboard interaction on OS X, note that full keyboard access is not enabled by default.

#### Enable Keyboard Access on OS X

**System-level keyboard navigation:**
1. Open **Keyboard** settings in **System Preferences**
2. Toggle on **Keyboard Navigation**

**Safari-specific settings:**
1. Open Safari **Preferences**
2. Select the **Advanced** tab
3. Under Accessibility, check **Press Tab to highlight each item on a webpage**

#### Basic Keyboard Controls on the Web

When implementing keyboard navigation, follow these standard web keyboard controls:

| Key | Function |
|-----|----------|
| **Tab** | Navigates to next focusable element |
| **Shift+Tab** | Navigates to previous focusable element |
| **Arrows** | Navigate between related radio buttons, menu items, or widget items |
| **Enter** | Activates a link or button, or submits a form |
| **Space** | Activates a button or toggle |
| **Esc** | Closes menus, modals, and other popover variations |

#### Keyboard Controls for Complex Widgets

When implementing complex UI components, note that many are covered by the ARIA specification, which describes suggested (and often user-expected) keyboard interaction models based on desktop software equivalents.

**Reference the [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/) when implementing:**
- Comboboxes, menus, and select elements
- Tabs, accordions, and disclosure widgets
- Grids, tree views, and listboxes
- Dialogs, tooltips, and popovers
- Any custom interactive widget

This resource provides detailed interaction patterns that users expect from these components.

### Testing Checklist

When validating keyboard accessibility, verify these key requirements:

#### 1. Can You Reach Every Interactive Element?

When implementing interactive elements (buttons, links, input fields, toggles, tooltip triggers, tree nodes, menu options), ensure users can focus on every interactive element, whether by tabbing to it or by tabbing to certain container widgets and using arrow keys to reach an option within the widget.

#### 2. Can You Activate Every Interactive Element?

When implementing interactive elements, ensure users can trigger the primary action using keyboard controls.

**Activation patterns:**
- Some interactive elements are activated as soon as you focus on them (e.g., tabs and radio inputs)
- Others can be activated by pressing Enter or Space
- **Make sure that every click event has a corresponding keyboard event**

#### 3. Can You Focus on Elements That Aren't Interactive?

When implementing focusability, note that if users can focus on a non-interactive element, that's almost always a bug.

**Elements that should NOT be focusable:**
- Images
- Text elements
- Disabled buttons
- Other static elements

**Important note:** Screen readers have their own special set of keyboard shortcuts for navigating through all elements in the DOM, not just the interactive ones. Therefore, non-interactive elements don't need to be focusable for screen readers to read them.

#### 4. Can You Always Visually Tell Where You Are on the Page?

When implementing focus styles, ensure the currently focused element always has a visual focus state that is distinctive from its unfocused state.

**Visual focus requirements:**
- In Salesforce UIs, focus is commonly represented with a fuzzy blue border and/or an underline
- When navigating the UI with just keyboard, users should never end up focused on an offscreen element
- Keep the currently focused element in view at all times

#### 5. Does Focus Move Appropriately When You Take Action?

When implementing dynamic interactions, ensure a user's focus never moves without a user's action triggering a change.

**Examples:**
- If pressing an X button on a card removes that card, move focus to the next logical place in the DOM, usually the card after it
- If pressing a button opens a modal, move focus into that modal

**Reference:** See the Global Focus section above for detailed expected behavior patterns.

#### 6. Do Hover Tooltips Also Appear on Focus?

When implementing tooltips, ensure that if hovering over an element shows a custom tooltip, focusing on that element shows the same tooltip.

#### 7. Do Drag-and-Drop Features Have Keyboard Support?

When implementing drag-and-drop functionality, keyboard accessibility is essential for these features.

**Resources for accessible drag-and-drop:**
- [4 Major Patterns for Accessible Drag and Drop](https://medium.com/salesforce-ux/4-major-patterns-for-accessible-drag-and-drop-1d43f64ebf09) - Salesforce UX blog with guidelines on keyboard-accessible drag-and-drop patterns
- [Accessible DnD Patterns GitHub Repo](https://github.com/salesforce-ux/dnd-a11y-patterns) - Live examples and code implementations

### Component Interaction Patterns

When implementing specific interactive components, follow these keyboard interaction patterns:

#### Combobox

When implementing combobox components, use these keyboard interactions:

| Key | Function |
|-----|----------|
| **Character keys** | Filter options |
| **Up and Down arrows** | Select option and keep focus in input |
| **Left and Right arrows** | Move cursor in the input field |
| **Enter** | Activates the selected option |
| **Esc** | Collapses the options list |

**Additional references:**
- Base Component: [Combobox](https://www.lightningdesignsystem.com/2e1ef8501/p/31c42a)
- ARIA Authoring Practices [Combobox](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/) - Reference this for detailed implementation guidance

#### Menu

When implementing menu components, use these keyboard interactions:

| Key | Function |
|-----|----------|
| **Enter/Space** | Opens the menu and focuses first option |
| **Arrow keys** | Cycle selection among menu items |
| **Enter** | Activates a menu item |
| **Esc** | Closes the menu |
| **Character keys** | Typeahead to menu items starting with that character |

**Additional references:**
- ARIA Authoring Practices [Menu](https://www.w3.org/WAI/ARIA/apg/patterns/menubar/) - Reference this for detailed menu interaction patterns

#### Modal Dialog

When implementing modal dialogs, use these keyboard interactions:

| Key | Function |
|-----|----------|
| **Tab/Shift+Tab** | Cycles through focusable elements within the modal |
| **Esc** | Closes the dialog |
| **Enter** | Submits the modal's form data, if applicable |

**Focus behavior:**
- Move focus to the dialog's first focusable element when opened
- Return focus to the trigger when closed
- Modals always **trap focus** — pressing Tab while focused in the modal keeps focus in the modal rather than moving it to the underlying page

**Additional references:**
- ARIA Authoring Practices: [Modal Dialog](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) - Reference this for detailed modal implementation patterns

#### Non-Modal Dialog (Popover)

When implementing non-modal dialogs (popovers), use these keyboard interactions:

| Key | Function |
|-----|----------|
| **Tab/Shift+Tab** | Cycles through focusable elements within the dialog |
| **Esc** | Closes the dialog |
| **Cmd/Ctrl + F6** | Moves between non-modal dialogs and the application |

**Focus behavior:**
- Move focus to the dialog's first focusable element when opened
- Return focus to the trigger when closed
- Non-modal dialogs always **trap focus** — pressing Tab while focused in the dialog keeps focus in the dialog rather than moving it to the underlying page

#### Tabs

When implementing tab components, use these keyboard interactions:

| Key | Function |
|-----|----------|
| **Arrow keys** | Cycle selection among tabs |
| **Tab/Shift+Tab** | Moves focus between the focusable element before the tabset, the selected tab, and the focusable elements in the visible tab panel |

**Additional references:**
- Base Component: [Tabs](https://www.lightningdesignsystem.com/2e1ef8501/p/1152cf)
- ARIA Authoring Practices: [Tabs](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/) - Reference this for detailed tab interaction patterns

#### Tables and Data Grids

When implementing tables, determine the complexity level to select the appropriate keyboard pattern:

**Simple tables:**
- Use basic keyboard navigation (Tab to move through interactive elements)

**Highly interactive tables (with infinite scrolling or complex interactions):**
- Use a grid keyboard pattern:

| Key | Function |
|-----|----------|
| **Arrow keys** | Move among cells |
| **Enter** | Switches from Nav Mode to Action Mode |
| **Tab** | Moves between focusable elements in Action Mode |
| **Esc** | Returns to Nav Mode |

**Additional references:**
- Base Component: [Data Tables](https://www.lightningdesignsystem.com/2e1ef8501/p/86f13a)
- ARIA Authoring Practices: [Grid](https://www.w3.org/WAI/ARIA/apg/patterns/grid/) - Reference this for detailed grid interaction patterns

---

## Mobile Design

When implementing mobile experiences, mobile devices have distinct accessibility concerns and require careful handling to accommodate all users. While using SLDS patterns and components provides a good foundation, the following best practices help ensure an accessible experience regardless of device.

### Best Practices

#### Give Every Toggle and Button a Visible Label That Explicitly Conveys Its State

When implementing toggles and buttons on mobile, make them understandable to screen reader users by providing clear labels and state information.

**Implementation requirements:**
- Label toggles and buttons with clear, descriptive text
- Identify if they're in a pressed or checked state using `aria-pressed` or `aria-checked`
- Label both radio button groups (using `<fieldset>` and `<legend>`) and each individual radio button
- When using an icon as a button, give each state its own label
- For buttons such as the SLDS stateful button that change color when pressed, ensure the button's pressed state is properly communicated via ARIA attributes

#### Remember Accessibility When Creating Custom Gestures

When implementing custom gestures for mobile interfaces:

**Gesture requirements:**
- Every custom gesture should have a one-finger equivalent so users with limited motor capabilities can use it
- All custom gestures must be duplicated in the custom actions system of the screen reader
- Make custom gestures easily discoverable
- Include accessible help text describing gesture behaviors

#### Avoid Horizontal Scrolling Lists

When implementing lists on mobile, recognize that long or infinitely horizontal scrolling lists make it difficult for screen reader users to track their place, given that only parts of them are visible in the viewport at any given time.

**Implementation requirement:**
Screen readers rely on content to be in the viewport to communicate information reliably to the user. Use vertical layouts or alternative presentation methods for long lists of content.

#### Anchor Action Bars

When implementing action bars on mobile (those containing buttons or other interactive controls), keep them in the viewport at all times, even when the user scrolls.

**Implementation requirement:**
Screen reader users who use direct touch need such elements to stay in one place. In mobile implementations, the contents of the record detail may change, but the action bar should remain in one place.

**Example pattern:**
```css
/* Anchor action bars */
.action-bar {
  position: sticky;
  bottom: 0;
  /* or top: 0 depending on design */
}
```

#### Anchor Floating Action Buttons

When implementing floating action buttons (those that exist on a plane above the regular scrolling UI):

**Implementation requirements:**
- Anchor them on the page, aligning them either in a corner or centered on an edge
- They may disappear as long as their behavior is reliable and predictable
- For exceptions to this pattern, consult accessibility requirements

#### Make Tap Targets Large Enough for All Users

When implementing interactive elements on mobile, tap targets must be at least **44pt/dp/px**, regardless of operating system, to serve all users including those with motor impairments.

**Implementation requirements:**
- Minimum touch target size: 44×44 pt/dp/px
- Provide adequate spacing between adjacent touch targets
- This applies to all interactive elements: buttons, links, form controls, custom controls

---

## Global Accessibility Standards

When implementing SLDS components for global audiences, recognize that Salesforce builds products for users worldwide, and accessibility is a core part of that commitment. Countries around the world enforce different accessibility laws and policies, but nearly all align with the **Web Content Accessibility Guidelines (WCAG)** from the W3C.

### WCAG as the Baseline

When implementing accessible interfaces, WCAG sets the global standard for making web content perceivable, operable, understandable, and robust for everyone.

**SLDS Baseline Standard:**
- SLDS uses **WCAG 2.1 Level AA** as the baseline for accessibility across products and platforms
- This helps ensure that experiences meet both international expectations and legal requirements
- Following WCAG not only supports compliance across regions but also helps create more usable, inclusive, and human-centered experiences for all users

### International Standards

When implementing for global markets, reference these regional standards and their alignment with WCAG:

| Region/Country | Standard/Policy | Based On |
|----------------|----------------|----------|
| **International** | [WCAG (Web Content Accessibility Guidelines)](https://www.w3.org/WAI/standards-guidelines/wcag/) | W3C |
| **United States** | [Section 508, ADA](https://www.state.gov/section-508-accessibility-statement) | WCAG 2.0+ |
| **European Union** | [EN 301 549, European Accessibility Act](https://www.levelaccess.com/compliance-overview/european-accessibility-act-eaa/) | WCAG 2.1 |
| **Canada** | [ACA, AODA (Ontario)](https://www.canada.ca/en/employment-social-development/programs/accessible-canada.html) | WCAG 2.0+ |
| **United Kingdom** | [Equality Act 2010, Public Sector Accessibility Regulations](https://www.gov.uk/guidance/accessibility-requirements-for-public-sector-websites-and-apps) | WCAG 2.1 |
| **Australia** | [Disability Discrimination Act (DDA)](https://www.legislation.gov.au/C2004A04426/2018-04-12/text) | WCAG 2.0 |
| **Japan** | [JIS X 8341-3](https://adasitecompliance.com/legislation/jis-x-8341-japan/) | WCAG-aligned |
| **India** | [Guidelines for Indian Government Websites (GIGW)](https://guidelines.india.gov.in/) | WCAG-based |
| **China** | [Information Accessibility Standard GB/T 37668](https://openstd.samr.gov.cn/bzgk/gb/newGbInfo?hcno=35ECC696805C1A67C93B74FB6D0D8EFB) | WCAG-informed |

**Reference these standards when:**
- Implementing for specific regional markets
- Understanding compliance requirements for different jurisdictions
- Validating accessibility for international deployments

### WCAG as the Global Foundation

When implementing accessible interfaces, note these key facts about WCAG:

- **WCAG (currently 2.2, with 3.0 in draft)** is the de facto global benchmark
- Most countries either directly reference WCAG or have local adaptations closely aligned with it
- Levels **A, AA, AAA** provide scalable conformance targets
  - **Level A:** Minimum level of conformance
  - **Level AA:** SLDS baseline - addresses the most common barriers for users (recommended target)
  - **Level AAA:** Highest level of conformance - not recommended as a general policy for entire sites

### Key Takeaways

When implementing SLDS components and ensuring accessibility compliance:

**If you comply with WCAG 2.1 AA or 2.2 AA**, you're in good shape globally for most markets.

**Always check local laws** and **sector-specific requirements**, particularly for:
- Education
- Healthcare
- Government
- Financial services
- Public sector

**Mobile accessibility** and **assistive tech compatibility** requirements:
- Screen reader support is universally important
- Keyboard navigation must be fully functional
- Touch target sizes must meet minimum requirements
- Gesture alternatives must be provided

**When implementing for specific sectors or regions:**
- Consult the specific regional standard referenced above
- Validate against sector-specific requirements beyond WCAG
- Test with region-appropriate assistive technologies

---

## Deterministic Accessibility Rules

The following rules are verifiable, specific requirements derived from WCAG 2.1 and SLDS source documentation.

### Color Contrast Requirements

| Element Type | Minimum Contrast | SLDS Point Separation | WCAG Level |
|--------------|------------------|----------------------|------------|
| Regular text | 4.5:1 | 50 points | AA (required) |
| Large text (18pt or 14pt bold) | 3:1 | 40 points | AA (required) |
| UI components | 3:1 | 40 points | AA (required) |
| Icons | 4.5:1 | 50 points | AA (required) |

**Point Separation Rule:** In the SLDS grade system, a 50-point separation between foreground and background grades guarantees 4.5:1 contrast. A 40-point separation guarantees 3:1 contrast. This works both vertically within a color lane and horizontally across different hues.

### Target Size Requirements

| Context | Minimum Size | Standard | WCAG Level |
|---------|--------------|----------|------------|
| Touch/Mobile | 44×44 pt/dp/px | Industry standard | AAA |
| Pointer/Desktop | 24×24 CSS pixels | WCAG 2.2 | AA |
| Salesforce default | 44×44 | Cross-context consistency | — |

**Spacing Exception:** Targets smaller than 24×24 CSS pixels are acceptable if sufficient spacing ensures a 24 CSS pixel diameter circle around each target does not intersect another target.

### Border Hook Selection

| Element Type | Hook | Reason |
|--------------|------|--------|
| Interactive (buttons, inputs) | `--slds-g-color-border-2` | Higher contrast for interactivity indication |
| Non-interactive (dividers) | `--slds-g-color-border-1` | Subtle separation without implying interactivity |
| Focus states | `--slds-g-sizing-border-3` | Sufficient visual emphasis for keyboard users |

### Color Vision Deficiency (CVD) Rules

**Avoid these color combinations as sole differentiators:**
- Red + Green (affects protanopia, deuteranopia — ~8% of males)
- Blue + Purple (affects tritanopia)

**Always supplement color with:**
- Text labels
- Icons or shapes
- Patterns or textures

### Link Identification

When placing links within blocks of text:
- Use both color AND underline to differentiate from surrounding text
- Color alone is insufficient for users with color vision deficiency

---

## Pre-Implementation Checklist

When implementing any component or interface, validate against this checklist:

| Requirement | Validation |
|-------------|-----------|
| Uses semantic HTML elements where possible | [ ] |
| All interactive elements are keyboard accessible | [ ] |
| Focus order is logical and follows visual order | [ ] |
| Visual focus indicators are present and visible | [ ] |
| Color is not the only means of conveying information | [ ] |
| Text and interactive elements meet contrast requirements (4.5:1 text, 3:1 UI) | [ ] |
| All images and icons have appropriate text alternatives | [ ] |
| Forms have proper labels (not just placeholders) | [ ] |
| ARIA attributes are used only when necessary | [ ] |
| Dynamic content changes are announced to screen readers | [ ] |
| Modals and dialogs trap focus appropriately | [ ] |
| Focus is managed when content is added/removed | [ ] |
| Components work with high contrast modes | [ ] |
| Mobile touch targets are at least 44×44 pt/dp/px | [ ] |
| Tested with keyboard only navigation | [ ] |
| Tested with screen reader (if possible) | [ ] |

**Validation question:** Does this implementation ensure all users, regardless of their abilities or assistive technologies, can perceive, understand, navigate, and interact with the interface?

---

## Summary

When building components and interfaces with SLDS, accessibility is a fundamental requirement, not an optional enhancement. By following these guidelines, implementing proper focus management, ensuring keyboard accessibility, maintaining proper color contrast, and validating against WCAG 2.1 Level AA standards, implementations provide inclusive experiences for all users worldwide.

**Core principles to remember:**
- Use semantic HTML as the foundation
- Never rely on color alone
- Maintain logical focus order and visible focus indicators
- Provide text alternatives for all meaningful visual content
- Test with keyboard and assess screen reader impact
- Reference ARIA Authoring Practices for complex widgets
- Leverage SLDS semantic tokens for automatic theme and contrast support

For detailed implementation guidance on specific aspects, refer to:
- **Color Overview** - For color token usage, contrast requirements, and the numerical color system
- **Styling Hooks Documentation** - For semantic token implementation
- **Component Documentation** - For specific component interaction patterns
- **ARIA Authoring Practices** - For complex widget implementation patterns

