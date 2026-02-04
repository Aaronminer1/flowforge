# FlowForge Component Reference

Complete reference for all UI components available in FlowForge.

---

## Input Components

### Button

Interactive button with multiple style variants.

**Icon:** 🔘  
**Category:** inputs  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| text | string | "Button" | Button label text |
| variant | enum | "primary" | Style variant: "primary", "secondary", "outline" |
| size | enum | "medium" | Size: "small", "medium", "large" |

**Preview:**
```
┌─────────────────┐
│     Button      │
└─────────────────┘
```

---

### Text Input

Single-line text input field.

**Icon:** 📝  
**Category:** inputs  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| label | string | "Input Label" | Label above input |
| placeholder | string | "Enter text..." | Placeholder text |
| required | boolean | false | Mark as required |
| inputType | enum | "text" | Type: "text", "email", "password", "number" |

**Preview:**
```
Input Label
┌─────────────────────────┐
│ Enter text...           │
└─────────────────────────┘
```

---

### Text Area

Multi-line text input field.

**Icon:** 📄  
**Category:** inputs  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| label | string | "Description" | Label above textarea |
| placeholder | string | "Enter long text..." | Placeholder text |
| rows | number | 4 | Number of visible rows |

---

### Dropdown

Select input with predefined options.

**Icon:** 📋  
**Category:** inputs  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| label | string | "Select" | Label above dropdown |
| options | array | ["Option 1", "Option 2", "Option 3"] | Available choices |
| placeholder | string | "Choose..." | Default placeholder |

---

### Checkbox

Boolean toggle with label.

**Icon:** ☑️  
**Category:** inputs  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| label | string | "Check this" | Label next to checkbox |
| checked | boolean | false | Initial checked state |

**Preview:**
```
☑ Check this
```

---

### Radio Group

Single selection from multiple options.

**Icon:** 🔘  
**Category:** inputs  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| label | string | "Choose one" | Group label |
| options | array | ["Option A", "Option B", "Option C"] | Available choices |
| selected | string | "" | Initially selected option |

**Preview:**
```
Choose one
○ Option A
○ Option B
○ Option C
```

---

### Toggle Switch

On/off toggle switch.

**Icon:** 🔀  
**Category:** inputs  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| label | string | "Enable feature" | Label for toggle |
| enabled | boolean | false | Initial state |

**Preview:**
```
Enable feature  [====○]
```

---

### Slider

Range value selector.

**Icon:** 🎚️  
**Category:** inputs  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| label | string | "Value" | Slider label |
| min | number | 0 | Minimum value |
| max | number | 100 | Maximum value |
| value | number | 50 | Current value |
| showValue | boolean | true | Display current value |

**Preview:**
```
Value                  50
├────────●─────────────┤
```

---

### Date Picker

Date selection input.

**Icon:** 📅  
**Category:** inputs  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| label | string | "Date" | Input label |
| placeholder | string | "Select date..." | Placeholder text |
| format | string | "MM/DD/YYYY" | Date display format |

---

### Time Picker

Time selection input.

**Icon:** 🕐  
**Category:** inputs  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| label | string | "Time" | Input label |
| placeholder | string | "Select time..." | Placeholder text |
| format | enum | "12h" | Format: "12h" or "24h" |

---

### File Upload

File input with drag-and-drop support.

**Icon:** 📁  
**Category:** inputs  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| label | string | "Upload File" | Input label |
| accept | string | "*" | Accepted file types |
| multiple | boolean | false | Allow multiple files |

**Preview:**
```
Upload File
┌ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┐
│        📁          │
│  Click or drag file │
└ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┘
```

---

### Search Box

Search input with icon.

**Icon:** 🔍  
**Category:** inputs  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| placeholder | string | "Search..." | Placeholder text |
| showIcon | boolean | true | Show search icon |

**Preview:**
```
┌──────────────────────────┐
│ 🔍 Search...             │
└──────────────────────────┘
```

---

## Display Components

### Text

Static text display.

**Icon:** 📝  
**Category:** display  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| content | string | "Text content" | Display text |
| fontSize | number | 14 | Font size in pixels |
| fontWeight | enum | "normal" | Weight: "normal", "medium", "bold" |

---

### Heading

Section headings (H1-H4).

**Icon:** 🔤  
**Category:** display  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| content | string | "Heading" | Heading text |
| level | enum | "h2" | Level: "h1", "h2", "h3", "h4" |

---

### Label

Form field label.

**Icon:** 🏷️  
**Category:** display  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| text | string | "Label" | Label text |

---

### Badge

Status indicator badge.

**Icon:** 🔴  
**Category:** display  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| text | string | "Badge" | Badge text |
| variant | enum | "primary" | Color: "primary", "success", "warning", "error" |

**Preview:**
```
[Badge]  [Success]  [Warning]  [Error]
```

---

### Icon

Emoji or icon display.

**Icon:** ⭐  
**Category:** display  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| icon | string | "⭐" | Icon character/emoji |
| size | number | 24 | Icon size in pixels |

---

### Avatar

User profile image/initials.

**Icon:** 👤  
**Category:** display  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| src | string | "" | Image URL (optional) |
| initials | string | "AB" | Fallback initials |
| size | enum | "medium" | Size: "small", "medium", "large" |

---

### Image

Image display component.

**Icon:** 🖼️  
**Category:** display  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| src | string | "" | Image URL |
| alt | string | "Image" | Alt text |
| fit | enum | "cover" | Fit: "cover", "contain", "fill" |

---

### Video

Video player component.

**Icon:** 🎬  
**Category:** display  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| src | string | "" | Video URL |
| autoplay | boolean | false | Auto-play video |
| controls | boolean | true | Show controls |

---

### Divider

Horizontal or vertical divider line.

**Icon:** ➖  
**Category:** display  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| orientation | enum | "horizontal" | Direction: "horizontal", "vertical" |

---

### Spacer

Empty space for layout purposes.

**Icon:** ⬜  
**Category:** display  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| height | number | 20 | Spacer height |

---

### Progress Bar

Progress indicator.

**Icon:** 📊  
**Category:** display  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| value | number | 60 | Progress percentage (0-100) |
| showLabel | boolean | true | Show percentage label |

**Preview:**
```
60%
[████████████░░░░░░░░]
```

---

### Spinner

Loading indicator.

**Icon:** ⏳  
**Category:** display  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| label | string | "Loading..." | Loading text |
| size | enum | "medium" | Size: "small", "medium", "large" |

---

## Layout Components

### Card

Content container with shadow.

**Icon:** 🃏  
**Category:** layout  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| title | string | "Card Title" | Card header |
| content | string | "Card content" | Card body text |
| showShadow | boolean | true | Apply shadow |

**Preview:**
```
┌─────────────────────────┐
│ Card Title              │
│                         │
│ Card content goes here  │
└─────────────────────────┘
```

---

### Container

Generic wrapper for grouping elements.

**Icon:** 📦  
**Category:** layout  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| padding | number | 16 | Internal padding |

---

### Row

Horizontal flex container.

**Icon:** ↔️  
**Category:** layout  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| gap | number | 8 | Space between items |
| justify | enum | "start" | Justify: "start", "center", "end", "between" |
| align | enum | "center" | Align: "start", "center", "end", "stretch" |

---

### Column

Vertical flex container.

**Icon:** ↕️  
**Category:** layout  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| gap | number | 8 | Space between items |
| align | enum | "stretch" | Align: "start", "center", "end", "stretch" |

---

### Grid

CSS Grid layout container.

**Icon:** 🔲  
**Category:** layout  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| columns | number | 3 | Number of columns |
| gap | number | 8 | Gap between items |

---

### Accordion

Collapsible content sections.

**Icon:** 📂  
**Category:** layout  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| items | array | [{title: "Section 1", content: "Content"}] | Accordion items |
| allowMultiple | boolean | false | Allow multiple open |

---

### Tabs

Tabbed content container.

**Icon:** 📑  
**Category:** layout  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| tabs | array | ["Tab 1", "Tab 2", "Tab 3"] | Tab labels |
| activeTab | number | 0 | Initially active tab index |

**Preview:**
```
[Tab 1] [Tab 2] [Tab 3]
─────────────────────────
Tab content here
```

---

### Modal

Dialog overlay container.

**Icon:** 💬  
**Category:** layout  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| triggerText | string | "Open Modal" | Button text to open |
| title | string | "Modal Title" | Modal header |

---

## Data Components

### Table

Data table with columns.

**Icon:** 📊  
**Category:** data  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| columns | array | ["Col 1", "Col 2", "Col 3"] | Column headers |
| rows | number | 5 | Number of rows |

---

### List

Scrollable list of items.

**Icon:** 📃  
**Category:** data  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| items | array | ["Item 1", "Item 2", "Item 3"] | List items |
| layout | enum | "vertical" | Direction: "vertical", "horizontal" |

---

### Data Grid

Sortable, filterable data table.

**Icon:** 📈  
**Category:** data  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| columns | array | ["Name", "Value", "Date"] | Column definitions |
| sortable | boolean | true | Enable sorting |
| filterable | boolean | true | Enable filtering |

---

### Chart

Data visualization chart.

**Icon:** 📉  
**Category:** data  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| title | string | "Chart" | Chart title |
| type | enum | "bar" | Type: "bar", "line", "pie", "area" |

---

### Calendar

Calendar display component.

**Icon:** 📆  
**Category:** data  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| showHeader | boolean | true | Show month/year header |
| selectable | boolean | true | Allow date selection |

---

## Navigation Components

### Nav

Navigation menu.

**Icon:** 🧭  
**Category:** navigation  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| items | array | ["Home", "About", "Contact"] | Nav items |
| layout | enum | "horizontal" | Direction: "horizontal", "vertical" |

---

### Sidebar

Side navigation panel.

**Icon:** 📚  
**Category:** navigation  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| items | array | ["Dashboard", "Settings", "Profile"] | Menu items |
| collapsed | boolean | false | Start collapsed |

---

### Breadcrumb

Path navigation.

**Icon:** 🍞  
**Category:** navigation  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| items | array | ["Home", "Products", "Details"] | Path items |

**Preview:**
```
Home > Products > Details
```

---

### Link

Hyperlink component.

**Icon:** 🔗  
**Category:** navigation  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| text | string | "Click here" | Link text |
| url | string | "#" | Target URL |

---

### Pagination

Page navigation controls.

**Icon:** 📄  
**Category:** navigation  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| totalPages | number | 10 | Total number of pages |
| currentPage | number | 1 | Current page |

**Preview:**
```
← [1] [2] [3] ... [10] →
```

---

### Stepper

Multi-step progress indicator.

**Icon:** 👣  
**Category:** navigation  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| steps | array | ["Step 1", "Step 2", "Step 3"] | Step labels |
| currentStep | number | 0 | Active step index |

**Preview:**
```
(1)───(2)───(3)
 ✓     ●     ○
```

---

## Form Components

### Form

Form container with submit handling.

**Icon:** 📋  
**Category:** forms  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| submitText | string | "Submit" | Submit button text |

---

### Login Form

Pre-built login form.

**Icon:** 🔐  
**Category:** forms  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| showRemember | boolean | true | Show "Remember me" |
| showForgot | boolean | true | Show "Forgot password" |

**Preview:**
```
┌─────────────────────────┐
│        Login            │
│                         │
│ [      Email       ]    │
│ [     Password     ]    │
│ ☐ Remember me           │
│                         │
│     [ Sign In ]         │
│                         │
│   Forgot password?      │
└─────────────────────────┘
```

---

### Signup Form

Pre-built registration form.

**Icon:** 📝  
**Category:** forms  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| showTerms | boolean | true | Show terms checkbox |
| fields | array | ["name", "email", "password"] | Form fields |

---

### Contact Form

Pre-built contact form.

**Icon:** ✉️  
**Category:** forms  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| showPhone | boolean | false | Include phone field |
| showSubject | boolean | true | Include subject field |

---

## Feedback Components

### Alert

Status message display.

**Icon:** ⚠️  
**Category:** feedback  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| message | string | "Alert message" | Alert text |
| type | enum | "info" | Type: "info", "success", "warning", "error" |
| dismissible | boolean | true | Show close button |

---

### Toast

Notification popup.

**Icon:** 🍞  
**Category:** feedback  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| message | string | "Notification" | Toast message |
| type | enum | "info" | Type: "info", "success", "error" |
| duration | number | 3000 | Auto-dismiss time (ms) |

---

### Tooltip

Hover information popup.

**Icon:** 💭  
**Category:** feedback  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| text | string | "Tooltip text" | Tooltip content |
| position | enum | "top" | Position: "top", "bottom", "left", "right" |

---

### Skeleton

Loading placeholder.

**Icon:** 💀  
**Category:** feedback  
**Platforms:** All

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| lines | number | 3 | Number of skeleton lines |

**Preview:**
```
████████████████████████████
██████████████████████
████████████████
```

---

## Mobile-Only Components

### Bottom Nav

Bottom navigation bar for mobile apps.

**Icon:** 📱  
**Category:** mobile  
**Platforms:** iOS, Android

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| items | array | [{icon: "🏠", label: "Home"}, ...] | Nav items |

**Preview:**
```
┌─────────────────────────────┐
│  🏠      🔍      👤      ⚙️   │
│ Home   Search  Profile  Settings
└─────────────────────────────┘
```

---

### Floating Button

Floating action button (FAB).

**Icon:** ⭕  
**Category:** mobile  
**Platforms:** iOS, Android

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| icon | string | "+" | Button icon |

---

### Pull to Refresh

Pull-down refresh gesture indicator.

**Icon:** 🔄  
**Category:** mobile  
**Platforms:** iOS, Android

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| text | string | "Pull to refresh" | Instruction text |

---

### Swipe Actions

Swipe to reveal actions on list items.

**Icon:** ↔️  
**Category:** mobile  
**Platforms:** iOS, Android

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| leftAction | string | "Archive" | Left swipe action |
| rightAction | string | "Delete" | Right swipe action |

---

### Action Sheet

Bottom sheet menu.

**Icon:** 📜  
**Category:** mobile  
**Platforms:** iOS, Android

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| triggerText | string | "Show Options" | Button text |
| options | array | ["Share", "Edit", "Delete"] | Menu options |

---

## Desktop-Only Components

### Menu Bar

Application menu bar.

**Icon:** 📋  
**Category:** desktop  
**Platforms:** Windows, macOS, Linux

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| menus | array | [{label: "File", items: ["New", "Open"]}] | Menu structure |

**Preview:**
```
File  Edit  View  Help
```

---

### Toolbar

Action toolbar.

**Icon:** 🔧  
**Category:** desktop  
**Platforms:** Windows, macOS, Linux

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| items | array | ["Save", "Undo", "Redo"] | Toolbar buttons |

---

### Status Bar

Bottom status bar.

**Icon:** 📊  
**Category:** desktop  
**Platforms:** Windows, macOS, Linux

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| items | array | ["Ready", "Line 1, Col 1"] | Status items |

---

### Tree View

Hierarchical list view.

**Icon:** 🌲  
**Category:** desktop  
**Platforms:** Windows, macOS, Linux

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| data | array | [{name: "Root", children: [...]}] | Tree structure |

---

### Split View

Resizable split panels.

**Icon:** ⬛  
**Category:** desktop  
**Platforms:** Windows, macOS, Linux

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| orientation | enum | "horizontal" | Split direction |
| initialRatio | number | 0.5 | Initial split ratio |

---

### Context Menu

Right-click menu.

**Icon:** 📜  
**Category:** desktop  
**Platforms:** Windows, macOS, Linux

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| items | array | ["Cut", "Copy", "Paste"] | Menu items |

---

## Web-Only Components

### Header

Website header with logo and navigation.

**Icon:** 🔝  
**Category:** web  
**Platforms:** Web

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| title | string | "My Site" | Site title/logo |
| navItems | array | ["Home", "About", "Contact"] | Nav links |

---

### Footer

Website footer.

**Icon:** 🔚  
**Category:** web  
**Platforms:** Web

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| links | array | ["Privacy", "Terms", "Contact"] | Footer links |
| copyright | string | "© 2026 Company" | Copyright text |

---

### Hero

Hero/banner section.

**Icon:** 🦸  
**Category:** web  
**Platforms:** Web

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| title | string | "Welcome" | Hero heading |
| subtitle | string | "Start building today" | Sub-heading |
| ctaText | string | "Get Started" | CTA button text |

---

### Testimonial

Customer testimonial/quote.

**Icon:** 💬  
**Category:** web  
**Platforms:** Web

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| quote | string | "Great product!" | Testimonial text |
| author | string | "John Doe" | Author name |
| role | string | "CEO, Company" | Author role |

---

### Pricing

Pricing card/table.

**Icon:** 💰  
**Category:** web  
**Platforms:** Web

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| plan | string | "Pro" | Plan name |
| price | string | "$29" | Price |
| period | string | "month" | Billing period |
| features | array | ["Feature 1", "Feature 2"] | Included features |

---

### Social Media

Social media link icons.

**Icon:** 📱  
**Category:** web  
**Platforms:** Web

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| platforms | array | ["twitter", "facebook", "instagram"] | Social platforms |

---

### Cookie Banner

GDPR cookie consent banner.

**Icon:** 🍪  
**Category:** web  
**Platforms:** Web

**Properties:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| message | string | "We use cookies" | Banner message |
| acceptText | string | "Accept" | Accept button |
| declineText | string | "Decline" | Decline button |
