# FlowForge Development Guide

Guide for developers extending or modifying FlowForge.

---

## Setup Development Environment

### Prerequisites

- Node.js 18+ 
- npm 9+
- Git
- VS Code (recommended)

### Installation

```bash
# Clone or navigate to project
cd c:\Users\aaron\Projects\flowforge

# Install dependencies
npm install

# Start development server
npm run dev

# Open in browser
# http://localhost:5173
```

### VS Code Extensions (Recommended)

- ESLint
- Prettier
- Tailwind CSS IntelliSense
- ES7+ React Snippets

---

## Project Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

---

## Adding a New Component

### Step 1: Define in store.js

Add to `COMPONENT_TYPES`:

```javascript
// In store.js, add to COMPONENT_TYPES object
MY_COMPONENT: {
  type: 'myComponent',           // Internal identifier
  label: 'My Component',         // Display name
  icon: '🆕',                    // Emoji icon
  category: 'inputs',            // Category: inputs, display, layout, data, navigation, forms, feedback, mobile, desktop, web
  platforms: 'all',              // 'all' | 'mobile' | 'desktop' | ['ios', 'android']
  defaultProps: {                // Initial property values
    text: 'Default Text',
    color: 'blue',
    size: 'medium'
  },
  defaultSize: {                 // Initial dimensions
    width: 150,
    height: 50
  }
}
```

### Step 2: Add Preview in UICanvas.jsx

Add a case to the `ComponentPreview` switch statement:

```javascript
// In UICanvas.jsx, inside ComponentPreview function
case 'myComponent':
  return (
    <div 
      className={`w-full h-full rounded-lg flex items-center justify-center ${
        props.color === 'blue' ? 'bg-blue-500' : 'bg-gray-500'
      }`}
    >
      <span className="text-white">{props.text}</span>
    </div>
  )
```

### Step 3: Add Property Editors in PropertiesPanel.jsx

Add property controls for your component:

```javascript
// In PropertiesPanel.jsx, add to the property rendering section
{component.type === 'myComponent' && (
  <>
    <div className="mb-3">
      <label className="block text-sm text-slate-400 mb-1">Text</label>
      <input
        type="text"
        value={component.props.text || ''}
        onChange={(e) => handlePropChange('text', e.target.value)}
        className="w-full px-3 py-2 bg-slate-700 rounded text-white"
      />
    </div>
    <div className="mb-3">
      <label className="block text-sm text-slate-400 mb-1">Color</label>
      <select
        value={component.props.color || 'blue'}
        onChange={(e) => handlePropChange('color', e.target.value)}
        className="w-full px-3 py-2 bg-slate-700 rounded text-white"
      >
        <option value="blue">Blue</option>
        <option value="green">Green</option>
        <option value="red">Red</option>
      </select>
    </div>
  </>
)}
```

---

## Adding a New Platform

### Step 1: Add to PLATFORM_FRAMES in UICanvas.jsx

```javascript
// In UICanvas.jsx
const PLATFORM_FRAMES = {
  // ... existing platforms
  
  newplatform: {
    width: 1920,
    height: 1080,
    label: '🆕 New Platform',
    frameClass: 'rounded-lg',
    category: 'desktop',         // 'desktop' or 'mobile'
    // Chrome properties (pick one style):
    hasWindowControls: true,
    windowControlsStyle: 'custom',
    // OR for mobile:
    // hasNotch: true,
    // hasHomeIndicator: true,
  }
}
```

### Step 2: Add Platform to Selector

Update the platform selector JSX to include new platform:

```javascript
// If desktop platform, add to desktop group
{['windows', 'macos', 'linux', 'newplatform'].map((key) => (
  // ... button rendering
))}

// If mobile platform, add to mobile group
{['ios', 'android', 'newmobile'].map((key) => (
  // ... button rendering
))}
```

### Step 3: Add Window Chrome Rendering

```javascript
// In UICanvas.jsx, add chrome rendering for new platform
{platformConfig.windowControlsStyle === 'custom' && (
  <div className="h-8 bg-slate-700 flex items-center">
    {/* Custom window chrome */}
  </div>
)}
```

### Step 4: Update Platform Mapping in store.js

```javascript
// In store.js, update categoryMap in isComponentAvailableForPlatform
const categoryMap = {
  windows: 'desktop',
  macos: 'desktop',
  linux: 'desktop',
  newplatform: 'desktop',  // Add mapping
  ios: 'mobile',
  android: 'mobile',
}
```

### Step 5: Update ComponentPalette.jsx

Add to PLATFORM_INFO:

```javascript
const PLATFORM_INFO = {
  // ... existing
  newplatform: { icon: '🆕', label: 'New Platform' }
}
```

---

## Adding a New Flow Node Type

### Step 1: Define in store.js

Add to `FLOW_NODE_TYPES`:

```javascript
// In store.js
MY_NODE: {
  type: 'myNode',
  label: 'My Node',
  color: '#ff6b6b',           // Hex color for the node
  description: 'Does something useful'
}
```

### Step 2: Add to FlowPalette.jsx

The FlowPalette automatically reads from `FLOW_NODE_TYPES`, so it should appear automatically.

### Step 3: Add Custom Node Rendering in FlowBuilder.jsx

If you need custom rendering:

```javascript
// Custom node component
const MyNodeComponent = ({ data }) => {
  return (
    <div className="bg-[#ff6b6b] p-4 rounded-lg text-white">
      <h3>{data.label}</h3>
      {/* Custom content */}
    </div>
  )
}

// Register in nodeTypes
const nodeTypes = {
  // ... existing
  myNode: MyNodeComponent
}
```

### Step 4: Add Property Editor

In the properties panel for flow nodes:

```javascript
{selectedNode.type === 'myNode' && (
  <>
    <div className="mb-3">
      <label className="block text-sm text-slate-400 mb-1">Setting</label>
      <input
        type="text"
        value={selectedNode.data.setting || ''}
        onChange={(e) => updateNodeData('setting', e.target.value)}
        className="w-full px-3 py-2 bg-slate-700 rounded text-white"
      />
    </div>
  </>
)}
```

---

## Adding a New Component Category

### Step 1: Add to COMPONENT_CATEGORIES in store.js

```javascript
export const COMPONENT_CATEGORIES = {
  // ... existing categories
  mycategory: { label: 'My Category', icon: '🆕' }
}
```

### Step 2: Add Components with New Category

```javascript
MY_COMPONENT: {
  type: 'myComponent',
  label: 'My Component',
  icon: '⭐',
  category: 'mycategory',  // Use new category
  // ...
}
```

### Step 3: Update Category Order in ComponentPalette.jsx

```javascript
const categoryOrder = [
  'inputs', 'display', 'layout', 'data', 'navigation', 
  'forms', 'feedback', 'mobile', 'desktop', 'web',
  'mycategory'  // Add new category
]
```

---

## State Management Patterns

### Reading State

```javascript
// Single value
const name = useStore(s => s.project.name)

// Multiple values (creates single subscription)
const { pages, currentPageId } = useStore(s => ({
  pages: s.pages,
  currentPageId: s.currentPageId
}))

// With selector for derived data
const componentCount = useStore(s => 
  Object.values(s.components).flat().length
)
```

### Writing State

```javascript
// Get action
const updateProject = useStore(s => s.updateProject)

// Call action
updateProject({ name: 'New Name' })
```

### Adding New Actions

```javascript
// In store.js, inside create()
export const useStore = create((set, get) => ({
  // ... existing state and actions

  // New action
  myNewAction: (param) => {
    set((state) => ({
      // Return new state
      someValue: param
    }))
  },

  // Action that reads current state
  myActionWithGet: () => {
    const currentValue = get().someValue
    set({ someValue: currentValue + 1 })
  }
}))
```

---

## Styling Guidelines

### Tailwind Classes

Use Tailwind for all styling:

```jsx
// Good
<div className="bg-slate-800 rounded-lg p-4 text-white">

// Avoid inline styles unless necessary
<div style={{ backgroundColor: '#1e293b' }}>
```

### Color Palette

| Purpose | Class |
|---------|-------|
| Background (dark) | `bg-slate-900` |
| Background (surface) | `bg-slate-800` |
| Background (elevated) | `bg-slate-700` |
| Border | `border-slate-600`, `border-slate-700` |
| Text primary | `text-white` |
| Text secondary | `text-slate-300`, `text-slate-400` |
| Text muted | `text-slate-500` |
| Primary action | `bg-blue-600`, `hover:bg-blue-700` |
| Success | `bg-green-600` |
| Warning | `bg-yellow-600` |
| Error | `bg-red-600` |

### Component Patterns

```jsx
// Button
<button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors">
  Click Me
</button>

// Input
<input className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-400 focus:outline-none focus:border-blue-500" />

// Card
<div className="bg-slate-800 rounded-xl p-4 border border-slate-700 shadow-lg">
  Content
</div>
```

---

## Testing

### Manual Testing Checklist

- [ ] Component drag and drop works
- [ ] Component selection highlights correctly
- [ ] Properties panel updates component
- [ ] Platform switching changes frame and filters components
- [ ] Flow nodes can be added and connected
- [ ] Export generates valid JSON
- [ ] No console errors

### Adding Unit Tests

```javascript
// store.test.js
import { isComponentAvailableForPlatform, COMPONENT_TYPES } from './store'

describe('isComponentAvailableForPlatform', () => {
  test('all platforms returns true', () => {
    const comp = { platforms: 'all' }
    expect(isComponentAvailableForPlatform(comp, 'windows')).toBe(true)
    expect(isComponentAvailableForPlatform(comp, 'ios')).toBe(true)
  })

  test('mobile only returns false for desktop', () => {
    const comp = { platforms: 'mobile' }
    expect(isComponentAvailableForPlatform(comp, 'windows')).toBe(false)
    expect(isComponentAvailableForPlatform(comp, 'ios')).toBe(true)
  })
})
```

---

## Common Issues & Solutions

### Component not appearing in palette

1. Check `platforms` field matches current platform
2. Verify category is in `categoryOrder` array
3. Check for JavaScript errors in console

### Drag and drop not working

1. Verify `draggable` attribute is set
2. Check `onDragStart` sets `dataTransfer` data
3. Verify `onDrop` reads the correct data key
4. Ensure `onDragOver` calls `e.preventDefault()`

### State not updating

1. Check action is being called
2. Verify `set()` is returning new state object
3. Use React DevTools to inspect state

### Flow connections not saving

1. Check edge creation in ReactFlow callbacks
2. Verify `updateFlow` action is called
3. Inspect flow data in store

---

## Deployment

### Build for Production

```bash
npm run build
```

Creates optimized build in `dist/` folder.

### Preview Build

```bash
npm run preview
```

### Deploy Options

**Vercel:**
```bash
npm i -g vercel
vercel
```

**Netlify:**
```bash
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

**Static Hosting:**
Upload contents of `dist/` to any static host (S3, GitHub Pages, etc.)

---

## Performance Optimization

### Memoization

```javascript
// Memoize expensive calculations
const groupedComponents = useMemo(() => {
  return Object.entries(COMPONENT_TYPES)
    .filter(...)
    .reduce(...)
}, [platform, searchTerm])
```

### Component Optimization

```javascript
// Prevent unnecessary re-renders
const CanvasComponent = React.memo(({ component, isSelected, onSelect, onUpdate }) => {
  // ...
})
```

### Virtualization for Long Lists

```javascript
import { FixedSizeList } from 'react-window'

<FixedSizeList
  height={400}
  itemCount={items.length}
  itemSize={50}
>
  {({ index, style }) => (
    <Item key={items[index].id} style={style} />
  )}
</FixedSizeList>
```

---

## Contributing

### Code Style

- Use functional components with hooks
- Prefer `const` over `let`
- Use destructuring
- Keep components focused and small
- Add comments for complex logic

### Pull Request Checklist

- [ ] Code follows existing patterns
- [ ] No console errors or warnings
- [ ] Manual testing completed
- [ ] Documentation updated if needed
