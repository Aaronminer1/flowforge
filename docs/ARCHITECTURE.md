# FlowForge Architecture Documentation

## Overview

FlowForge follows a modern React architecture with centralized state management using Zustand. The application is structured around three main concepts: UI Design, Flow Building, and Specification Export.

---

## State Management

### Store Structure (`src/store.js`)

The application uses Zustand for state management. The store is the single source of truth for all application data.

```javascript
// Store shape
{
  // Project configuration
  project: {
    name: string,           // App name
    platform: string,       // 'windows' | 'macos' | 'linux' | 'ios' | 'android'
    database: string,       // Database provider
    auth: string,           // Auth provider
    payments: string        // Payment provider
  },

  // Page management
  pages: Page[],            // Array of page objects
  currentPageId: string,    // Currently active page

  // UI Components (keyed by page ID)
  components: {
    [pageId]: Component[]   // Components on each page
  },

  // Component selection
  selectedComponentId: string | null,

  // Flow Builder
  flows: Flow[],            // Array of flow definitions
  currentFlowId: string,    // Currently active flow
  selectedNodeId: string | null,

  // UI State
  activeTab: string,        // 'ui' | 'flow'
  showExportModal: boolean,
  showSettings: boolean
}
```

### Key Data Types

#### Page
```typescript
interface Page {
  id: string;           // Unique identifier (e.g., 'page_1')
  name: string;         // Display name
  isDefault: boolean;   // Is this the landing page?
}
```

#### Component
```typescript
interface Component {
  id: string;           // Unique identifier (e.g., 'btn_abc123')
  type: string;         // Component type key (e.g., 'button')
  position: {
    x: number;          // X position on canvas
    y: number;          // Y position on canvas
  };
  size: {
    width: number;      // Component width
    height: number;     // Component height
  };
  props: {
    [key: string]: any; // Component-specific properties
  };
}
```

#### Flow
```typescript
interface Flow {
  id: string;           // Unique identifier
  name: string;         // Display name
  nodes: FlowNode[];    // ReactFlow nodes
  edges: FlowEdge[];    // ReactFlow edges
}
```

---

## Component Definitions

### COMPONENT_TYPES Object

Each component type is defined in `COMPONENT_TYPES` with the following structure:

```javascript
{
  BUTTON: {
    type: 'button',                    // Internal type identifier
    label: 'Button',                   // Display name
    icon: '🔘',                        // Emoji icon
    category: 'inputs',                // Category grouping
    platforms: 'all',                  // Platform availability
    defaultProps: {                    // Initial property values
      text: 'Button',
      variant: 'primary',
      size: 'medium'
    },
    defaultSize: {                     // Initial dimensions
      width: 120,
      height: 40
    }
  }
}
```

### Platform Filtering

The `platforms` field controls component visibility:

| Value | Description |
|-------|-------------|
| `'all'` | Available on all platforms |
| `'mobile'` | iOS and Android only |
| `'desktop'` | Windows, macOS, Linux only |
| `['ios', 'android']` | Specific platforms |
| `['desktop', 'web']` | Multiple categories |

### Platform Mapping

OS platforms map to component categories:

```javascript
const categoryMap = {
  windows: 'desktop',
  macos: 'desktop',
  linux: 'desktop',
  ios: 'mobile',
  android: 'mobile'
}
```

---

## Component Architecture

### App.jsx - Main Layout

```
┌─────────────────────────────────────────────────────────────────┐
│                         Header                                   │
│  [FlowForge Logo]  [UI/Flow Tabs]  [Settings] [Export]          │
├─────────────────────────────────────────────────────────────────┤
│                        Page Tabs                                 │
│  [Home] [Settings] [Profile] [+]                                │
├────────────┬────────────────────────────────┬───────────────────┤
│            │                                │                   │
│  Component │         UI Canvas              │    Properties     │
│   Palette  │      (or Flow Builder)         │      Panel        │
│            │                                │                   │
│   240px    │         Flexible               │      280px        │
│            │                                │                   │
└────────────┴────────────────────────────────┴───────────────────┘
```

### UICanvas.jsx - Visual Design Surface

**Responsibilities:**
- Render platform-specific device frames
- Handle drag-and-drop component placement
- Component selection and movement
- Scale large frames to fit viewport

**Key Functions:**
- `handleDrop()` - Process dropped components
- `handleDragOver()` - Enable drop zone
- `handleCanvasClick()` - Deselect on canvas click

**Platform Frames:**
```javascript
PLATFORM_FRAMES = {
  windows: { width: 1280, height: 800, windowControlsStyle: 'windows' },
  macos:   { width: 1280, height: 800, windowControlsStyle: 'mac' },
  linux:   { width: 1280, height: 800, windowControlsStyle: 'linux' },
  ios:     { width: 393,  height: 852, hasDynamicIsland: true },
  android: { width: 393,  height: 873, hasPunchHole: true }
}
```

### ComponentPalette.jsx - Component Library

**Features:**
- Categorized component display
- Collapsible category sections
- Search filtering
- Platform-based filtering
- Drag initiation

**Flow:**
1. Filter components by current platform
2. Group by category
3. Filter by search term
4. Render in collapsible sections
5. Enable drag on each component

### PropertiesPanel.jsx - Property Editor

**Dynamic Properties:**
Each component type has specific editable properties. The panel renders appropriate input controls based on property types:

| Property Type | Control |
|--------------|---------|
| `string` | Text input |
| `boolean` | Checkbox |
| `enum` | Dropdown |
| `number` | Number input |
| `array` | List editor |
| `color` | Color picker |

### FlowBuilder.jsx - Flow Diagram Editor

Built on ReactFlow library:

**Features:**
- Node drag and drop
- Edge connections
- Node selection
- Pan and zoom
- Mini-map (optional)

**Custom Node Types:**
Each flow node type has custom rendering based on its purpose (Start, Validate, API Call, etc.)

### FlowPalette.jsx - Flow Node Types

Similar to ComponentPalette but for flow nodes:
- Displays available node types
- Enables drag to add nodes
- Shows node descriptions

---

## Data Flow

### Adding a Component

```
User drags from palette
        ↓
ComponentPalette: onDragStart
        ↓
dataTransfer.setData('componentType', key)
        ↓
User drops on canvas
        ↓
UICanvas: handleDrop
        ↓
Get position from mouse coordinates
        ↓
store.addComponent(typeKey, position)
        ↓
New component added to components[currentPageId]
        ↓
React re-renders canvas
        ↓
CanvasComponent renders new component
```

### Selecting a Component

```
User clicks on component
        ↓
CanvasComponent: onClick
        ↓
store.selectComponent(id)
        ↓
selectedComponentId updated
        ↓
PropertiesPanel re-renders with selected component props
        ↓
CanvasComponent shows selection ring
```

### Modifying Properties

```
User edits property in PropertiesPanel
        ↓
PropertiesPanel: onChange handler
        ↓
store.updateComponent(id, { props: newProps })
        ↓
Component in store updated
        ↓
CanvasComponent re-renders with new props
```

---

## Platform-Specific Rendering

### Desktop Window Chrome

**Windows Style:**
```jsx
<div className="h-8 bg-slate-700 flex items-center">
  <span className="flex-1 px-3">📁 My App</span>
  <button>─</button>  {/* Minimize */}
  <button>□</button>  {/* Maximize */}
  <button>✕</button>  {/* Close */}
</div>
```

**macOS Style:**
```jsx
<div className="h-7 bg-gradient-to-b from-slate-600 to-slate-700 flex items-center px-3">
  <div className="w-3 h-3 rounded-full bg-red-500" />   {/* Close */}
  <div className="w-3 h-3 rounded-full bg-yellow-500" /> {/* Minimize */}
  <div className="w-3 h-3 rounded-full bg-green-500" /> {/* Maximize */}
  <span className="flex-1 text-center">My App</span>
</div>
```

**Linux (GNOME) Style:**
```jsx
<div className="h-9 bg-slate-800 flex items-center border-b border-slate-600">
  <span className="flex-1 px-4">My App</span>
  <button>−</button>  {/* Minimize */}
  <button>□</button>  {/* Maximize */}
  <button>×</button>  {/* Close */}
</div>
```

### Mobile Status Bars

**iOS Dynamic Island:**
```jsx
<div className="h-12 bg-white flex items-start justify-center pt-2">
  <div className="w-28 h-7 bg-black rounded-full" />
</div>
```

**Android Punch Hole:**
```jsx
<div className="h-7 bg-white flex items-center justify-between px-4">
  <span>12:00</span>
  <div className="w-4 h-4 bg-black rounded-full" />
  <span>📶 🔋</span>
</div>
```

---

## Export System

### JSON Structure

The export generates a complete specification:

```javascript
{
  // Metadata
  exportedAt: ISO8601 timestamp,
  version: '1.0',
  
  // Project settings
  project: { ... },
  
  // All pages
  pages: [ ... ],
  
  // Components by page
  components: {
    'page_1': [ ... ],
    'page_2': [ ... ]
  },
  
  // All flows
  flows: [ ... ]
}
```

### AI Prompt Generation

The export includes a templated prompt for AI agents:

```javascript
const generatePrompt = (spec) => `
You are an expert ${getPlatformFramework(spec.project.platform)} developer.

Build a complete application based on this specification:
${JSON.stringify(spec, null, 2)}

Requirements:
1. Use ${spec.project.database} for data storage
2. Implement ${spec.project.auth} authentication
3. Add ${spec.project.payments} payment processing
4. Create all UI components exactly as specified
5. Implement all defined flows

Generate production-ready code with proper error handling.
`
```

---

## Custom Hooks

### useCurrentPageComponents

Returns components for the currently active page:

```javascript
export const useCurrentPageComponents = () => {
  return useStore(state => 
    state.components[state.currentPageId] || []
  )
}
```

### useSelectedComponent

Returns the currently selected component (if implemented):

```javascript
export const useSelectedComponent = () => {
  return useStore(state => {
    const pageComponents = state.components[state.currentPageId] || []
    return pageComponents.find(c => c.id === state.selectedComponentId)
  })
}
```

---

## Event Handling

### Drag and Drop

Using @dnd-kit for drag and drop:

```javascript
// Drag start (in palette)
const handleDragStart = (e, typeKey) => {
  e.dataTransfer.setData('componentType', typeKey)
  e.dataTransfer.effectAllowed = 'copy'
}

// Drop (on canvas)
const handleDrop = (e) => {
  e.preventDefault()
  const typeKey = e.dataTransfer.getData('componentType')
  const rect = dropZoneRef.current.getBoundingClientRect()
  const position = {
    x: e.clientX - rect.left,
    y: e.clientY - rect.top
  }
  addComponent(typeKey, position)
}
```

### Component Movement

```javascript
const handleMouseDown = (e) => {
  const startX = e.clientX
  const startY = e.clientY
  const startPos = component.position

  const handleMouseMove = (moveEvent) => {
    const deltaX = moveEvent.clientX - startX
    const deltaY = moveEvent.clientY - startY
    onUpdate({
      position: {
        x: startPos.x + deltaX,
        y: startPos.y + deltaY
      }
    })
  }

  const handleMouseUp = () => {
    document.removeEventListener('mousemove', handleMouseMove)
    document.removeEventListener('mouseup', handleMouseUp)
  }

  document.addEventListener('mousemove', handleMouseMove)
  document.addEventListener('mouseup', handleMouseUp)
}
```

---

## Styling System

### Tailwind Configuration

```javascript
// tailwind.config.js
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {}
  },
  plugins: []
}
```

### Color Palette

| Purpose | Color | Tailwind Class |
|---------|-------|----------------|
| Background | Dark blue-gray | `bg-slate-900` |
| Surface | Lighter gray | `bg-slate-800` |
| Border | Subtle gray | `border-slate-700` |
| Primary | Blue | `bg-blue-600` |
| Success | Green | `bg-green-600` |
| Text Primary | White | `text-white` |
| Text Secondary | Gray | `text-slate-400` |

---

## Performance Considerations

### Memoization

Heavy computations should be memoized:

```javascript
// In ComponentPalette
const groupedComponents = useMemo(() => {
  return Object.entries(COMPONENT_TYPES)
    .filter(([_, comp]) => isComponentAvailableForPlatform(comp, platform))
    .reduce((acc, [key, comp]) => {
      // grouping logic
    }, {})
}, [platform, searchTerm])
```

### Virtualization

For large component lists, consider virtualization:

```javascript
import { FixedSizeList } from 'react-window'

<FixedSizeList
  height={400}
  itemCount={components.length}
  itemSize={50}
>
  {({ index, style }) => (
    <ComponentItem component={components[index]} style={style} />
  )}
</FixedSizeList>
```

---

## Testing Strategy

### Unit Tests

Test individual functions:

```javascript
// store.test.js
describe('isComponentAvailableForPlatform', () => {
  test('returns true for "all" platforms', () => {
    const comp = { platforms: 'all' }
    expect(isComponentAvailableForPlatform(comp, 'windows')).toBe(true)
  })

  test('filters mobile components for desktop', () => {
    const comp = { platforms: 'mobile' }
    expect(isComponentAvailableForPlatform(comp, 'windows')).toBe(false)
  })
})
```

### Integration Tests

Test component interactions:

```javascript
// UICanvas.test.jsx
describe('UICanvas', () => {
  test('adds component on drop', () => {
    render(<UICanvas />)
    // Simulate drag and drop
    // Assert component appears
  })
})
```

---

## Extensibility

### Adding New Components

1. Add definition to `COMPONENT_TYPES`:
```javascript
NEW_COMPONENT: {
  type: 'newComponent',
  label: 'New Component',
  icon: '🆕',
  category: 'inputs',
  platforms: 'all',
  defaultProps: { /* ... */ },
  defaultSize: { width: 100, height: 50 }
}
```

2. Add preview in `UICanvas.jsx`:
```javascript
case 'newComponent':
  return <div>{props.text}</div>
```

3. Add property editors in `PropertiesPanel.jsx`

### Adding New Platforms

1. Add to `PLATFORM_FRAMES`:
```javascript
newplatform: {
  width: 1920,
  height: 1080,
  label: '🆕 New Platform',
  frameClass: 'rounded-lg',
  category: 'desktop',
  // custom chrome properties
}
```

2. Add platform mapping in `isComponentAvailableForPlatform`

3. Add frame rendering in `UICanvas.jsx`
