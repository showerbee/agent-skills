---
title: SLDS Component Authoring Patterns
---

# SLDS Component Authoring Patterns

Reference patterns for common component scenarios. Use these as starting points for implementation.

## Contents

- [Component Selection Patterns](#component-selection-patterns-by-intent)
  - [Form Inputs](#pattern-1-form-inputs)
  - [Data Tables](#pattern-2-data-tables)
  - [Modals and Dialogs](#pattern-3-modals-and-dialogs)
  - [Cards and Layout](#pattern-4-cards-and-layout)
  - [Feedback and Status](#pattern-5-feedback-and-status)
- [Styling Patterns](#styling-patterns)
  - [Hooks-First Styling](#hooks-first-styling)
  - [Utilities-First Layout](#utilities-first-layout)
  - [Custom CSS](#custom-css-only-when-needed)
- [Accessibility Patterns](#accessibility-patterns)
- [State Management Patterns](#state-management-patterns)
- [Responsive Patterns](#responsive-patterns)

> **Note:** For complete prompt/response examples with detailed explanations, see [examples.md](examples.md).

---

## Component Selection Patterns by Intent

### Pattern 1: Form Inputs

**Intent:** Data entry, validation, user input collection

**LWC Implementation:**
```html
<template>
  <lightning-card title="Contact Information">
    <div class="slds-p-around_medium">
      <lightning-input
        label="Full Name"
        value={name}
        onchange={handleNameChange}
        required>
      </lightning-input>
      
      <lightning-input
        type="email"
        label="Email Address"
        value={email}
        onchange={handleEmailChange}
        required
        class="slds-m-top_medium">
      </lightning-input>
      
      <lightning-combobox
        label="Contact Type"
        value={contactType}
        options={contactTypeOptions}
        onchange={handleTypeChange}
        class="slds-m-top_medium">
      </lightning-combobox>
    </div>
    
    <div slot="footer" class="slds-text-align_right">
      <lightning-button label="Cancel" onclick={handleCancel}></lightning-button>
      <lightning-button 
        variant="brand" 
        label="Save" 
        onclick={handleSave}
        class="slds-m-left_small">
      </lightning-button>
    </div>
  </lightning-card>
</template>
```

**Non-LWC (Blueprint):**
```html
<article class="slds-card">
  <div class="slds-card__header slds-grid">
    <header class="slds-media slds-media_center slds-has-flexi-truncate">
      <div class="slds-media__body">
        <h2 class="slds-card__header-title">
          <span>Contact Information</span>
        </h2>
      </div>
    </header>
  </div>
  <div class="slds-card__body slds-card__body_inner">
    <div class="slds-form-element slds-m-bottom_medium">
      <label class="slds-form-element__label" for="name">
        <abbr class="slds-required" title="required">*</abbr>
        Full Name
      </label>
      <div class="slds-form-element__control">
        <input type="text" id="name" class="slds-input" required />
      </div>
    </div>
    
    <div class="slds-form-element slds-m-bottom_medium">
      <label class="slds-form-element__label" for="email">
        <abbr class="slds-required" title="required">*</abbr>
        Email Address
      </label>
      <div class="slds-form-element__control">
        <input type="email" id="email" class="slds-input" required />
      </div>
    </div>
  </div>
  <footer class="slds-card__footer slds-text-align_right">
    <button class="slds-button slds-button_neutral">Cancel</button>
    <button class="slds-button slds-button_brand slds-m-left_small">Save</button>
  </footer>
</article>
```

---

### Pattern 2: Data Tables

**Intent:** Display sortable, selectable tabular data

**LWC Implementation:**
```html
<template>
  <lightning-card title="Contacts">
    <template lwc:if={isLoading}>
      <div class="slds-is-relative slds-m-around_large my-spinner-container">
        <lightning-spinner alternative-text="Loading contacts"></lightning-spinner>
      </div>
    </template>
    <!-- CSS: .my-spinner-container { min-height: 6rem; } -->
    
    <template lwc:elseif={hasData}>
      <lightning-datatable
        key-field="id"
        data={contacts}
        columns={columns}
        sorted-by={sortedBy}
        sorted-direction={sortedDirection}
        onsort={handleSort}
        onrowselection={handleRowSelection}>
      </lightning-datatable>
    </template>
    
    <template lwc:else>
      <div class="slds-p-around_medium slds-text-align_center">
        <p class="slds-text-body_regular slds-text-color_weak">No contacts found.</p>
      </div>
    </template>
  </lightning-card>
</template>
```

```javascript
// Controller
import { LightningElement, track } from 'lwc';

export default class ContactTable extends LightningElement {
  columns = [
    { label: 'Name', fieldName: 'name', type: 'text', sortable: true },
    { label: 'Email', fieldName: 'email', type: 'email', sortable: true },
    { label: 'Phone', fieldName: 'phone', type: 'phone' },
    { 
      label: 'Status', 
      fieldName: 'status', 
      type: 'text',
      cellAttributes: {
        class: { fieldName: 'statusClass' }
      }
    }
  ];
  
  sortedBy = 'name';
  sortedDirection = 'asc';
  
  handleSort(event) {
    this.sortedBy = event.detail.fieldName;
    this.sortedDirection = event.detail.sortDirection;
    this.sortData();
  }
}
```

**Non-LWC (Blueprint):**
```html
<div class="slds-scrollable_x">
  <table class="slds-table slds-table_bordered slds-table_cell-buffer slds-table_striped">
    <thead>
      <tr class="slds-line-height_reset">
        <th scope="col" class="slds-text-title_caps">
          <a href="#" class="slds-th__action slds-text-link_reset">
            <span class="slds-truncate" title="Name">Name</span>
            <span class="slds-icon_container">
              <!-- Sort icon -->
            </span>
          </a>
        </th>
        <th scope="col" class="slds-text-title_caps">
          <div class="slds-truncate" title="Email">Email</div>
        </th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>
          <div class="slds-truncate" title="John Doe">John Doe</div>
        </td>
        <td>
          <div class="slds-truncate" title="john@example.com">john@example.com</div>
        </td>
      </tr>
    </tbody>
  </table>
</div>
```

---

### Pattern 3: Modals and Dialogs

**Intent:** Focused interaction, confirmation, interruption

> See [examples.md](examples.md#example-2-delete-confirmation-modal-lwc) for a complete modal implementation with detailed explanation.

**LWC Implementation:**
```javascript
// ConfirmDeleteModal.js
import LightningModal from 'lightning/modal';

export default class ConfirmDeleteModal extends LightningModal {
  label = {
    header: 'Confirm Delete',
    cancel: 'Cancel',
    delete: 'Delete'
  };
  
  handleCancel() {
    this.close('cancelled');
  }
  
  handleDelete() {
    this.close('confirmed');
  }
}
```

```html
<!-- ConfirmDeleteModal.html -->
<template>
  <lightning-modal-header label={label.header}></lightning-modal-header>
  
  <lightning-modal-body>
    <p class="slds-text-body_regular">
      Are you sure you want to delete this record? This action cannot be undone.
    </p>
  </lightning-modal-body>
  
  <lightning-modal-footer>
    <lightning-button 
      label={label.cancel} 
      onclick={handleCancel}>
    </lightning-button>
    <lightning-button 
      variant="destructive" 
      label={label.delete} 
      onclick={handleDelete}>
    </lightning-button>
  </lightning-modal-footer>
</template>
```

```javascript
// Calling the modal
import ConfirmDeleteModal from 'c/confirmDeleteModal';

async handleDeleteClick() {
  const result = await ConfirmDeleteModal.open({
    size: 'small',
    description: 'Confirmation dialog for deleting a record'
  });
  
  if (result === 'confirmed') {
    await this.deleteRecord();
    this.showToast('Success', 'Record deleted', 'success');
  }
}
```

**Non-LWC (Blueprint):**
```html
<section role="dialog" tabindex="-1" aria-modal="true" aria-labelledby="modal-heading" class="slds-modal slds-fade-in-open">
  <div class="slds-modal__container">
    <button class="slds-button slds-button_icon slds-modal__close slds-button_icon-inverse" aria-label="Close">
      <svg class="slds-button__icon slds-button__icon_large">
        <use xlink:href="/assets/icons/utility-sprite/svg/symbols.svg#close"></use>
      </svg>
    </button>
    <div class="slds-modal__header">
      <h1 id="modal-heading" class="slds-modal__title slds-hyphenate">Confirm Delete</h1>
    </div>
    <div class="slds-modal__content slds-p-around_medium">
      <p>Are you sure you want to delete this record? This action cannot be undone.</p>
    </div>
    <div class="slds-modal__footer">
      <button class="slds-button slds-button_neutral">Cancel</button>
      <button class="slds-button slds-button_destructive">Delete</button>
    </div>
  </div>
</section>
<div class="slds-backdrop slds-backdrop_open"></div>
```

---

### Pattern 4: Cards and Layout

**Intent:** Content grouping, visual hierarchy

**LWC Implementation:**
```html
<template>
  <div class="slds-grid slds-wrap slds-gutters">
    <!-- Main content - 2/3 width on desktop -->
    <div class="slds-col slds-size_1-of-1 slds-large-size_8-of-12">
      <lightning-card title="Account Details" icon-name="standard:account">
        <lightning-button-icon 
          slot="actions"
          icon-name="utility:edit"
          alternative-text="Edit account">
        </lightning-button-icon>
        
        <div class="slds-p-horizontal_medium">
          <dl class="slds-dl_horizontal">
            <dt class="slds-dl_horizontal__label">Account Name:</dt>
            <dd class="slds-dl_horizontal__detail">{accountName}</dd>
            
            <dt class="slds-dl_horizontal__label">Industry:</dt>
            <dd class="slds-dl_horizontal__detail">{industry}</dd>
            
            <dt class="slds-dl_horizontal__label">Website:</dt>
            <dd class="slds-dl_horizontal__detail">
              <lightning-formatted-url value={website}></lightning-formatted-url>
            </dd>
          </dl>
        </div>
      </lightning-card>
    </div>
    
    <!-- Sidebar - 1/3 width on desktop -->
    <div class="slds-col slds-size_1-of-1 slds-large-size_4-of-12">
      <lightning-card title="Quick Actions">
        <div class="slds-p-around_medium">
          <lightning-button 
            label="New Contact" 
            icon-name="utility:add"
            onclick={handleNewContact}
            class="slds-m-bottom_small slds-size_1-of-1">
          </lightning-button>
          <lightning-button 
            label="Log a Call" 
            icon-name="utility:call"
            onclick={handleLogCall}
            class="slds-size_1-of-1">
          </lightning-button>
        </div>
      </lightning-card>
    </div>
  </div>
</template>
```

---

### Pattern 5: Feedback and Status

**Intent:** Communicate status, progress, system feedback

**Toast Notification (LWC):**
```javascript
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

showToast(title, message, variant) {
  this.dispatchEvent(new ShowToastEvent({
    title: title,
    message: message,
    variant: variant // 'success', 'warning', 'error', 'info'
  }));
}

// Usage
handleSaveSuccess() {
  this.showToast('Success', 'Record saved successfully', 'success');
}

handleSaveError(error) {
  this.showToast('Error', error.body.message, 'error');
}
```

**Progress Indicator (LWC):**
```html
<template>
  <lightning-progress-indicator current-step={currentStep} type="path" variant="base">
    <lightning-progress-step label="Details" value="step1"></lightning-progress-step>
    <lightning-progress-step label="Review" value="step2"></lightning-progress-step>
    <lightning-progress-step label="Confirm" value="step3"></lightning-progress-step>
  </lightning-progress-indicator>
</template>
```

**Inline Alert:**
```html
<template>
  <template lwc:if={showError}>
    <div class="slds-notify slds-notify_alert slds-alert_error" role="alert">
      <span class="slds-assistive-text">Error</span>
      <lightning-icon icon-name="utility:error" alternative-text="Error" size="x-small" class="slds-m-right_x-small"></lightning-icon>
      <h2>{errorMessage}</h2>
    </div>
  </template>
</template>
```

---

## Styling Patterns

### Hooks-First Styling

```css
/* Component CSS - my-component.css */

/* Surface styling with hooks */
.my-card-container {
  background: var(--slds-g-color-surface-1, #ffffff);
  border-radius: var(--slds-g-radius-border-2, 0.25rem);
  box-shadow: var(--slds-g-shadow-1, 0 2px 4px rgba(0,0,0,0.1));
}

/* Spacing with hooks */
.my-content-area {
  padding: var(--slds-g-spacing-4, 1rem);
  margin-bottom: var(--slds-g-spacing-3, 0.75rem);
}

/* Typography with hooks */
.my-heading {
  font-size: var(--slds-g-font-size-5, 1.125rem);
  font-weight: var(--slds-g-font-weight-bold, 700);
  color: var(--slds-g-color-on-surface-1, #181818);
}

.my-body-text {
  font-size: var(--slds-g-font-size-3, 0.875rem);
  color: var(--slds-g-color-on-surface-2, #444444);
  line-height: var(--slds-g-font-line-height-body, 1.5);
}

/* Accent colors */
.my-accent-border {
  border-left: 4px solid var(--slds-g-color-accent-1, #0176d3);
}

/* Feedback colors */
.my-error-text {
  color: var(--slds-g-color-error-1, #c23934);
}

.my-success-text {
  color: var(--slds-g-color-success-1, #2e844a);
}
```

### Utilities-First Layout

```html
<!-- Use utility classes for layout, spacing, typography -->
<div class="slds-grid slds-wrap slds-gutters">
  
  <!-- Responsive column -->
  <div class="slds-col slds-size_1-of-1 slds-medium-size_1-of-2 slds-large-size_1-of-3">
    
    <!-- Card with utility spacing -->
    <div class="slds-card slds-m-bottom_medium">
      <div class="slds-card__body slds-p-around_medium">
        
        <!-- Typography utilities -->
        <h3 class="slds-text-heading_small slds-m-bottom_small">Card Title</h3>
        <p class="slds-text-body_regular slds-text-color_weak">Card description text</p>
        
        <!-- Spacing utilities -->
        <div class="slds-m-top_medium">
          <lightning-button label="Action" variant="brand"></lightning-button>
        </div>
        
      </div>
    </div>
  </div>
  
</div>
```

### Custom CSS Only When Needed

```css
/* Use custom CSS only when no hook/utility exists */

/* Animations - no hooks exist */
.my-fade-in {
  animation: fadeIn 0.3s ease-in-out;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* Complex gradients - use hook colors */
.my-gradient-header {
  background: linear-gradient(
    to bottom,
    var(--slds-g-color-surface-1, #ffffff),
    var(--slds-g-color-surface-2, #f3f3f3)
  );
}

/* Custom positioning - no hooks */
.my-floating-button {
  position: fixed;
  bottom: var(--slds-g-spacing-4, 1rem);
  right: var(--slds-g-spacing-4, 1rem);
  z-index: 100;
}
```

---

## Accessibility Patterns

### Focus Management

```javascript
// Return focus to trigger after modal closes
handleModalClose() {
  this.showModal = false;
  
  // Return focus to the button that opened the modal
  this.template.querySelector('[data-id="open-modal-button"]').focus();
}

// Focus first input in a form
renderedCallback() {
  if (this.shouldFocusFirstInput) {
    const firstInput = this.template.querySelector('lightning-input');
    if (firstInput) {
      firstInput.focus();
      this.shouldFocusFirstInput = false;
    }
  }
}
```

### Live Regions

```html
<template>
  <!-- Announce dynamic updates to screen readers -->
  <div class="slds-assistive-text" aria-live="polite" aria-atomic="true">
    {screenReaderMessage}
  </div>
  
  <!-- Visual status message -->
  <template lwc:if={statusMessage}>
    <div class="slds-notify slds-notify_toast slds-theme_success" role="status">
      <span class="slds-assistive-text">Success:</span>
      {statusMessage}
    </div>
  </template>
</template>
```

```javascript
// Update screen reader message
handleSaveSuccess() {
  this.statusMessage = 'Record saved successfully';
  this.screenReaderMessage = 'Record saved successfully'; // Announced by screen reader
}
```

### Keyboard Navigation

```javascript
// Handle keyboard events in composite widgets
handleKeyDown(event) {
  switch (event.key) {
    case 'ArrowDown':
      event.preventDefault();
      this.focusNextItem();
      break;
    case 'ArrowUp':
      event.preventDefault();
      this.focusPreviousItem();
      break;
    case 'Escape':
      this.closeDropdown();
      this.focusTrigger();
      break;
    case 'Enter':
    case ' ':
      event.preventDefault();
      this.selectCurrentItem();
      break;
  }
}
```

---

## State Management Patterns

### Loading State

```html
<template>
  <lightning-card title="Accounts">
    <template lwc:if={isLoading}>
      <div class="slds-is-relative my-spinner-container">
        <!-- CSS: .my-spinner-container { min-height: 12rem; } -->
        <lightning-spinner 
          alternative-text="Loading accounts"
          size="medium">
        </lightning-spinner>
      </div>
    </template>
    
    <template lwc:else>
      <!-- Content -->
    </template>
  </lightning-card>
</template>
```

### Error State

```html
<template>
  <template lwc:if={hasError}>
    <div class="slds-illustration slds-illustration_small slds-p-around_medium">
      <div class="slds-text-longform">
        <h3 class="slds-text-heading_medium slds-m-bottom_small">
          Unable to load data
        </h3>
        <p class="slds-text-body_regular slds-m-bottom_medium">
          {errorMessage}
        </p>
        <lightning-button 
          label="Try Again" 
          variant="brand"
          onclick={handleRetry}>
        </lightning-button>
      </div>
    </div>
  </template>
</template>
```

### Empty State

```html
<template>
  <template lwc:if={isEmpty}>
    <div class="slds-illustration slds-illustration_small slds-p-around_medium slds-text-align_center">
      <lightning-icon 
        icon-name="utility:search" 
        size="large"
        alternative-text=""
        class="slds-m-bottom_medium">
      </lightning-icon>
      <h3 class="slds-text-heading_medium slds-m-bottom_small">
        No results found
      </h3>
      <p class="slds-text-body_regular slds-text-color_weak slds-m-bottom_medium">
        Try adjusting your search criteria
      </p>
      <lightning-button 
        label="Clear Filters" 
        onclick={handleClearFilters}>
      </lightning-button>
    </div>
  </template>
</template>
```

---

## Responsive Patterns

### Responsive Grid

```html
<!-- Mobile-first responsive columns -->
<div class="slds-grid slds-wrap slds-gutters">
  <div class="slds-col slds-size_1-of-1 slds-small-size_1-of-2 slds-medium-size_1-of-3 slds-large-size_1-of-4">
    <!-- Content -->
  </div>
</div>
```

### Responsive Visibility

```html
<!-- Show different content based on viewport -->
<div class="slds-show slds-hide_medium">
  <!-- Mobile: Show hamburger menu -->
  <lightning-button-icon 
    icon-name="utility:rows" 
    alternative-text="Menu">
  </lightning-button-icon>
</div>

<nav class="slds-hide slds-show_medium">
  <!-- Desktop: Show full navigation -->
  <lightning-horizontal-navigation items={navItems}></lightning-horizontal-navigation>
</nav>
```

### Responsive Form Layout

```html
<div class="slds-form slds-form_compound">
  <div class="slds-grid slds-wrap slds-gutters_small">
    <!-- Full width on mobile, half on larger screens -->
    <div class="slds-col slds-size_1-of-1 slds-medium-size_1-of-2">
      <lightning-input label="First Name" required></lightning-input>
    </div>
    <div class="slds-col slds-size_1-of-1 slds-medium-size_1-of-2">
      <lightning-input label="Last Name" required></lightning-input>
    </div>
    <!-- Full width email field -->
    <div class="slds-col slds-size_1-of-1">
      <lightning-input type="email" label="Email" required></lightning-input>
    </div>
  </div>
</div>
```
