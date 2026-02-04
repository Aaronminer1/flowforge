import React, { useState } from 'react'
import { COMPONENT_TYPES, COMPONENT_CATEGORIES, isComponentAvailableForPlatform, useStore } from '../store'

// Platform icons and labels
const PLATFORM_INFO = {
  windows: { icon: '🪟', label: 'Windows' },
  macos: { icon: '🍎', label: 'macOS' },
  linux: { icon: '🐧', label: 'Linux' },
  ios: { icon: '📱', label: 'iOS' },
  android: { icon: '🤖', label: 'Android' }
}

function ComponentPalette() {
  const platform = useStore(s => s.project.platform || 'windows')
  const [expandedCategories, setExpandedCategories] = useState(
    Object.keys(COMPONENT_CATEGORIES).reduce((acc, key) => ({ ...acc, [key]: true }), {})
  )
  const [searchTerm, setSearchTerm] = useState('')

  const handleDragStart = (e, typeKey) => {
    e.dataTransfer.setData('componentType', typeKey)
    e.dataTransfer.effectAllowed = 'copy'
  }

  const toggleCategory = (category) => {
    setExpandedCategories(prev => ({ ...prev, [category]: !prev[category] }))
  }

  // Group components by category and filter by platform
  const groupedComponents = Object.entries(COMPONENT_TYPES).reduce((acc, [key, comp]) => {
    if (!isComponentAvailableForPlatform(comp, platform)) return acc
    if (searchTerm && !comp.label.toLowerCase().includes(searchTerm.toLowerCase())) return acc

    const category = comp.category || 'other'
    if (!acc[category]) acc[category] = []
    acc[category].push({ key, ...comp })
    return acc
  }, {})

  // Order categories
  const categoryOrder = ['inputs', 'display', 'layout', 'data', 'navigation', 'forms', 'feedback', 'mobile', 'desktop', 'web']
  const orderedCategories = categoryOrder.filter(cat => groupedComponents[cat]?.length > 0)

  const platformInfo = PLATFORM_INFO[platform] || PLATFORM_INFO.windows

  return (
    <div className="flex flex-col h-full">
      <div className="p-3 border-b border-slate-700">
        <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wide">
          Components
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          {platformInfo.icon} {platformInfo.label} components
        </p>
        {/* Search */}
        <input
          type="text"
          placeholder="Search components..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full mt-2 px-3 py-1.5 bg-slate-700 border border-slate-600 rounded text-sm text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
        />
      </div>

      <div className="flex-1 overflow-auto">
        {orderedCategories.map(category => (
          <div key={category} className="border-b border-slate-700">
            {/* Category Header */}
            <button
              onClick={() => toggleCategory(category)}
              className="w-full px-3 py-2 flex items-center justify-between hover:bg-slate-700/50 transition-colors"
            >
              <span className="flex items-center gap-2 text-sm font-medium text-slate-300">
                <span>{COMPONENT_CATEGORIES[category]?.icon}</span>
                <span>{COMPONENT_CATEGORIES[category]?.label}</span>
                <span className="text-xs text-slate-500">({groupedComponents[category].length})</span>
              </span>
              <span className="text-slate-400 text-xs">
                {expandedCategories[category] ? '▼' : '▶'}
              </span>
            </button>

            {/* Category Components */}
            {expandedCategories[category] && (
              <div className="px-2 pb-2 grid grid-cols-2 gap-1.5">
                {groupedComponents[category].map(comp => (
                  <div
                    key={comp.key}
                    draggable
                    onDragStart={(e) => handleDragStart(e, comp.key)}
                    className="flex flex-col items-center justify-center p-2 bg-slate-700 hover:bg-slate-600 rounded-lg cursor-grab active:cursor-grabbing transition-colors border border-slate-600 hover:border-blue-500 hover:shadow-lg"
                    title={comp.label}
                  >
                    <span className="text-lg mb-0.5">{comp.icon}</span>
                    <span className="text-[10px] text-slate-300 text-center leading-tight truncate w-full">{comp.label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Component count */}
      <div className="p-2 border-t border-slate-700 text-xs text-slate-500 text-center">
        {Object.values(groupedComponents).flat().length} components available
      </div>
    </div>
  )
}

export default ComponentPalette