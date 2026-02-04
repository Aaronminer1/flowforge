# FlowForge

**A Visual App Specification Builder for AI Coding Agents**

FlowForge is a no-code visual tool that enables non-technical users to design application interfaces and system flows. It generates structured JSON specifications that AI coding agents can use to build fully functional applications.

---

## 🎯 Purpose

FlowForge bridges the gap between human intent and AI code generation by providing:

1. **Visual UI Construction** - Drag-and-drop interface builder with platform-specific components
2. **System Flow Builder** - Visual flowchart editor for defining application logic
3. **JSON Spec Export** - Structured output that AI agents can interpret and build from

---

## 🚀 Quick Start

```bash
# Navigate to project directory
cd c:\Users\aaron\Projects\flowforge

# Install dependencies
npm install

# Start development server
npm run dev

# Open in browser
# http://localhost:5173
```

---

## 📁 Project Structure

```
flowforge/
├── src/
│   ├── components/
│   │   ├── UICanvas.jsx         # Main visual canvas with platform frames
│   │   ├── ComponentPalette.jsx # Draggable component library
│   │   ├── PropertiesPanel.jsx  # Component property editor
│   │   ├── FlowBuilder.jsx      # ReactFlow-based flow editor
│   │   ├── FlowPalette.jsx      # Flow node types palette
│   │   ├── PageTabs.jsx         # Multi-page management
│   │   ├── ProjectSettings.jsx  # Project configuration modal
│   │   └── ExportModal.jsx      # JSON export with AI prompts
│   ├── store.js                 # Zustand state management
│   ├── App.jsx                  # Main application layout
│   ├── main.jsx                 # React entry point
│   └── index.css                # Tailwind CSS styles
├── index.html                   # HTML entry point
├── package.json                 # Dependencies and scripts
├── vite.config.js               # Vite configuration
├── tailwind.config.js           # Tailwind configuration
└── postcss.config.js            # PostCSS configuration
```

---

## 🖥️ Platform Support

FlowForge supports designing apps for 5 target platforms:

### Desktop Platforms

| Platform | Icon | Frame Size | Window Style |
|----------|------|------------|--------------|
| **Windows** | 🪟 | 1280 × 800 | Title bar with minimize/maximize/close on right |
| **macOS** | 🍎 | 1280 × 800 | Traffic light buttons on left |
| **Linux** | 🐧 | 1280 × 800 | GNOME-style header bar |

### Mobile Platforms

| Platform | Icon | Frame Size | Style |
|----------|------|------------|-------|
| **iOS** | 📱 | 393 × 852 | Dynamic Island + Home Indicator |
| **Android** | 🤖 | 393 × 873 | Punch-hole camera + Navigation bar |

---

## 🧩 Component Library

FlowForge includes **70+ components** organized into categories:

### Inputs (12 components)
| Component | Icon | Description | Platforms |
|-----------|------|-------------|-----------|
| Button | 🔘 | Clickable button with variants | All |
| Text Input | 📝 | Single-line text field | All |
| Text Area | 📄 | Multi-line text field | All |
| Dropdown | 📋 | Select from options | All |
| Checkbox | ☑️ | Boolean toggle with label | All |
| Radio Group | 🔘 | Single selection from options | All |
| Toggle Switch | 🔀 | On/off toggle | All |
| Slider | 🎚️ | Range value selector | All |
| Date Picker | 📅 | Date selection | All |
| Time Picker | 🕐 | Time selection | All |
| File Upload | 📁 | File input with drag-drop | All |
| Search Box | 🔍 | Search input with icon | All |

### Display (12 components)
| Component | Icon | Description | Platforms |
|-----------|------|-------------|-----------|
| Text | 📝 | Static text display | All |
| Heading | 🔤 | H1-H4 headings | All |
| Label | 🏷️ | Form labels | All |
| Badge | 🔴 | Status indicators | All |
| Icon | ⭐ | Icon display | All |
| Avatar | 👤 | User profile images | All |
| Image | 🖼️ | Image display | All |
| Video | 🎬 | Video player | All |
| Divider | ➖ | Horizontal/vertical line | All |
| Spacer | ⬜ | Empty space | All |
| Progress Bar | 📊 | Progress indicator | All |
| Spinner | ⏳ | Loading indicator | All |

### Layout (8 components)
| Component | Icon | Description | Platforms |
|-----------|------|-------------|-----------|
| Card | 🃏 | Content container with shadow | All |
| Container | 📦 | Generic wrapper | All |
| Row | ↔️ | Horizontal flex container | All |
| Column | ↕️ | Vertical flex container | All |
| Grid | 🔲 | CSS Grid layout | All |
| Accordion | 📂 | Collapsible sections | All |
| Tabs | 📑 | Tabbed content | All |
| Modal | 💬 | Dialog overlay | All |

### Data (5 components)
| Component | Icon | Description | Platforms |
|-----------|------|-------------|-----------|
| Table | 📊 | Data table with columns | All |
| List | 📃 | Scrollable list | All |
| Data Grid | 📈 | Sortable/filterable table | All |
| Chart | 📉 | Data visualization | All |
| Calendar | 📆 | Calendar display | All |

### Navigation (6 components)
| Component | Icon | Description | Platforms |
|-----------|------|-------------|-----------|
| Nav | 🧭 | Navigation menu | All |
| Sidebar | 📚 | Side navigation | All |
| Breadcrumb | 🍞 | Path navigation | All |
| Link | 🔗 | Hyperlink | All |
| Pagination | 📄 | Page navigation | All |
| Stepper | 👣 | Multi-step progress | All |

### Forms (4 components)
| Component | Icon | Description | Platforms |
|-----------|------|-------------|-----------|
| Form | 📋 | Form container | All |
| Login Form | 🔐 | Pre-built login | All |
| Signup Form | 📝 | Pre-built registration | All |
| Contact Form | ✉️ | Pre-built contact | All |

### Feedback (4 components)
| Component | Icon | Description | Platforms |
|-----------|------|-------------|-----------|
| Alert | ⚠️ | Status messages | All |
| Toast | 🍞 | Notification popup | All |
| Tooltip | 💭 | Hover hints | All |
| Skeleton | 💀 | Loading placeholder | All |

### Mobile-Only (5 components)
| Component | Icon | Description | Platforms |
|-----------|------|-------------|-----------|
| Bottom Nav | 📱 | Bottom navigation bar | iOS, Android |
| Floating Button | ⭕ | FAB button | iOS, Android |
| Pull to Refresh | 🔄 | Refresh gesture | iOS, Android |
| Swipe Actions | ↔️ | Swipe to reveal | iOS, Android |
| Action Sheet | 📜 | Bottom sheet menu | iOS, Android |

### Desktop-Only (6 components)
| Component | Icon | Description | Platforms |
|-----------|------|-------------|-----------|
| Menu Bar | 📋 | Application menu | Windows, macOS, Linux |
| Toolbar | 🔧 | Action toolbar | Windows, macOS, Linux |
| Status Bar | 📊 | Bottom status | Windows, macOS, Linux |
| Tree View | 🌲 | Hierarchical list | Windows, macOS, Linux |
| Split View | ⬛ | Resizable panels | Windows, macOS, Linux |
| Context Menu | 📜 | Right-click menu | Windows, macOS, Linux |

### Web-Only (7 components)
| Component | Icon | Description | Platforms |
|-----------|------|-------------|-----------|
| Header | 🔝 | Site header | Web |
| Footer | 🔚 | Site footer | Web |
| Hero | 🦸 | Hero section | Web |
| Testimonial | 💬 | Customer quote | Web |
| Pricing | 💰 | Pricing table | Web |
| Social Media | 📱 | Social links | Web |
| Cookie Banner | 🍪 | GDPR consent | Web |

---

## 🔀 Flow Builder

The Flow Builder allows visual creation of application logic using connected nodes:

### Flow Node Types

| Node | Color | Description |
|------|-------|-------------|
| **Start** | 🟢 Green | Entry point triggered by UI events |
| **Validate** | 🟡 Yellow | Input validation with branching |
| **API Call** | 🔵 Blue | HTTP requests to external services |
| **Database** | 🟣 Purple | Data read/write operations |
| **Store** | 🔷 Cyan | Local state management |
| **Condition** | 🟠 Orange | If/else branching logic |
| **Loop** | 🩵 Teal | Iteration over collections |
| **Transform** | 💜 Violet | Data transformation |
| **End** | 🔴 Red | Flow completion |

### Creating Flows

1. Drag nodes from the Flow Palette onto the canvas
2. Connect nodes by dragging from output handles to input handles
3. Click nodes to configure their properties
4. Use the Start node to define trigger events
5. Use End node to mark flow completion

---

## ⚙️ Project Settings

Access via the ⚙️ button in the header:

| Setting | Options | Description |
|---------|---------|-------------|
| **App Name** | Text | Your application name |
| **Database** | None, Supabase, Firebase, MongoDB, PostgreSQL | Backend data storage |
| **Authentication** | None, Supabase Auth, Firebase Auth, Auth0, Clerk | User auth provider |
| **Payments** | None, Stripe, Paddle, LemonSqueezy | Payment processing |

---

## 📤 Export Format

FlowForge exports a comprehensive JSON specification:

```json
{
  "project": {
    "name": "My App",
    "platform": "ios",
    "database": "supabase",
    "auth": "supabase",
    "payments": "stripe"
  },
  "pages": [
    {
      "id": "page_1",
      "name": "Home",
      "isDefault": true
    }
  ],
  "components": {
    "page_1": [
      {
        "id": "btn_abc123",
        "type": "button",
        "position": { "x": 100, "y": 200 },
        "size": { "width": 120, "height": 40 },
        "props": {
          "text": "Submit",
          "variant": "primary"
        }
      }
    ]
  },
  "flows": [
    {
      "id": "flow_1",
      "name": "Submit Form",
      "nodes": [...],
      "edges": [...]
    }
  ]
}
```

### AI Agent Prompt Template

The export includes a prompt template for AI agents:

```
You are an expert developer. Build a complete application based on this specification.

Platform: [iOS/Android/Windows/macOS/Linux]
Database: [Provider]
Authentication: [Provider]

Create production-ready code following best practices for the target platform.
Implement all UI components exactly as specified.
Wire up all flows to handle user interactions.
```

---

## 🎨 UI/UX Features

### Canvas Features
- **Platform Preview** - See exactly how your app will look on the target device
- **Drag & Drop** - Intuitive component placement
- **Component Selection** - Click to select, see properties
- **Position Adjustment** - Drag components to reposition
- **Zoom/Scale** - Large frames scale to fit viewport

### Palette Features
- **Category Organization** - Components grouped logically
- **Collapsible Sections** - Expand/collapse categories
- **Search** - Filter components by name
- **Platform Filtering** - Only show relevant components

### Properties Panel
- **Dynamic Properties** - Context-sensitive based on component type
- **Live Preview** - Changes update canvas immediately
- **Type-specific Editors** - Color pickers, dropdowns, etc.

---

## 🛠️ Technology Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 18.2.0 | UI framework |
| **Vite** | 5.0.10 | Build tool & dev server |
| **Tailwind CSS** | 3.4.0 | Styling |
| **Zustand** | 4.4.7 | State management |
| **ReactFlow** | 11.10.1 | Flow diagram builder |
| **@dnd-kit** | 6.1.0 | Drag and drop |
| **uuid** | 9.0.0 | Unique ID generation |

---

## 📖 Usage Guide

### Creating a New App

1. **Select Platform** - Choose your target platform (Windows, macOS, Linux, iOS, or Android)
2. **Configure Project** - Click ⚙️ to set database, auth, and payment options
3. **Design UI** - Drag components from the left palette onto the canvas
4. **Configure Components** - Select components and edit properties in the right panel
5. **Add Pages** - Use the page tabs to create multi-page apps
6. **Create Flows** - Switch to Flow Builder to define application logic
7. **Export** - Click Export to generate the JSON specification

### Working with Components

1. **Adding** - Drag from palette to canvas
2. **Selecting** - Click on a component
3. **Moving** - Drag selected component
4. **Editing** - Use Properties Panel on the right
5. **Deleting** - Select and press Delete (if implemented)

### Building Flows

1. **Add Start Node** - Define the trigger event
2. **Add Logic Nodes** - Validation, conditions, loops
3. **Add Action Nodes** - API calls, database operations
4. **Connect Nodes** - Drag between node handles
5. **Configure Each Node** - Set specific parameters

---

## 🔮 Future Enhancements

- [ ] Component deletion and copy/paste
- [ ] Undo/redo functionality
- [ ] Component alignment guides
- [ ] Multi-select components
- [ ] Component grouping
- [ ] Custom component creation
- [ ] Template library
- [ ] Real-time collaboration
- [ ] Direct AI agent integration
- [ ] Code preview before export

---

## 📄 License

MIT License - Feel free to use and modify for your projects.

---

## 👨‍💻 Author

Built with FlowForge - Making app development accessible to everyone.
