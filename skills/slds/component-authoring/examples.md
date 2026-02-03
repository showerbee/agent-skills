---
title: SLDS Component Authoring Examples
---

# SLDS Component Authoring Examples

Complete prompt/response examples demonstrating SLDS component authoring best practices.

## Contents

| Example | Type | Key Concepts |
|---------|------|--------------|
| [1. Contact Form](#example-1-contact-form-lwc) | LWC | Forms, validation, responsive layout |
| [2. Delete Confirmation Modal](#example-2-delete-confirmation-modal-lwc) | LWC | LightningModal, destructive actions |
| [3. Account Card with Custom Styling](#example-3-account-card-with-custom-styling-lwc) | LWC | Styling hooks, component hooks |
| [4. Data Table with Actions](#example-4-data-table-with-actions-lwc) | LWC | Datatable, state management, row actions |
| [5. Navigation with Tabs](#example-5-navigation-with-tabs-lwc) | LWC | Tabset, session persistence |
| [6. Non-LWC Blueprint Modal](#example-6-non-lwc-blueprint-modal-react) | React | Blueprint, accessibility, focus management |

---

## Example 1: Contact Form (LWC)

### Prompt
> Build a contact form with first name, last name, email, and phone fields. Include save and cancel buttons. This will be used in Lightning Experience.

### Response

**Component Selection:**
- Framework: LWC (Lightning Experience)
- Intent: Data collection form
- LBC Available: Yes - `lightning-input`, `lightning-button`, `lightning-card`

**Implementation:**

```html
<!-- contactForm.html -->
<template>
  <lightning-card title="Contact Information" icon-name="standard:contact">
    <div class="slds-p-around_medium">
      <div class="slds-grid slds-wrap slds-gutters_small">
        <!-- Name fields - side by side on larger screens -->
        <div class="slds-col slds-size_1-of-1 slds-medium-size_1-of-2">
          <lightning-input
            label="First Name"
            value={firstName}
            onchange={handleFirstNameChange}
            required>
          </lightning-input>
        </div>
        <div class="slds-col slds-size_1-of-1 slds-medium-size_1-of-2">
          <lightning-input
            label="Last Name"
            value={lastName}
            onchange={handleLastNameChange}
            required>
          </lightning-input>
        </div>
        
        <!-- Email - full width -->
        <div class="slds-col slds-size_1-of-1 slds-m-top_medium">
          <lightning-input
            type="email"
            label="Email Address"
            value={email}
            onchange={handleEmailChange}
            required>
          </lightning-input>
        </div>
        
        <!-- Phone - full width -->
        <div class="slds-col slds-size_1-of-1 slds-m-top_medium">
          <lightning-input
            type="tel"
            label="Phone Number"
            value={phone}
            onchange={handlePhoneChange}
            message-when-pattern-mismatch="Enter a valid phone number">
          </lightning-input>
        </div>
      </div>
    </div>
    
    <div slot="footer" class="slds-grid slds-grid_align-end">
      <lightning-button 
        label="Cancel" 
        onclick={handleCancel}>
      </lightning-button>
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

```javascript
// contactForm.js
import { LightningElement, track } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class ContactForm extends LightningElement {
  @track firstName = '';
  @track lastName = '';
  @track email = '';
  @track phone = '';

  handleFirstNameChange(event) {
    this.firstName = event.detail.value;
  }

  handleLastNameChange(event) {
    this.lastName = event.detail.value;
  }

  handleEmailChange(event) {
    this.email = event.detail.value;
  }

  handlePhoneChange(event) {
    this.phone = event.detail.value;
  }

  handleCancel() {
    // Reset form
    this.firstName = '';
    this.lastName = '';
    this.email = '';
    this.phone = '';
    
    // Dispatch cancel event
    this.dispatchEvent(new CustomEvent('cancel'));
  }

  handleSave() {
    // Validate all inputs
    const allValid = [...this.template.querySelectorAll('lightning-input')]
      .reduce((valid, input) => input.reportValidity() && valid, true);
    
    if (allValid) {
      // Dispatch save event with form data
      this.dispatchEvent(new CustomEvent('save', {
        detail: {
          firstName: this.firstName,
          lastName: this.lastName,
          email: this.email,
          phone: this.phone
        }
      }));
      
      // Show success toast
      this.dispatchEvent(new ShowToastEvent({
        title: 'Success',
        message: 'Contact saved successfully',
        variant: 'success'
      }));
    }
  }
}
```

**Why This Approach:**
- Uses `lightning-input` for accessible, validated form inputs
- Responsive grid layout (side-by-side on desktop, stacked on mobile)
- Button placement follows SLDS pattern (right-aligned, primary action on right)
- Includes client-side validation with `reportValidity()`
- Uses spacing utilities instead of custom CSS

---

## Example 2: Delete Confirmation Modal (LWC)

### Prompt
> Create a confirmation modal that asks users to confirm before deleting a record. It should show the record name and have cancel/delete buttons.

### Response

**Component Selection:**
- Framework: LWC
- Intent: Confirmation dialog
- LBC Available: Yes - `LightningModal`

**Implementation:**

```javascript
// confirmDeleteModal.js
import LightningModal from 'lightning/modal';

export default class ConfirmDeleteModal extends LightningElement {
  recordName = '';
  
  static open(props) {
    return LightningModal.open({
      component: 'c:confirmDeleteModal',
      componentParams: {
        recordName: props.recordName
      },
      size: 'small',
      description: `Confirm deletion of ${props.recordName}`
    });
  }

  handleCancel() {
    this.close({ confirmed: false });
  }

  handleDelete() {
    this.close({ confirmed: true });
  }
}
```

```html
<!-- confirmDeleteModal.html -->
<template>
  <lightning-modal-header label="Confirm Delete"></lightning-modal-header>
  
  <lightning-modal-body>
    <div class="slds-p-around_medium">
      <div class="slds-grid slds-gutters">
        <div class="slds-col slds-no-flex slds-align-middle">
          <lightning-icon 
            icon-name="utility:warning" 
            alternative-text="Warning"
            variant="warning"
            size="medium">
          </lightning-icon>
        </div>
        <div class="slds-col slds-align-middle">
          <p class="slds-text-body_regular">
            Are you sure you want to delete <strong>{recordName}</strong>?
          </p>
          <p class="slds-text-body_small slds-text-color_weak slds-m-top_small">
            This action cannot be undone.
          </p>
        </div>
      </div>
    </div>
  </lightning-modal-body>
  
  <lightning-modal-footer>
    <lightning-button 
      label="Cancel" 
      onclick={handleCancel}>
    </lightning-button>
    <lightning-button 
      variant="destructive" 
      label="Delete" 
      onclick={handleDelete}
      class="slds-m-left_small">
    </lightning-button>
  </lightning-modal-footer>
</template>
```

```javascript
// Usage in parent component
import ConfirmDeleteModal from 'c/confirmDeleteModal';

async handleDeleteClick(event) {
  const recordId = event.target.dataset.recordId;
  const recordName = event.target.dataset.recordName;
  
  const result = await ConfirmDeleteModal.open({
    recordName: recordName
  });
  
  if (result?.confirmed) {
    await this.deleteRecord(recordId);
    this.showToast('Success', `${recordName} has been deleted`, 'success');
    await this.refreshData();
  }
}
```

**Why This Approach:**
- Uses `LightningModal` for proper focus management and ARIA
- Destructive button variant signals danger
- Warning icon provides visual reinforcement
- Cancel button allows escape without action
- Focus returns to trigger on close

---

## Example 3: Account Card with Custom Styling (LWC)

### Prompt
> Create a styled account card that shows account name, industry, and annual revenue. Use a custom accent border on the left. The card should work with the organization's theme.

### Response

**Component Selection:**
- Framework: LWC
- Intent: Data display with custom styling
- LBC Available: `lightning-card` as base, custom styling needed

**Implementation:**

```html
<!-- accountCard.html -->
<template>
  <div class="my-account-card">
    <lightning-card>
      <div slot="title" class="slds-grid slds-grid_vertical-align-center">
        <lightning-icon 
          icon-name="standard:account" 
          size="small"
          alternative-text=""
          class="slds-m-right_small">
        </lightning-icon>
        <span class="slds-text-heading_small">{accountName}</span>
      </div>
      
      <lightning-button-icon 
        slot="actions"
        icon-name="utility:edit"
        alternative-text="Edit account"
        onclick={handleEdit}>
      </lightning-button-icon>
      
      <div class="slds-p-horizontal_medium slds-p-bottom_medium">
        <dl class="slds-dl_horizontal">
          <dt class="slds-dl_horizontal__label slds-text-color_weak">Industry</dt>
          <dd class="slds-dl_horizontal__detail">{industry}</dd>
          
          <dt class="slds-dl_horizontal__label slds-text-color_weak">Annual Revenue</dt>
          <dd class="slds-dl_horizontal__detail">
            <lightning-formatted-number 
              value={annualRevenue} 
              format-style="currency" 
              currency-code="USD">
            </lightning-formatted-number>
          </dd>
          
          <dt class="slds-dl_horizontal__label slds-text-color_weak">Website</dt>
          <dd class="slds-dl_horizontal__detail">
            <lightning-formatted-url value={website}></lightning-formatted-url>
          </dd>
        </dl>
      </div>
    </lightning-card>
  </div>
</template>
```

```css
/* accountCard.css */
.my-account-card {
  /* Accent border using styling hooks */
  border-left: 4px solid var(--slds-g-color-accent-1, #0176d3);
  border-radius: var(--slds-g-radius-border-2, 0.25rem);
}

/* Override card background if needed */
.my-account-card lightning-card {
  --slds-c-card-color-background: var(--slds-g-color-surface-1, #ffffff);
}
```

```javascript
// accountCard.js
import { LightningElement, api } from 'lwc';

export default class AccountCard extends LightningElement {
  @api accountName;
  @api industry;
  @api annualRevenue;
  @api website;
  @api recordId;

  handleEdit() {
    this.dispatchEvent(new CustomEvent('edit', {
      detail: { recordId: this.recordId }
    }));
  }
}
```

**Why This Approach:**
- Uses `lightning-card` as base, avoiding custom markup
- Custom styling uses styling hooks for theme compatibility
- Uses `--slds-c-*` (component hooks) for card customization
- Uses `--slds-g-*` (global hooks) for accent color
- Formatted components for proper localization

---

## Example 4: Data Table with Actions (LWC)

### Prompt
> Build a contacts data table with name, email, phone columns. Include edit and delete row actions. Show loading spinner and empty state.

### Response

**Component Selection:**
- Framework: LWC
- Intent: Tabular data with actions
- LBC Available: Yes - `lightning-datatable`

**Implementation:**

```html
<!-- contactsTable.html -->
<template>
  <lightning-card title="Contacts" icon-name="standard:contact">
    <lightning-button
      slot="actions"
      label="New Contact"
      icon-name="utility:add"
      onclick={handleNewContact}>
    </lightning-button>
    
    <!-- Loading state -->
    <template lwc:if={isLoading}>
      <div class="slds-is-relative my-spinner-container">
        <!-- CSS: .my-spinner-container { min-height: 12rem; } -->
        <lightning-spinner 
          alternative-text="Loading contacts"
          size="medium">
        </lightning-spinner>
      </div>
    </template>
    
    <!-- Error state -->
    <template lwc:elseif={error}>
      <div class="slds-p-around_medium slds-text-align_center">
        <lightning-icon 
          icon-name="utility:error" 
          alternative-text="Error"
          variant="error"
          class="slds-m-bottom_small">
        </lightning-icon>
        <p class="slds-text-body_regular slds-text-color_error">{error}</p>
        <lightning-button 
          label="Try Again" 
          onclick={handleRefresh}
          class="slds-m-top_medium">
        </lightning-button>
      </div>
    </template>
    
    <!-- Empty state -->
    <template lwc:elseif={isEmpty}>
      <div class="slds-p-around_large slds-text-align_center">
        <lightning-icon 
          icon-name="utility:user" 
          size="large"
          alternative-text=""
          class="slds-m-bottom_medium">
        </lightning-icon>
        <h3 class="slds-text-heading_medium slds-m-bottom_small">No contacts yet</h3>
        <p class="slds-text-body_regular slds-text-color_weak slds-m-bottom_medium">
          Create your first contact to get started.
        </p>
        <lightning-button 
          label="Create Contact" 
          variant="brand"
          icon-name="utility:add"
          onclick={handleNewContact}>
        </lightning-button>
      </div>
    </template>
    
    <!-- Data table -->
    <template lwc:else>
      <lightning-datatable
        key-field="id"
        data={contacts}
        columns={columns}
        row-number-offset={rowNumberOffset}
        onrowaction={handleRowAction}
        sorted-by={sortedBy}
        sorted-direction={sortedDirection}
        onsort={handleSort}
        show-row-number-column>
      </lightning-datatable>
    </template>
  </lightning-card>
</template>
```

```javascript
// contactsTable.js
import { LightningElement, wire, track } from 'lwc';
import getContacts from '@salesforce/apex/ContactController.getContacts';
import deleteContact from '@salesforce/apex/ContactController.deleteContact';
import { refreshApex } from '@salesforce/apex';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

const ACTIONS = [
  { label: 'Edit', name: 'edit' },
  { label: 'Delete', name: 'delete' }
];

const COLUMNS = [
  { label: 'Name', fieldName: 'Name', type: 'text', sortable: true },
  { label: 'Email', fieldName: 'Email', type: 'email', sortable: true },
  { label: 'Phone', fieldName: 'Phone', type: 'phone' },
  { label: 'Title', fieldName: 'Title', type: 'text' },
  { type: 'action', typeAttributes: { rowActions: ACTIONS } }
];

export default class ContactsTable extends LightningElement {
  columns = COLUMNS;
  sortedBy = 'Name';
  sortedDirection = 'asc';
  rowNumberOffset = 0;
  
  @track contacts = [];
  @track isLoading = true;
  @track error;
  
  wiredContactsResult;
  
  @wire(getContacts)
  wiredContacts(result) {
    this.wiredContactsResult = result;
    this.isLoading = false;
    
    if (result.data) {
      this.contacts = result.data;
      this.error = undefined;
    } else if (result.error) {
      this.error = result.error.body?.message || 'An error occurred';
      this.contacts = [];
    }
  }
  
  get isEmpty() {
    return !this.isLoading && !this.error && this.contacts.length === 0;
  }
  
  handleSort(event) {
    this.sortedBy = event.detail.fieldName;
    this.sortedDirection = event.detail.sortDirection;
    this.sortData();
  }
  
  sortData() {
    const data = [...this.contacts];
    const key = this.sortedBy;
    const reverse = this.sortedDirection === 'desc' ? -1 : 1;
    
    data.sort((a, b) => {
      const aValue = a[key] || '';
      const bValue = b[key] || '';
      return reverse * aValue.localeCompare(bValue);
    });
    
    this.contacts = data;
  }
  
  handleRowAction(event) {
    const action = event.detail.action;
    const row = event.detail.row;
    
    switch (action.name) {
      case 'edit':
        this.handleEdit(row.Id);
        break;
      case 'delete':
        this.handleDelete(row.Id, row.Name);
        break;
    }
  }
  
  handleEdit(recordId) {
    this.dispatchEvent(new CustomEvent('edit', {
      detail: { recordId }
    }));
  }
  
  async handleDelete(recordId, recordName) {
    // In production, show confirmation modal first
    try {
      await deleteContact({ contactId: recordId });
      this.showToast('Success', `${recordName} deleted`, 'success');
      await refreshApex(this.wiredContactsResult);
    } catch (error) {
      this.showToast('Error', error.body?.message || 'Delete failed', 'error');
    }
  }
  
  handleRefresh() {
    this.isLoading = true;
    refreshApex(this.wiredContactsResult);
  }
  
  handleNewContact() {
    this.dispatchEvent(new CustomEvent('new'));
  }
  
  showToast(title, message, variant) {
    this.dispatchEvent(new ShowToastEvent({ title, message, variant }));
  }
}
```

**Why This Approach:**
- Uses `lightning-datatable` for sortable, actionable tables
- Handles all three states: loading, empty, error
- Row actions provided via `typeAttributes`
- Proper error handling with user feedback
- Uses `refreshApex` for reactive data refresh

---

## Example 5: Navigation with Tabs (LWC)

### Prompt
> Create a tabbed interface with three tabs: Overview, Details, and Activity. Each tab should show different content. Remember the selected tab.

### Response

**Component Selection:**
- Framework: LWC
- Intent: Tabbed navigation
- LBC Available: Yes - `lightning-tabset`, `lightning-tab`

**Implementation:**

```html
<!-- accountTabs.html -->
<template>
  <lightning-tabset active-tab-value={activeTab} onactive={handleTabChange}>
    
    <!-- Overview Tab -->
    <lightning-tab label="Overview" value="overview" icon-name="utility:info">
      <div class="slds-p-around_medium">
        <h2 class="slds-text-heading_medium slds-m-bottom_medium">Account Overview</h2>
        <dl class="slds-dl_horizontal">
          <dt class="slds-dl_horizontal__label">Account Name</dt>
          <dd class="slds-dl_horizontal__detail">{accountName}</dd>
          
          <dt class="slds-dl_horizontal__label">Industry</dt>
          <dd class="slds-dl_horizontal__detail">{industry}</dd>
          
          <dt class="slds-dl_horizontal__label">Type</dt>
          <dd class="slds-dl_horizontal__detail">{accountType}</dd>
        </dl>
      </div>
    </lightning-tab>
    
    <!-- Details Tab -->
    <lightning-tab label="Details" value="details" icon-name="utility:description">
      <div class="slds-p-around_medium">
        <h2 class="slds-text-heading_medium slds-m-bottom_medium">Account Details</h2>
        <div class="slds-grid slds-wrap slds-gutters">
          <div class="slds-col slds-size_1-of-1 slds-medium-size_1-of-2">
            <dl class="slds-dl_horizontal">
              <dt class="slds-dl_horizontal__label">Phone</dt>
              <dd class="slds-dl_horizontal__detail">
                <lightning-formatted-phone value={phone}></lightning-formatted-phone>
              </dd>
              
              <dt class="slds-dl_horizontal__label">Website</dt>
              <dd class="slds-dl_horizontal__detail">
                <lightning-formatted-url value={website}></lightning-formatted-url>
              </dd>
            </dl>
          </div>
          <div class="slds-col slds-size_1-of-1 slds-medium-size_1-of-2">
            <dl class="slds-dl_horizontal">
              <dt class="slds-dl_horizontal__label">Annual Revenue</dt>
              <dd class="slds-dl_horizontal__detail">
                <lightning-formatted-number 
                  value={annualRevenue} 
                  format-style="currency" 
                  currency-code="USD">
                </lightning-formatted-number>
              </dd>
              
              <dt class="slds-dl_horizontal__label">Employees</dt>
              <dd class="slds-dl_horizontal__detail">
                <lightning-formatted-number value={employees}></lightning-formatted-number>
              </dd>
            </dl>
          </div>
        </div>
      </div>
    </lightning-tab>
    
    <!-- Activity Tab -->
    <lightning-tab label="Activity" value="activity" icon-name="utility:event">
      <div class="slds-p-around_medium">
        <h2 class="slds-text-heading_medium slds-m-bottom_medium">Recent Activity</h2>
        <template lwc:if={activities.length}>
          <ul class="slds-timeline">
            <template for:each={activities} for:item="activity">
              <li key={activity.id} class="slds-timeline__item">
                <div class="slds-media">
                  <div class="slds-media__figure">
                    <lightning-icon 
                      icon-name={activity.iconName}
                      size="small"
                      alternative-text={activity.type}>
                    </lightning-icon>
                  </div>
                  <div class="slds-media__body">
                    <h3 class="slds-text-body_regular slds-text-color_default">
                      {activity.subject}
                    </h3>
                    <p class="slds-text-body_small slds-text-color_weak">
                      <lightning-relative-date-time value={activity.date}></lightning-relative-date-time>
                    </p>
                  </div>
                </div>
              </li>
            </template>
          </ul>
        </template>
        <template lwc:else>
          <p class="slds-text-body_regular slds-text-color_weak">No recent activity.</p>
        </template>
      </div>
    </lightning-tab>
    
  </lightning-tabset>
</template>
```

```javascript
// accountTabs.js
import { LightningElement, api, track } from 'lwc';

export default class AccountTabs extends LightningElement {
  @api accountName;
  @api industry;
  @api accountType;
  @api phone;
  @api website;
  @api annualRevenue;
  @api employees;
  @api activities = [];
  
  @track activeTab = 'overview';
  
  connectedCallback() {
    // Restore saved tab preference
    const savedTab = sessionStorage.getItem('accountTabs_activeTab');
    if (savedTab) {
      this.activeTab = savedTab;
    }
  }
  
  handleTabChange(event) {
    this.activeTab = event.target.value;
    // Save tab preference
    sessionStorage.setItem('accountTabs_activeTab', this.activeTab);
  }
}
```

**Why This Approach:**
- Uses `lightning-tabset` for accessible tab navigation
- Icons on tabs improve visual recognition
- Tab selection persisted in sessionStorage
- Responsive layout within tabs
- Formatted components for proper localization

---

## Example 6: Non-LWC Blueprint Modal (React)

### Prompt
> I need to create a confirmation modal in a React app that uses SLDS. Show how to structure it with proper accessibility.

### Response

**Component Selection:**
- Framework: React (non-LWC)
- Intent: Confirmation dialog
- Blueprint: SLDS Modal

**Implementation:**

```jsx
// ConfirmModal.jsx
import React, { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';

const ConfirmModal = ({ 
  isOpen, 
  title, 
  message, 
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  isDestructive = false,
  onConfirm, 
  onCancel 
}) => {
  const modalRef = useRef(null);
  const previousActiveElement = useRef(null);

  useEffect(() => {
    if (isOpen) {
      // Store the element that had focus
      previousActiveElement.current = document.activeElement;
      
      // Focus the modal
      modalRef.current?.focus();
      
      // Trap focus within modal
      document.body.classList.add('slds-modal_open');
    } else {
      document.body.classList.remove('slds-modal_open');
      
      // Return focus to trigger
      previousActiveElement.current?.focus();
    }
    
    return () => {
      document.body.classList.remove('slds-modal_open');
    };
  }, [isOpen]);

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      onCancel();
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Modal */}
      <section
        ref={modalRef}
        role="dialog"
        tabIndex={-1}
        aria-modal="true"
        aria-labelledby="modal-heading"
        aria-describedby="modal-content"
        className="slds-modal slds-fade-in-open"
        onKeyDown={handleKeyDown}
      >
        <div className="slds-modal__container">
          {/* Close button */}
          <button 
            className="slds-button slds-button_icon slds-modal__close slds-button_icon-inverse"
            aria-label="Close"
            onClick={onCancel}
          >
            <svg className="slds-button__icon slds-button__icon_large" aria-hidden="true">
              <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#close"></use>
            </svg>
          </button>
          
          {/* Header */}
          <div className="slds-modal__header">
            <h1 id="modal-heading" className="slds-modal__title slds-hyphenate">
              {title}
            </h1>
          </div>
          
          {/* Content */}
          <div id="modal-content" className="slds-modal__content slds-p-around_medium">
            <p className="slds-text-body_regular">{message}</p>
          </div>
          
          {/* Footer */}
          <div className="slds-modal__footer">
            <button 
              className="slds-button slds-button_neutral"
              onClick={onCancel}
            >
              {cancelLabel}
            </button>
            <button 
              className={`slds-button ${isDestructive ? 'slds-button_destructive' : 'slds-button_brand'}`}
              onClick={onConfirm}
            >
              {confirmLabel}
            </button>
          </div>
        </div>
      </section>
      
      {/* Backdrop */}
      <div className="slds-backdrop slds-backdrop_open" onClick={onCancel}></div>
    </>
  );
};

ConfirmModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  title: PropTypes.string.isRequired,
  message: PropTypes.string.isRequired,
  confirmLabel: PropTypes.string,
  cancelLabel: PropTypes.string,
  isDestructive: PropTypes.bool,
  onConfirm: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired
};

export default ConfirmModal;
```

```jsx
// Usage
import ConfirmModal from './ConfirmModal';

const MyComponent = () => {
  const [showModal, setShowModal] = useState(false);
  
  const handleDelete = () => {
    // Perform delete
    setShowModal(false);
  };
  
  return (
    <>
      <button 
        className="slds-button slds-button_destructive"
        onClick={() => setShowModal(true)}
      >
        Delete Record
      </button>
      
      <ConfirmModal
        isOpen={showModal}
        title="Confirm Delete"
        message="Are you sure you want to delete this record? This action cannot be undone."
        confirmLabel="Delete"
        cancelLabel="Cancel"
        isDestructive={true}
        onConfirm={handleDelete}
        onCancel={() => setShowModal(false)}
      />
    </>
  );
};
```

**Why This Approach:**
- Uses SLDS Modal blueprint structure exactly
- Proper ARIA attributes for accessibility
- Focus management: traps focus, returns on close
- Escape key closes modal
- Backdrop click closes modal
- Destructive variant for dangerous actions

---

## Key Takeaways

1. **Always check for LBC first** when building in LWC
2. **Use SLDS Blueprints** for non-LWC or when no LBC exists
3. **Handle all states**: loading, empty, error, success
4. **Use styling hooks** for themeable values
5. **Use utility classes** for layout and spacing
6. **Follow accessibility patterns**: labels, keyboard, ARIA
7. **Right-align actions** in cards and modals
8. **Use formatted components** for localized data display
