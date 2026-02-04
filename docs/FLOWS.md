# FlowForge Flow Builder Reference

Complete guide to building application logic flows in FlowForge.

---

## Overview

The Flow Builder allows you to visually define the logic and behavior of your application. Flows connect UI events to backend actions, creating the "how it works" layer of your app.

---

## Flow Concepts

### What is a Flow?

A Flow is a visual representation of a process or workflow in your application. It consists of:

- **Nodes** - Individual steps or actions
- **Edges** - Connections between nodes defining the sequence
- **Data** - Information passed between nodes

### When to Create Flows

Create flows for:

- Form submissions
- User authentication
- Data fetching and display
- CRUD operations
- Payment processing
- Navigation logic
- Validation workflows

---

## Node Types

### Start Node

**Color:** 🟢 Green (`#22c55e`)  
**Purpose:** Entry point for the flow, triggered by a UI event.

**Properties:**

| Property | Type | Description |
|----------|------|-------------|
| trigger | enum | Event type that starts the flow |
| component | string | Component ID that triggers the event |

**Trigger Types:**

| Trigger | Description |
|---------|-------------|
| onClick | User clicks a button/element |
| onSubmit | Form is submitted |
| onChange | Input value changes |
| onLoad | Page/component loads |
| onFocus | Element receives focus |
| onBlur | Element loses focus |

**Example Configuration:**
```json
{
  "trigger": "onClick",
  "component": "btn_submit_123"
}
```

---

### Validate Node

**Color:** 🟡 Yellow (`#eab308`)  
**Purpose:** Check inputs and branch based on validation results.

**Properties:**

| Property | Type | Description |
|----------|------|-------------|
| validations | array | List of validation rules |
| errorMessage | string | Message to show on failure |

**Validation Rules:**

| Rule | Description |
|------|-------------|
| required | Field must not be empty |
| email | Must be valid email format |
| minLength | Minimum character count |
| maxLength | Maximum character count |
| pattern | Regex pattern match |
| min | Minimum numeric value |
| max | Maximum numeric value |

**Example Configuration:**
```json
{
  "validations": [
    { "field": "email", "rules": ["required", "email"] },
    { "field": "password", "rules": ["required", { "minLength": 8 }] }
  ],
  "errorMessage": "Please fix the errors above"
}
```

**Outputs:**
- ✅ **Yes** (validation passes) → Continue flow
- ❌ **No** (validation fails) → Show error / alternative path

---

### API Call Node

**Color:** 🔵 Blue (`#3b82f6`)  
**Purpose:** Make HTTP requests to external services or your backend.

**Properties:**

| Property | Type | Description |
|----------|------|-------------|
| method | enum | HTTP method (GET, POST, PUT, DELETE) |
| url | string | Endpoint URL |
| headers | object | Request headers |
| body | object | Request body (for POST/PUT) |
| auth | enum | Authentication type |

**Example Configuration:**
```json
{
  "method": "POST",
  "url": "/api/users",
  "headers": {
    "Content-Type": "application/json"
  },
  "body": {
    "email": "{{input_email.value}}",
    "password": "{{input_password.value}}"
  },
  "auth": "bearer"
}
```

**Outputs:**
- ✅ **Success** → Response data available
- ❌ **Error** → Error handling path

---

### Database Node

**Color:** 🟣 Purple (`#8b5cf6`)  
**Purpose:** Read from or write to the database.

**Properties:**

| Property | Type | Description |
|----------|------|-------------|
| operation | enum | CRUD operation |
| table | string | Table/collection name |
| query | object | Query filters |
| data | object | Data to write |

**Operations:**

| Operation | Description |
|-----------|-------------|
| select | Read records |
| insert | Create new record |
| update | Modify existing records |
| delete | Remove records |

**Example Configuration:**
```json
{
  "operation": "select",
  "table": "users",
  "query": {
    "email": "{{input_email.value}}"
  }
}
```

---

### Store Node

**Color:** 🔷 Cyan (`#06b6d4`)  
**Purpose:** Save data to local state or session storage.

**Properties:**

| Property | Type | Description |
|----------|------|-------------|
| storage | enum | Where to store data |
| key | string | Storage key |
| value | any | Data to store |

**Storage Types:**

| Type | Description |
|------|-------------|
| state | Application state (Zustand) |
| session | Session storage |
| local | Local storage |

**Example Configuration:**
```json
{
  "storage": "state",
  "key": "currentUser",
  "value": "{{api_response.user}}"
}
```

---

### Condition Node

**Color:** 🟠 Orange (`#f97316`)  
**Purpose:** Branch flow based on conditions.

**Properties:**

| Property | Type | Description |
|----------|------|-------------|
| condition | string | Condition expression |
| operator | enum | Comparison operator |
| value | any | Value to compare against |

**Operators:**

| Operator | Description |
|----------|-------------|
| equals | Exact match |
| notEquals | Not equal |
| contains | String contains |
| greaterThan | Numeric comparison |
| lessThan | Numeric comparison |
| isEmpty | Check if empty |
| isNotEmpty | Check if not empty |

**Example Configuration:**
```json
{
  "condition": "{{user.role}}",
  "operator": "equals",
  "value": "admin"
}
```

**Outputs:**
- ✅ **True** → Condition matches
- ❌ **False** → Condition doesn't match

---

### Loop Node

**Color:** 🩵 Teal (`#14b8a6`)  
**Purpose:** Iterate over a collection/array.

**Properties:**

| Property | Type | Description |
|----------|------|-------------|
| collection | string | Array to iterate over |
| itemName | string | Variable name for current item |
| indexName | string | Variable name for index |

**Example Configuration:**
```json
{
  "collection": "{{api_response.items}}",
  "itemName": "item",
  "indexName": "index"
}
```

**Outputs:**
- 🔄 **Each Item** → Process each item
- ✅ **Complete** → All items processed

---

### Transform Node

**Color:** 💜 Violet (`#a855f7`)  
**Purpose:** Transform or reshape data.

**Properties:**

| Property | Type | Description |
|----------|------|-------------|
| input | string | Input data reference |
| output | string | Output variable name |
| transform | object | Transformation rules |

**Transform Operations:**

| Operation | Description |
|-----------|-------------|
| map | Transform each item in array |
| filter | Filter array items |
| pick | Select specific fields |
| merge | Combine objects |
| format | Format string/date |

**Example Configuration:**
```json
{
  "input": "{{api_response.users}}",
  "output": "userNames",
  "transform": {
    "operation": "map",
    "expression": "item.firstName + ' ' + item.lastName"
  }
}
```

---

### End Node

**Color:** 🔴 Red (`#ef4444`)  
**Purpose:** Mark the end of a flow path.

**Properties:**

| Property | Type | Description |
|----------|------|-------------|
| action | enum | Final action to perform |
| message | string | Success/error message |
| redirect | string | Page to navigate to |

**End Actions:**

| Action | Description |
|--------|-------------|
| success | Show success message |
| error | Show error message |
| redirect | Navigate to page |
| none | Silent completion |

**Example Configuration:**
```json
{
  "action": "success",
  "message": "Your account has been created!",
  "redirect": "page_dashboard"
}
```

---

## Building Flows

### Creating a New Flow

1. Click "Flow Builder" tab
2. Click "+" to add a new flow
3. Name your flow (e.g., "User Login")

### Adding Nodes

1. Drag node types from the Flow Palette
2. Drop onto the canvas
3. Click node to configure

### Connecting Nodes

1. Hover over a node to see handles
2. Click and drag from an output handle
3. Drop onto another node's input handle

### Configuring Nodes

1. Click a node to select it
2. Use Properties Panel to edit settings
3. Reference other nodes/components using `{{reference}}` syntax

---

## Data References

### Reference Syntax

Use double curly braces to reference data:

```
{{source.path}}
```

### Reference Types

| Prefix | Description | Example |
|--------|-------------|---------|
| (none) | Component value | `{{input_email.value}}` |
| api_ | API response | `{{api_login.data.user}}` |
| db_ | Database result | `{{db_query.rows[0]}}` |
| state. | App state | `{{state.currentUser}}` |
| prev. | Previous node output | `{{prev.result}}` |

### Examples

```javascript
// Get input value
{{input_email.value}}

// Get API response field
{{api_response.data.token}}

// Get first database row
{{db_users.rows[0].name}}

// Get state value
{{state.cart.items.length}}

// Get loop item
{{item.id}}
```

---

## Common Flow Patterns

### Login Flow

```
┌─────────┐     ┌──────────┐     ┌──────────┐     ┌──────────┐     ┌─────┐
│  Start  │────▶│ Validate │────▶│ API Call │────▶│  Store   │────▶│ End │
│ onClick │     │  email   │     │  /login  │     │  token   │     │     │
└─────────┘     │ password │     │          │     │          │     │     │
                └────┬─────┘     └────┬─────┘     └──────────┘     └─────┘
                     │                │
                     ▼ (fail)         ▼ (error)
                ┌─────────┐      ┌─────────┐
                │   End   │      │   End   │
                │  error  │      │  error  │
                └─────────┘      └─────────┘
```

**Nodes:**
1. **Start** - Triggered by login button click
2. **Validate** - Check email format and password length
3. **API Call** - POST to /api/login
4. **Store** - Save auth token to state
5. **End** - Redirect to dashboard

---

### Form Submission Flow

```
┌─────────┐     ┌──────────┐     ┌──────────┐     ┌─────────┐
│  Start  │────▶│ Validate │────▶│ Database │────▶│   End   │
│ onSubmit│     │  fields  │     │  insert  │     │ success │
└─────────┘     └────┬─────┘     └────┬─────┘     └─────────┘
                     │                │
                     ▼ (fail)         ▼ (error)
                ┌─────────┐      ┌─────────┐
                │   End   │      │   End   │
                │  error  │      │  error  │
                └─────────┘      └─────────┘
```

---

### Data Fetch Flow

```
┌─────────┐     ┌──────────┐     ┌───────────┐     ┌─────────┐
│  Start  │────▶│ API Call │────▶│ Transform │────▶│  Store  │
│ onLoad  │     │   GET    │     │   data    │     │  state  │
└─────────┘     └──────────┘     └───────────┘     └─────────┘
```

---

### Conditional Navigation Flow

```
┌─────────┐     ┌───────────┐
│  Start  │────▶│ Condition │
│ onLoad  │     │ isLoggedIn│
└─────────┘     └─────┬─────┘
                      │
          ┌───────────┴───────────┐
          │ true                  │ false
          ▼                       ▼
    ┌───────────┐           ┌───────────┐
    │    End    │           │    End    │
    │ dashboard │           │   login   │
    └───────────┘           └───────────┘
```

---

### CRUD Operations Flow

**Create:**
```
Start → Validate → Database(insert) → End(success)
```

**Read:**
```
Start(onLoad) → Database(select) → Store → End
```

**Update:**
```
Start → Validate → Database(update) → End(success)
```

**Delete:**
```
Start → Condition(confirm) → Database(delete) → End(success)
```

---

## Error Handling

### Validation Errors

Connect Validate node's "No" output to an End node with error action:

```json
{
  "action": "error",
  "message": "{{validate_node.errorMessage}}"
}
```

### API Errors

Connect API Call node's "Error" output to handle failures:

```json
{
  "action": "error", 
  "message": "Request failed: {{api_node.error.message}}"
}
```

### Database Errors

Handle database operation failures:

```json
{
  "action": "error",
  "message": "Database error: {{db_node.error}}"
}
```

---

## Best Practices

### Flow Naming

- Use descriptive names: "User Registration" not "Flow 1"
- Include the action: "Submit Contact Form"
- Be specific: "Delete User Account"

### Node Organization

- Keep flows linear when possible
- Use consistent spacing
- Group related nodes visually
- Add comments for complex logic

### Error Handling

- Always handle error paths
- Provide user-friendly error messages
- Log errors for debugging
- Consider retry logic for API calls

### Performance

- Minimize API calls
- Cache frequently used data
- Use conditions to short-circuit unnecessary work
- Clean up unused flows

---

## Export Format

Flows are exported as part of the JSON specification:

```json
{
  "flows": [
    {
      "id": "flow_1",
      "name": "User Login",
      "nodes": [
        {
          "id": "node_1",
          "type": "start",
          "position": { "x": 100, "y": 100 },
          "data": {
            "trigger": "onClick",
            "component": "btn_login"
          }
        },
        {
          "id": "node_2",
          "type": "validate",
          "position": { "x": 300, "y": 100 },
          "data": {
            "validations": [
              { "field": "email", "rules": ["required", "email"] },
              { "field": "password", "rules": ["required"] }
            ]
          }
        }
      ],
      "edges": [
        {
          "id": "edge_1",
          "source": "node_1",
          "target": "node_2"
        }
      ]
    }
  ]
}
```

---

## ReactFlow Integration

FlowForge uses ReactFlow for the visual flow editor:

### Custom Node Rendering

Each node type has custom styling based on its color and type.

### Edge Types

- Default: Straight lines
- Bezier: Curved connections
- Step: Right-angle lines

### Interactions

- Drag nodes to reposition
- Click to select and configure
- Delete key to remove nodes
- Scroll to zoom
- Drag canvas to pan
