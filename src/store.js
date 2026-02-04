import { create } from 'zustand'
import { v4 as uuidv4 } from 'uuid'

// Component definitions organized by category and platform
// platforms: 'all' | 'mobile' | 'tablet' | 'desktop' | 'web' | ['mobile', 'tablet']
export const COMPONENT_TYPES = {
  // ===== BASIC INPUTS =====
  BUTTON: {
    type: 'button',
    label: 'Button',
    icon: '🔘',
    category: 'inputs',
    platforms: 'all',
    defaultProps: { text: 'Button', variant: 'primary', size: 'medium' },
    defaultSize: { width: 120, height: 40 }
  },
  TEXTBOX: {
    type: 'textbox',
    label: 'Text Input',
    icon: '📝',
    category: 'inputs',
    platforms: 'all',
    defaultProps: { placeholder: 'Enter text...', label: 'Input Label', required: false, inputType: 'text' },
    defaultSize: { width: 200, height: 60 }
  },
  TEXTAREA: {
    type: 'textarea',
    label: 'Text Area',
    icon: '📄',
    category: 'inputs',
    platforms: 'all',
    defaultProps: { placeholder: 'Enter long text...', label: 'Description', rows: 4 },
    defaultSize: { width: 250, height: 120 }
  },
  DROPDOWN: {
    type: 'dropdown',
    label: 'Dropdown',
    icon: '📋',
    category: 'inputs',
    platforms: 'all',
    defaultProps: { label: 'Select', options: ['Option 1', 'Option 2', 'Option 3'], placeholder: 'Choose...' },
    defaultSize: { width: 200, height: 60 }
  },
  CHECKBOX: {
    type: 'checkbox',
    label: 'Checkbox',
    icon: '☑️',
    category: 'inputs',
    platforms: 'all',
    defaultProps: { label: 'Check this', checked: false },
    defaultSize: { width: 150, height: 30 }
  },
  RADIO: {
    type: 'radio',
    label: 'Radio Group',
    icon: '🔘',
    category: 'inputs',
    platforms: 'all',
    defaultProps: { label: 'Choose one', options: ['Option A', 'Option B', 'Option C'], selected: '' },
    defaultSize: { width: 200, height: 100 }
  },
  TOGGLE: {
    type: 'toggle',
    label: 'Toggle Switch',
    icon: '🔀',
    category: 'inputs',
    platforms: 'all',
    defaultProps: { label: 'Enable feature', enabled: false },
    defaultSize: { width: 180, height: 40 }
  },
  SLIDER: {
    type: 'slider',
    label: 'Slider',
    icon: '🎚️',
    category: 'inputs',
    platforms: 'all',
    defaultProps: { label: 'Value', min: 0, max: 100, value: 50, showValue: true },
    defaultSize: { width: 200, height: 50 }
  },
  DATEPICKER: {
    type: 'datepicker',
    label: 'Date Picker',
    icon: '📅',
    category: 'inputs',
    platforms: 'all',
    defaultProps: { label: 'Select Date', placeholder: 'Pick a date' },
    defaultSize: { width: 200, height: 60 }
  },
  TIMEPICKER: {
    type: 'timepicker',
    label: 'Time Picker',
    icon: '🕐',
    category: 'inputs',
    platforms: 'all',
    defaultProps: { label: 'Select Time', placeholder: 'Pick a time' },
    defaultSize: { width: 200, height: 60 }
  },
  FILEUPLOAD: {
    type: 'fileupload',
    label: 'File Upload',
    icon: '📁',
    category: 'inputs',
    platforms: 'all',
    defaultProps: { label: 'Upload File', accept: '*', multiple: false },
    defaultSize: { width: 250, height: 80 }
  },
  SEARCHBOX: {
    type: 'searchbox',
    label: 'Search Box',
    icon: '🔍',
    category: 'inputs',
    platforms: 'all',
    defaultProps: { placeholder: 'Search...', showIcon: true },
    defaultSize: { width: 250, height: 45 }
  },

  // ===== TEXT & DISPLAY =====
  TEXT: {
    type: 'text',
    label: 'Text Block',
    icon: '📄',
    category: 'display',
    platforms: 'all',
    defaultProps: { content: 'Text content', fontSize: 16, fontWeight: 'normal' },
    defaultSize: { width: 200, height: 30 }
  },
  HEADING: {
    type: 'heading',
    label: 'Heading',
    icon: '🔤',
    category: 'display',
    platforms: 'all',
    defaultProps: { content: 'Heading', level: 'h1' },
    defaultSize: { width: 300, height: 50 }
  },
  LABEL: {
    type: 'label',
    label: 'Label',
    icon: '🏷️',
    category: 'display',
    platforms: 'all',
    defaultProps: { text: 'Label', color: 'default' },
    defaultSize: { width: 100, height: 25 }
  },
  BADGE: {
    type: 'badge',
    label: 'Badge',
    icon: '🔴',
    category: 'display',
    platforms: 'all',
    defaultProps: { text: 'New', variant: 'primary' },
    defaultSize: { width: 60, height: 25 }
  },
  ICON: {
    type: 'icon',
    label: 'Icon',
    icon: '⭐',
    category: 'display',
    platforms: 'all',
    defaultProps: { icon: '⭐', size: 24 },
    defaultSize: { width: 40, height: 40 }
  },
  AVATAR: {
    type: 'avatar',
    label: 'Avatar',
    icon: '👤',
    category: 'display',
    platforms: 'all',
    defaultProps: { src: '', initials: 'JD', size: 'medium' },
    defaultSize: { width: 50, height: 50 }
  },
  IMAGE: {
    type: 'image',
    label: 'Image',
    icon: '🖼️',
    category: 'display',
    platforms: 'all',
    defaultProps: { src: '', alt: 'Image', fit: 'cover' },
    defaultSize: { width: 200, height: 150 }
  },
  VIDEO: {
    type: 'video',
    label: 'Video Player',
    icon: '🎬',
    category: 'display',
    platforms: 'all',
    defaultProps: { src: '', autoplay: false, controls: true },
    defaultSize: { width: 320, height: 180 }
  },
  DIVIDER: {
    type: 'divider',
    label: 'Divider',
    icon: '➖',
    category: 'display',
    platforms: 'all',
    defaultProps: { orientation: 'horizontal', thickness: 1 },
    defaultSize: { width: 200, height: 10 }
  },
  SPACER: {
    type: 'spacer',
    label: 'Spacer',
    icon: '↕️',
    category: 'display',
    platforms: 'all',
    defaultProps: { height: 20 },
    defaultSize: { width: 100, height: 20 }
  },
  PROGRESSBAR: {
    type: 'progressbar',
    label: 'Progress Bar',
    icon: '📊',
    category: 'display',
    platforms: 'all',
    defaultProps: { value: 60, showLabel: true, color: 'primary' },
    defaultSize: { width: 200, height: 30 }
  },
  SPINNER: {
    type: 'spinner',
    label: 'Loading Spinner',
    icon: '⏳',
    category: 'display',
    platforms: 'all',
    defaultProps: { size: 'medium', label: 'Loading...' },
    defaultSize: { width: 80, height: 80 }
  },

  // ===== LAYOUT & CONTAINERS =====
  CARD: {
    type: 'card',
    label: 'Card',
    icon: '🃏',
    category: 'layout',
    platforms: 'all',
    defaultProps: { title: 'Card Title', content: 'Card content goes here', hasImage: false },
    defaultSize: { width: 300, height: 180 }
  },
  CONTAINER: {
    type: 'container',
    label: 'Container',
    icon: '📦',
    category: 'layout',
    platforms: 'all',
    defaultProps: { padding: 16, background: 'transparent' },
    defaultSize: { width: 300, height: 200 }
  },
  ROW: {
    type: 'row',
    label: 'Row',
    icon: '↔️',
    category: 'layout',
    platforms: 'all',
    defaultProps: { gap: 8, align: 'center', justify: 'start' },
    defaultSize: { width: 350, height: 60 }
  },
  COLUMN: {
    type: 'column',
    label: 'Column',
    icon: '↕️',
    category: 'layout',
    platforms: 'all',
    defaultProps: { gap: 8, align: 'stretch' },
    defaultSize: { width: 200, height: 300 }
  },
  GRID: {
    type: 'grid',
    label: 'Grid',
    icon: '⊞',
    category: 'layout',
    platforms: ['desktop', 'web', 'tablet'],
    defaultProps: { columns: 3, gap: 16 },
    defaultSize: { width: 400, height: 300 }
  },
  ACCORDION: {
    type: 'accordion',
    label: 'Accordion',
    icon: '🪗',
    category: 'layout',
    platforms: 'all',
    defaultProps: { items: [{ title: 'Section 1', content: 'Content 1' }, { title: 'Section 2', content: 'Content 2' }] },
    defaultSize: { width: 300, height: 150 }
  },
  TABS: {
    type: 'tabs',
    label: 'Tabs',
    icon: '📑',
    category: 'layout',
    platforms: 'all',
    defaultProps: { tabs: ['Tab 1', 'Tab 2', 'Tab 3'], activeTab: 0 },
    defaultSize: { width: 350, height: 200 }
  },
  MODAL: {
    type: 'modal',
    label: 'Modal Trigger',
    icon: '🪟',
    category: 'layout',
    platforms: 'all',
    defaultProps: { title: 'Modal Title', triggerText: 'Open Modal' },
    defaultSize: { width: 120, height: 40 }
  },

  // ===== DATA DISPLAY =====
  TABLE: {
    type: 'table',
    label: 'Table',
    icon: '📊',
    category: 'data',
    platforms: ['desktop', 'web', 'tablet'],
    defaultProps: { columns: ['Column 1', 'Column 2', 'Column 3'], dataSource: 'manual' },
    defaultSize: { width: 450, height: 200 }
  },
  LIST: {
    type: 'list',
    label: 'List',
    icon: '📑',
    category: 'data',
    platforms: 'all',
    defaultProps: { items: ['Item 1', 'Item 2', 'Item 3'], layout: 'vertical' },
    defaultSize: { width: 200, height: 150 }
  },
  DATAGRID: {
    type: 'datagrid',
    label: 'Data Grid',
    icon: '📈',
    category: 'data',
    platforms: ['desktop', 'web'],
    defaultProps: { columns: ['ID', 'Name', 'Status', 'Date'], sortable: true, filterable: true },
    defaultSize: { width: 500, height: 300 }
  },
  CHART: {
    type: 'chart',
    label: 'Chart',
    icon: '📉',
    category: 'data',
    platforms: 'all',
    defaultProps: { chartType: 'bar', title: 'Chart Title', data: [] },
    defaultSize: { width: 350, height: 250 }
  },
  CALENDAR: {
    type: 'calendar',
    label: 'Calendar',
    icon: '📆',
    category: 'data',
    platforms: ['desktop', 'web', 'tablet'],
    defaultProps: { view: 'month', showEvents: true },
    defaultSize: { width: 350, height: 300 }
  },

  // ===== NAVIGATION =====
  NAV: {
    type: 'nav',
    label: 'Nav Bar',
    icon: '🧭',
    category: 'navigation',
    platforms: 'all',
    defaultProps: { items: ['Home', 'About', 'Contact'], layout: 'horizontal' },
    defaultSize: { width: 350, height: 50 }
  },
  SIDEBAR: {
    type: 'sidebar',
    label: 'Sidebar',
    icon: '📚',
    category: 'navigation',
    platforms: ['desktop', 'web'],
    defaultProps: { items: ['Dashboard', 'Users', 'Settings'], collapsed: false },
    defaultSize: { width: 200, height: 400 }
  },
  BREADCRUMB: {
    type: 'breadcrumb',
    label: 'Breadcrumb',
    icon: '🔗',
    category: 'navigation',
    platforms: ['desktop', 'web'],
    defaultProps: { items: ['Home', 'Products', 'Details'] },
    defaultSize: { width: 300, height: 30 }
  },
  LINK: {
    type: 'link',
    label: 'Link',
    icon: '🔗',
    category: 'navigation',
    platforms: 'all',
    defaultProps: { text: 'Click here', href: '#', openInNew: false },
    defaultSize: { width: 100, height: 25 }
  },
  PAGINATION: {
    type: 'pagination',
    label: 'Pagination',
    icon: '📖',
    category: 'navigation',
    platforms: ['desktop', 'web'],
    defaultProps: { totalPages: 10, currentPage: 1 },
    defaultSize: { width: 300, height: 40 }
  },
  STEPPER: {
    type: 'stepper',
    label: 'Stepper',
    icon: '👣',
    category: 'navigation',
    platforms: 'all',
    defaultProps: { steps: ['Step 1', 'Step 2', 'Step 3'], currentStep: 1 },
    defaultSize: { width: 350, height: 60 }
  },

  // ===== FORMS =====
  FORM: {
    type: 'form',
    label: 'Form Container',
    icon: '📋',
    category: 'forms',
    platforms: 'all',
    defaultProps: { submitText: 'Submit' },
    defaultSize: { width: 350, height: 300 }
  },
  LOGINFORM: {
    type: 'loginform',
    label: 'Login Form',
    icon: '🔐',
    category: 'forms',
    platforms: 'all',
    defaultProps: { showRemember: true, showForgot: true, showRegister: true },
    defaultSize: { width: 320, height: 350 }
  },
  SIGNUPFORM: {
    type: 'signupform',
    label: 'Sign Up Form',
    icon: '📝',
    category: 'forms',
    platforms: 'all',
    defaultProps: { fields: ['name', 'email', 'password'], showTerms: true },
    defaultSize: { width: 320, height: 400 }
  },
  CONTACTFORM: {
    type: 'contactform',
    label: 'Contact Form',
    icon: '✉️',
    category: 'forms',
    platforms: 'all',
    defaultProps: { fields: ['name', 'email', 'message'] },
    defaultSize: { width: 350, height: 350 }
  },

  // ===== FEEDBACK =====
  ALERT: {
    type: 'alert',
    label: 'Alert',
    icon: '⚠️',
    category: 'feedback',
    platforms: 'all',
    defaultProps: { message: 'This is an alert!', type: 'info', dismissible: true },
    defaultSize: { width: 300, height: 60 }
  },
  TOAST: {
    type: 'toast',
    label: 'Toast Notification',
    icon: '🔔',
    category: 'feedback',
    platforms: 'all',
    defaultProps: { message: 'Notification message', type: 'success', position: 'top-right' },
    defaultSize: { width: 250, height: 60 }
  },
  TOOLTIP: {
    type: 'tooltip',
    label: 'Tooltip',
    icon: '💬',
    category: 'feedback',
    platforms: ['desktop', 'web'],
    defaultProps: { text: 'Tooltip text', position: 'top' },
    defaultSize: { width: 80, height: 35 }
  },
  SKELETON: {
    type: 'skeleton',
    label: 'Skeleton Loader',
    icon: '🦴',
    category: 'feedback',
    platforms: 'all',
    defaultProps: { variant: 'text', lines: 3 },
    defaultSize: { width: 200, height: 80 }
  },

  // ===== MOBILE SPECIFIC =====
  BOTTOMNAV: {
    type: 'bottomnav',
    label: 'Bottom Nav',
    icon: '📱',
    category: 'mobile',
    platforms: ['mobile', 'tablet'],
    defaultProps: { items: [{ icon: '🏠', label: 'Home' }, { icon: '🔍', label: 'Search' }, { icon: '👤', label: 'Profile' }] },
    defaultSize: { width: 375, height: 60 }
  },
  FLOATINGBUTTON: {
    type: 'floatingbutton',
    label: 'Floating Action',
    icon: '⊕',
    category: 'mobile',
    platforms: ['mobile', 'tablet'],
    defaultProps: { icon: '+', position: 'bottom-right' },
    defaultSize: { width: 56, height: 56 }
  },
  PULLTOREFRESH: {
    type: 'pulltorefresh',
    label: 'Pull to Refresh',
    icon: '🔄',
    category: 'mobile',
    platforms: ['mobile', 'tablet'],
    defaultProps: { text: 'Pull to refresh' },
    defaultSize: { width: 300, height: 50 }
  },
  SWIPEACTIONS: {
    type: 'swipeactions',
    label: 'Swipe Actions',
    icon: '👆',
    category: 'mobile',
    platforms: ['mobile', 'tablet'],
    defaultProps: { leftAction: 'Archive', rightAction: 'Delete' },
    defaultSize: { width: 300, height: 60 }
  },
  ACTIONSHEET: {
    type: 'actionsheet',
    label: 'Action Sheet',
    icon: '📋',
    category: 'mobile',
    platforms: ['mobile', 'tablet'],
    defaultProps: { triggerText: 'Show Actions', actions: ['Share', 'Copy', 'Delete'] },
    defaultSize: { width: 120, height: 40 }
  },

  // ===== DESKTOP/WEB SPECIFIC =====
  MENUBAR: {
    type: 'menubar',
    label: 'Menu Bar',
    icon: '📜',
    category: 'desktop',
    platforms: ['desktop'],
    defaultProps: { menus: [{ label: 'File', items: ['New', 'Open', 'Save'] }, { label: 'Edit', items: ['Cut', 'Copy', 'Paste'] }] },
    defaultSize: { width: 400, height: 30 }
  },
  TOOLBAR: {
    type: 'toolbar',
    label: 'Toolbar',
    icon: '🔧',
    category: 'desktop',
    platforms: ['desktop', 'web'],
    defaultProps: { items: ['Save', 'Undo', 'Redo', 'Print'] },
    defaultSize: { width: 400, height: 45 }
  },
  STATUSBAR: {
    type: 'statusbar',
    label: 'Status Bar',
    icon: '📊',
    category: 'desktop',
    platforms: ['desktop'],
    defaultProps: { items: ['Ready', 'Line 1, Col 1', '100%'] },
    defaultSize: { width: 500, height: 25 }
  },
  TREEVIEW: {
    type: 'treeview',
    label: 'Tree View',
    icon: '🌳',
    category: 'desktop',
    platforms: ['desktop', 'web'],
    defaultProps: { items: [{ label: 'Root', children: [{ label: 'Child 1' }, { label: 'Child 2' }] }] },
    defaultSize: { width: 250, height: 300 }
  },
  SPLITVIEW: {
    type: 'splitview',
    label: 'Split View',
    icon: '⬛',
    category: 'desktop',
    platforms: ['desktop', 'web'],
    defaultProps: { orientation: 'horizontal', ratio: 50 },
    defaultSize: { width: 500, height: 300 }
  },
  CONTEXTMENU: {
    type: 'contextmenu',
    label: 'Context Menu',
    icon: '📋',
    category: 'desktop',
    platforms: ['desktop'],
    defaultProps: { items: ['Cut', 'Copy', 'Paste', 'Delete'] },
    defaultSize: { width: 100, height: 35 }
  },

  // ===== WEB SPECIFIC =====
  HEADER: {
    type: 'header',
    label: 'Page Header',
    icon: '🔝',
    category: 'web',
    platforms: ['web'],
    defaultProps: { logo: '', title: 'My App', showNav: true },
    defaultSize: { width: 800, height: 70 }
  },
  FOOTER: {
    type: 'footer',
    label: 'Page Footer',
    icon: '🔚',
    category: 'web',
    platforms: ['web'],
    defaultProps: { copyright: '© 2026 My App', links: ['Privacy', 'Terms', 'Contact'] },
    defaultSize: { width: 800, height: 100 }
  },
  HERO: {
    type: 'hero',
    label: 'Hero Section',
    icon: '🦸',
    category: 'web',
    platforms: ['web'],
    defaultProps: { title: 'Welcome', subtitle: 'Your tagline here', ctaText: 'Get Started' },
    defaultSize: { width: 800, height: 300 }
  },
  TESTIMONIAL: {
    type: 'testimonial',
    label: 'Testimonial',
    icon: '💬',
    category: 'web',
    platforms: ['web'],
    defaultProps: { quote: 'Great product!', author: 'John Doe', role: 'CEO' },
    defaultSize: { width: 350, height: 180 }
  },
  PRICING: {
    type: 'pricing',
    label: 'Pricing Card',
    icon: '💰',
    category: 'web',
    platforms: ['web'],
    defaultProps: { plan: 'Pro', price: '$29', period: 'month', features: ['Feature 1', 'Feature 2'] },
    defaultSize: { width: 280, height: 350 }
  },
  SOCIALMEDIA: {
    type: 'socialmedia',
    label: 'Social Icons',
    icon: '📱',
    category: 'web',
    platforms: ['web'],
    defaultProps: { platforms: ['twitter', 'facebook', 'instagram', 'linkedin'] },
    defaultSize: { width: 200, height: 40 }
  },
  COOKIEBANNER: {
    type: 'cookiebanner',
    label: 'Cookie Banner',
    icon: '🍪',
    category: 'web',
    platforms: ['web'],
    defaultProps: { message: 'We use cookies', acceptText: 'Accept', declineText: 'Decline' },
    defaultSize: { width: 400, height: 80 }
  }
}

// Component categories for organizing the palette
export const COMPONENT_CATEGORIES = {
  inputs: { label: 'Inputs', icon: '📝' },
  display: { label: 'Display', icon: '📺' },
  layout: { label: 'Layout', icon: '📐' },
  data: { label: 'Data', icon: '📊' },
  navigation: { label: 'Navigation', icon: '🧭' },
  forms: { label: 'Forms', icon: '📋' },
  feedback: { label: 'Feedback', icon: '🔔' },
  mobile: { label: 'Mobile', icon: '📱' },
  desktop: { label: 'Desktop', icon: '🖥️' },
  web: { label: 'Web', icon: '🌐' }
}

// Helper to check if component is available for platform
// Maps OS platforms to component categories:
// windows, macos, linux -> 'desktop'
// ios, android -> 'mobile'
// Components marked 'all' are available everywhere
export const isComponentAvailableForPlatform = (comp, osPlatform) => {
  if (comp.platforms === 'all') return true

  // Map OS platform to component category
  const categoryMap = {
    windows: 'desktop',
    macos: 'desktop',
    linux: 'desktop',
    ios: 'mobile',
    android: 'mobile'
  }
  const category = categoryMap[osPlatform] || 'desktop'

  if (Array.isArray(comp.platforms)) {
    return comp.platforms.includes(category) || comp.platforms.includes(osPlatform)
  }
  return comp.platforms === category || comp.platforms === osPlatform
}

// Flow node types - what can be used in flow builder
export const FLOW_NODE_TYPES = {
  START: {
    type: 'start',
    label: 'Start',
    color: '#22c55e',
    description: 'Triggered by UI event (click, change, load)'
  },
  VALIDATE: {
    type: 'validate',
    label: 'Validate',
    color: '#eab308',
    description: 'Check inputs, branch yes/no'
  },
  API_CALL: {
    type: 'api_call',
    label: 'API Call',
    color: '#3b82f6',
    description: 'Make HTTP request'
  },
  DATABASE: {
    type: 'database',
    label: 'Database',
    color: '#8b5cf6',
    description: 'Read or write data'
  },
  STORE: {
    type: 'store',
    label: 'Store',
    color: '#06b6d4',
    description: 'Save to local state/session'
  },
  SHOW: {
    type: 'show',
    label: 'Show Message',
    color: '#f97316',
    description: 'Display message or modal'
  },
  NAVIGATE: {
    type: 'navigate',
    label: 'Navigate',
    color: '#ec4899',
    description: 'Go to another page'
  },
  CONDITION: {
    type: 'condition',
    label: 'Condition',
    color: '#eab308',
    description: 'If/then/else branch'
  },
  LOOP: {
    type: 'loop',
    label: 'Loop',
    color: '#14b8a6',
    description: 'Repeat over list'
  },
  TRANSFORM: {
    type: 'transform',
    label: 'Transform',
    color: '#a855f7',
    description: 'Modify data shape'
  },
  END: {
    type: 'end',
    label: 'End',
    color: '#ef4444',
    description: 'Flow complete'
  }
}

// Main store
export const useStore = create((set, get) => ({
  // Project settings
  project: {
    name: 'My App',
    platform: 'windows', // 'windows' | 'macos' | 'linux' | 'ios' | 'android'
    database: 'none',
    auth: 'none',
    payments: 'none'
  },

  // Pages
  pages: [
    { id: 'page_1', name: 'Home', isDefault: true }
  ],
  currentPageId: 'page_1',

  // Components on canvas (keyed by page) - initialize with empty array for page_1
  components: {
    'page_1': []
  },

  // Flows
  flows: [],
  currentFlowId: null,

  // Selection
  selectedComponentId: null,
  selectedFlowNodeId: null,

  // View mode
  viewMode: 'canvas', // 'canvas' | 'flow' | 'settings'

  // ===== PROJECT ACTIONS =====
  updateProject: (updates) => set((state) => ({
    project: { ...state.project, ...updates }
  })),

  // ===== PAGE ACTIONS =====
  addPage: (name) => {
    const id = `page_${uuidv4().slice(0, 8)}`
    set((state) => ({
      pages: [...state.pages, { id, name, isDefault: false }],
      components: { ...state.components, [id]: [] }
    }))
    return id
  },

  setCurrentPage: (pageId) => set({ currentPageId: pageId, selectedComponentId: null }),

  renamePage: (pageId, name) => set((state) => ({
    pages: state.pages.map(p => p.id === pageId ? { ...p, name } : p)
  })),

  deletePage: (pageId) => set((state) => {
    if (state.pages.length <= 1) return state
    const newPages = state.pages.filter(p => p.id !== pageId)
    const newComponents = { ...state.components }
    delete newComponents[pageId]
    return {
      pages: newPages,
      components: newComponents,
      currentPageId: state.currentPageId === pageId ? newPages[0].id : state.currentPageId
    }
  }),

  // ===== COMPONENT ACTIONS =====
  addComponent: (typeKey, position) => {
    const typeDef = COMPONENT_TYPES[typeKey]
    if (!typeDef) return null

    const id = `${typeDef.type}_${uuidv4().slice(0, 8)}`
    const component = {
      id,
      type: typeDef.type,
      position,
      size: { ...typeDef.defaultSize },
      props: { ...typeDef.defaultProps },
      triggersFlow: null // Link to flow
    }

    set((state) => {
      const pageId = state.currentPageId
      const pageComponents = state.components[pageId] || []
      return {
        components: {
          ...state.components,
          [pageId]: [...pageComponents, component]
        },
        selectedComponentId: id
      }
    })

    return id
  },

  updateComponent: (componentId, updates) => set((state) => {
    const pageId = state.currentPageId
    const pageComponents = state.components[pageId] || []
    return {
      components: {
        ...state.components,
        [pageId]: pageComponents.map(c =>
          c.id === componentId ? { ...c, ...updates } : c
        )
      }
    }
  }),

  updateComponentProps: (componentId, propUpdates) => set((state) => {
    const pageId = state.currentPageId
    const pageComponents = state.components[pageId] || []
    return {
      components: {
        ...state.components,
        [pageId]: pageComponents.map(c =>
          c.id === componentId
            ? { ...c, props: { ...c.props, ...propUpdates } }
            : c
        )
      }
    }
  }),

  deleteComponent: (componentId) => set((state) => {
    const pageId = state.currentPageId
    const pageComponents = state.components[pageId] || []
    return {
      components: {
        ...state.components,
        [pageId]: pageComponents.filter(c => c.id !== componentId)
      },
      selectedComponentId: state.selectedComponentId === componentId ? null : state.selectedComponentId
    }
  }),

  selectComponent: (componentId) => set({ selectedComponentId: componentId }),

  // ===== FLOW ACTIONS =====
  addFlow: (name, triggeredBy = null) => {
    const id = `flow_${uuidv4().slice(0, 8)}`
    const flow = {
      id,
      name,
      triggeredBy, // component ID that triggers this flow
      nodes: [],
      edges: []
    }
    set((state) => ({
      flows: [...state.flows, flow],
      currentFlowId: id
    }))
    return id
  },

  setCurrentFlow: (flowId) => set({ currentFlowId: flowId }),

  updateFlow: (flowId, updates) => set((state) => ({
    flows: state.flows.map(f => f.id === flowId ? { ...f, ...updates } : f)
  })),

  deleteFlow: (flowId) => set((state) => ({
    flows: state.flows.filter(f => f.id !== flowId),
    currentFlowId: state.currentFlowId === flowId ? null : state.currentFlowId
  })),

  addFlowNode: (flowId, nodeType, position) => {
    const typeDef = FLOW_NODE_TYPES[nodeType]
    if (!typeDef) return null

    const nodeId = `node_${uuidv4().slice(0, 8)}`
    const node = {
      id: nodeId,
      type: typeDef.type,
      position,
      data: {
        label: typeDef.label,
        config: {}
      }
    }

    set((state) => ({
      flows: state.flows.map(f =>
        f.id === flowId
          ? { ...f, nodes: [...f.nodes, node] }
          : f
      )
    }))

    return nodeId
  },

  updateFlowNode: (flowId, nodeId, updates) => set((state) => ({
    flows: state.flows.map(f =>
      f.id === flowId
        ? {
          ...f,
          nodes: f.nodes.map(n => n.id === nodeId ? { ...n, ...updates } : n)
        }
        : f
    )
  })),

  addFlowEdge: (flowId, edge) => set((state) => ({
    flows: state.flows.map(f =>
      f.id === flowId
        ? { ...f, edges: [...f.edges, { ...edge, id: `edge_${uuidv4().slice(0, 8)}` }] }
        : f
    )
  })),

  deleteFlowEdge: (flowId, edgeId) => set((state) => ({
    flows: state.flows.map(f =>
      f.id === flowId
        ? { ...f, edges: f.edges.filter(e => e.id !== edgeId) }
        : f
    )
  })),

  // ===== VIEW ACTIONS =====
  setViewMode: (mode) => set({ viewMode: mode }),

  // ===== EXPORT =====
  exportSpec: () => {
    const state = get()
    return {
      project: state.project,
      pages: state.pages.map(page => ({
        ...page,
        components: state.components[page.id] || []
      })),
      flows: state.flows,
      dataModels: [] // TODO: Add data model builder
    }
  }
}))

// Helper to get current page's components
export const useCurrentPageComponents = () => {
  const currentPageId = useStore(s => s.currentPageId)
  const components = useStore(s => s.components)
  return components[currentPageId] || []
}

// Helper to get selected component
export const useSelectedComponent = () => {
  const selectedId = useStore(s => s.selectedComponentId)
  const currentPageId = useStore(s => s.currentPageId)
  const components = useStore(s => s.components)
  const pageComponents = components[currentPageId] || []
  return pageComponents.find(c => c.id === selectedId) || null
}

// Helper to get current flow
export const useCurrentFlow = () => {
  const currentFlowId = useStore(s => s.currentFlowId)
  const flows = useStore(s => s.flows)
  return flows.find(f => f.id === currentFlowId) || null
}
