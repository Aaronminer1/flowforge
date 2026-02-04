# FlowForge API Reference

## Store API

The Zustand store provides all state management for the application.

### Import

```javascript
import { useStore, useCurrentPageComponents, COMPONENT_TYPES, COMPONENT_CATEGORIES, FLOW_NODE_TYPES, isComponentAvailableForPlatform } from './store'
```

---

## State Selectors

### useStore

Access any part of the store state.

```javascript
// Get single value
const appName = useStore(state => state.project.name)

// Get multiple values
const { pages, currentPageId } = useStore(state => ({
  pages: state.pages,
  currentPageId: state.currentPageId
}))

// Get entire project
const project = useStore(state => state.project)
```

### useCurrentPageComponents

Custom hook that returns components for the active page.

```javascript
const components = useCurrentPageComponents()
// Returns: Component[]
```

---

## Actions

### Project Actions

#### updateProject(updates)

Update project settings.

```javascript
const updateProject = useStore(state => state.updateProject)

// Usage
updateProject({ name: 'My New App' })
updateProject({ platform: 'ios' })
updateProject({ database: 'supabase', auth: 'supabase' })
```

**Parameters:**
| Name | Type | Description |
|------|------|-------------|
| updates | `Partial<Project>` | Object with properties to update |

---

### Page Actions

#### addPage(name)

Create a new page.

```javascript
const addPage = useStore(state => state.addPage)

// Usage
addPage('Settings')
addPage('User Profile')
```

**Parameters:**
| Name | Type | Description |
|------|------|-------------|
| name | `string` | Display name for the new page |

**Returns:** `void`

**Side Effects:**
- Creates new page with unique ID
- Initializes empty component array for page
- Switches to the new page

---

#### setCurrentPage(pageId)

Switch to a different page.

```javascript
const setCurrentPage = useStore(state => state.setCurrentPage)

// Usage
setCurrentPage('page_2')
```

**Parameters:**
| Name | Type | Description |
|------|------|-------------|
| pageId | `string` | ID of the page to switch to |

---

#### renamePage(pageId, newName)

Change a page's display name.

```javascript
const renamePage = useStore(state => state.renamePage)

// Usage
renamePage('page_1', 'Dashboard')
```

**Parameters:**
| Name | Type | Description |
|------|------|-------------|
| pageId | `string` | ID of the page to rename |
| newName | `string` | New display name |

---

#### deletePage(pageId)

Remove a page and its components.

```javascript
const deletePage = useStore(state => state.deletePage)

// Usage
deletePage('page_2')
```

**Parameters:**
| Name | Type | Description |
|------|------|-------------|
| pageId | `string` | ID of the page to delete |

**Note:** Cannot delete the last remaining page.

---

### Component Actions

#### addComponent(typeKey, position)

Add a new component to the current page.

```javascript
const addComponent = useStore(state => state.addComponent)

// Usage
addComponent('BUTTON', { x: 100, y: 200 })
addComponent('TEXTBOX', { x: 50, y: 300 })
```

**Parameters:**
| Name | Type | Description |
|------|------|-------------|
| typeKey | `string` | Key from COMPONENT_TYPES (e.g., 'BUTTON') |
| position | `{ x: number, y: number }` | Position on canvas |

**Returns:** `void`

**Side Effects:**
- Creates component with unique ID
- Uses defaultProps and defaultSize from COMPONENT_TYPES
- Adds to current page's component array

---

#### updateComponent(id, updates)

Modify an existing component.

```javascript
const updateComponent = useStore(state => state.updateComponent)

// Update position
updateComponent('btn_123', { 
  position: { x: 150, y: 250 } 
})

// Update size
updateComponent('btn_123', { 
  size: { width: 200, height: 50 } 
})

// Update props
updateComponent('btn_123', { 
  props: { text: 'Submit Form', variant: 'primary' } 
})
```

**Parameters:**
| Name | Type | Description |
|------|------|-------------|
| id | `string` | Component ID |
| updates | `Partial<Component>` | Properties to update |

**Note:** Props are merged, not replaced.

---

#### selectComponent(id)

Select a component for editing.

```javascript
const selectComponent = useStore(state => state.selectComponent)

// Select a component
selectComponent('btn_123')

// Deselect (click on canvas)
selectComponent(null)
```

**Parameters:**
| Name | Type | Description |
|------|------|-------------|
| id | `string \| null` | Component ID or null to deselect |

---

#### deleteComponent(id)

Remove a component from the current page.

```javascript
const deleteComponent = useStore(state => state.deleteComponent)

// Usage
deleteComponent('btn_123')
```

**Parameters:**
| Name | Type | Description |
|------|------|-------------|
| id | `string` | ID of component to delete |

---

### Flow Actions

#### addFlow(name)

Create a new flow.

```javascript
const addFlow = useStore(state => state.addFlow)

// Usage
addFlow('User Login')
addFlow('Submit Order')
```

**Parameters:**
| Name | Type | Description |
|------|------|-------------|
| name | `string` | Display name for the flow |

---

#### setCurrentFlow(flowId)

Switch to a different flow.

```javascript
const setCurrentFlow = useStore(state => state.setCurrentFlow)

// Usage
setCurrentFlow('flow_2')
```

---

#### updateFlow(flowId, updates)

Modify a flow's nodes or edges.

```javascript
const updateFlow = useStore(state => state.updateFlow)

// Update nodes
updateFlow('flow_1', {
  nodes: [
    { id: 'node_1', type: 'start', position: { x: 100, y: 100 } }
  ]
})

// Update edges
updateFlow('flow_1', {
  edges: [
    { id: 'edge_1', source: 'node_1', target: 'node_2' }
  ]
})
```

---

#### selectNode(nodeId)

Select a flow node for editing.

```javascript
const selectNode = useStore(state => state.selectNode)

// Select
selectNode('node_123')

// Deselect
selectNode(null)
```

---

### UI Actions

#### setActiveTab(tab)

Switch between UI and Flow views.

```javascript
const setActiveTab = useStore(state => state.setActiveTab)

// Usage
setActiveTab('ui')    // Show UI Canvas
setActiveTab('flow')  // Show Flow Builder
```

---

#### setShowExportModal(show)

Toggle export modal visibility.

```javascript
const setShowExportModal = useStore(state => state.setShowExportModal)

// Open modal
setShowExportModal(true)

// Close modal
setShowExportModal(false)
```

---

#### setShowSettings(show)

Toggle settings modal visibility.

```javascript
const setShowSettings = useStore(state => state.setShowSettings)

// Open settings
setShowSettings(true)

// Close settings
setShowSettings(false)
```

---

## Constants

### COMPONENT_TYPES

Object containing all component definitions.

```javascript
import { COMPONENT_TYPES } from './store'

// Access a component definition
const buttonDef = COMPONENT_TYPES.BUTTON
// {
//   type: 'button',
//   label: 'Button',
//   icon: '🔘',
//   category: 'inputs',
//   platforms: 'all',
//   defaultProps: { text: 'Button', variant: 'primary', size: 'medium' },
//   defaultSize: { width: 120, height: 40 }
// }

// Get all component keys
const componentKeys = Object.keys(COMPONENT_TYPES)
// ['BUTTON', 'TEXTBOX', 'TEXTAREA', ...]
```

### COMPONENT_CATEGORIES

Category metadata for organizing components.

```javascript
import { COMPONENT_CATEGORIES } from './store'

// Access category info
const inputsCategory = COMPONENT_CATEGORIES.inputs
// { label: 'Inputs', icon: '📝' }

// All categories
// inputs, display, layout, data, navigation, forms, feedback, mobile, desktop, web
```

### FLOW_NODE_TYPES

Definitions for flow builder nodes.

```javascript
import { FLOW_NODE_TYPES } from './store'

const startNode = FLOW_NODE_TYPES.START
// {
//   type: 'start',
//   label: 'Start',
//   color: '#22c55e',
//   description: 'Triggered by UI event (click, change, load)'
// }

// All node types
// START, VALIDATE, API_CALL, DATABASE, STORE, CONDITION, LOOP, TRANSFORM, END
```

---

## Helper Functions

### isComponentAvailableForPlatform(component, platform)

Check if a component should be shown for a given platform.

```javascript
import { isComponentAvailableForPlatform, COMPONENT_TYPES } from './store'

// Check availability
const available = isComponentAvailableForPlatform(
  COMPONENT_TYPES.BOTTOM_NAV, 
  'ios'
)
// true (BOTTOM_NAV is mobile-only)

const available2 = isComponentAvailableForPlatform(
  COMPONENT_TYPES.BOTTOM_NAV, 
  'windows'
)
// false (BOTTOM_NAV is not for desktop)

const available3 = isComponentAvailableForPlatform(
  COMPONENT_TYPES.BUTTON, 
  'android'
)
// true (BUTTON is available on all platforms)
```

**Parameters:**
| Name | Type | Description |
|------|------|-------------|
| component | `ComponentType` | Component definition from COMPONENT_TYPES |
| platform | `string` | Current platform ('windows', 'macos', 'linux', 'ios', 'android') |

**Returns:** `boolean`

**Platform Mapping:**
| OS Platform | Component Category |
|-------------|-------------------|
| windows | desktop |
| macos | desktop |
| linux | desktop |
| ios | mobile |
| android | mobile |

---

## Type Definitions

### Project

```typescript
interface Project {
  name: string;
  platform: 'windows' | 'macos' | 'linux' | 'ios' | 'android';
  database: 'none' | 'supabase' | 'firebase' | 'mongodb' | 'postgresql';
  auth: 'none' | 'supabase' | 'firebase' | 'auth0' | 'clerk';
  payments: 'none' | 'stripe' | 'paddle' | 'lemonsqueezy';
}
```

### Page

```typescript
interface Page {
  id: string;
  name: string;
  isDefault: boolean;
}
```

### Component

```typescript
interface Component {
  id: string;
  type: string;
  position: {
    x: number;
    y: number;
  };
  size: {
    width: number;
    height: number;
  };
  props: Record<string, any>;
}
```

### ComponentType

```typescript
interface ComponentType {
  type: string;
  label: string;
  icon: string;
  category: string;
  platforms: 'all' | 'mobile' | 'desktop' | 'web' | string[];
  defaultProps: Record<string, any>;
  defaultSize: {
    width: number;
    height: number;
  };
}
```

### Flow

```typescript
interface Flow {
  id: string;
  name: string;
  nodes: FlowNode[];
  edges: FlowEdge[];
}
```

### FlowNode

```typescript
interface FlowNode {
  id: string;
  type: string;
  position: { x: number; y: number };
  data: Record<string, any>;
}
```

### FlowEdge

```typescript
interface FlowEdge {
  id: string;
  source: string;
  target: string;
  sourceHandle?: string;
  targetHandle?: string;
}
```

---

## Usage Examples

### Complete Component Workflow

```javascript
import { useStore, useCurrentPageComponents, COMPONENT_TYPES } from './store'

function MyComponent() {
  // Get state
  const components = useCurrentPageComponents()
  const selectedId = useStore(s => s.selectedComponentId)
  const platform = useStore(s => s.project.platform)

  // Get actions
  const addComponent = useStore(s => s.addComponent)
  const updateComponent = useStore(s => s.updateComponent)
  const selectComponent = useStore(s => s.selectComponent)
  const deleteComponent = useStore(s => s.deleteComponent)

  // Add a button
  const handleAddButton = () => {
    addComponent('BUTTON', { x: 100, y: 100 })
  }

  // Update selected component
  const handleUpdateText = (text) => {
    if (selectedId) {
      updateComponent(selectedId, { props: { text } })
    }
  }

  // Delete selected component
  const handleDelete = () => {
    if (selectedId) {
      deleteComponent(selectedId)
      selectComponent(null)
    }
  }

  return (
    <div>
      <button onClick={handleAddButton}>Add Button</button>
      {components.map(comp => (
        <div key={comp.id} onClick={() => selectComponent(comp.id)}>
          {comp.type}: {comp.props.text}
        </div>
      ))}
    </div>
  )
}
```

### Export Specification

```javascript
function ExportButton() {
  const project = useStore(s => s.project)
  const pages = useStore(s => s.pages)
  const components = useStore(s => s.components)
  const flows = useStore(s => s.flows)

  const handleExport = () => {
    const spec = {
      exportedAt: new Date().toISOString(),
      version: '1.0',
      project,
      pages,
      components,
      flows
    }

    const json = JSON.stringify(spec, null, 2)
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    
    const a = document.createElement('a')
    a.href = url
    a.download = `${project.name.toLowerCase().replace(/\s+/g, '-')}-spec.json`
    a.click()
  }

  return <button onClick={handleExport}>Export JSON</button>
}
```
