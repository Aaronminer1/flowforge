import React from 'react'
import { useStore, useSelectedComponent, useCurrentFlow, COMPONENT_TYPES, FLOW_NODE_TYPES } from '../store'

function PropertiesPanel({ isFlowMode = false }) {
  if (isFlowMode) {
    return <FlowNodeProperties />
  }
  return <ComponentProperties />
}

function ComponentProperties() {
  const selectedComponent = useSelectedComponent()
  const updateComponentProps = useStore(s => s.updateComponentProps)
  const deleteComponent = useStore(s => s.deleteComponent)
  const flows = useStore(s => s.flows)
  const updateComponent = useStore(s => s.updateComponent)
  const addFlow = useStore(s => s.addFlow)
  const setViewMode = useStore(s => s.setViewMode)

  if (!selectedComponent) {
    return (
      <div className="p-4 text-slate-500 text-sm">
        <p>Select a component to edit its properties</p>
      </div>
    )
  }

  const typeDef = Object.values(COMPONENT_TYPES).find(t => t.type === selectedComponent.type)

  const handlePropChange = (key, value) => {
    updateComponentProps(selectedComponent.id, { [key]: value })
  }

  const handleLinkFlow = () => {
    const flowId = addFlow(`${selectedComponent.id} Flow`, selectedComponent.id)
    updateComponent(selectedComponent.id, { triggersFlow: flowId })
    setViewMode('flow')
  }

  return (
    <div className="flex flex-col h-full">
      <div className="p-3 border-b border-slate-700">
        <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wide">
          Properties
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          {typeDef?.icon} {typeDef?.label}
        </p>
      </div>

      <div className="flex-1 overflow-auto p-3 space-y-4">
        {/* Component ID */}
        <div>
          <label className="block text-xs text-slate-400 mb-1">Component ID</label>
          <input
            type="text"
            value={selectedComponent.id}
            readOnly
            className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded text-sm text-slate-300"
          />
        </div>

        {/* Position */}
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-xs text-slate-400 mb-1">X</label>
            <input
              type="number"
              value={Math.round(selectedComponent.position.x)}
              onChange={(e) => updateComponent(selectedComponent.id, {
                position: { ...selectedComponent.position, x: Number(e.target.value) }
              })}
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-sm text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">Y</label>
            <input
              type="number"
              value={Math.round(selectedComponent.position.y)}
              onChange={(e) => updateComponent(selectedComponent.id, {
                position: { ...selectedComponent.position, y: Number(e.target.value) }
              })}
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-sm text-white"
            />
          </div>
        </div>

        {/* Size */}
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-xs text-slate-400 mb-1">Width</label>
            <input
              type="number"
              value={selectedComponent.size.width}
              onChange={(e) => updateComponent(selectedComponent.id, {
                size: { ...selectedComponent.size, width: Number(e.target.value) }
              })}
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-sm text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">Height</label>
            <input
              type="number"
              value={selectedComponent.size.height}
              onChange={(e) => updateComponent(selectedComponent.id, {
                size: { ...selectedComponent.size, height: Number(e.target.value) }
              })}
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-sm text-white"
            />
          </div>
        </div>

        <hr className="border-slate-700" />

        {/* Dynamic Props */}
        {Object.entries(selectedComponent.props).map(([key, value]) => (
          <PropertyInput
            key={key}
            label={key}
            value={value}
            onChange={(v) => handlePropChange(key, v)}
          />
        ))}

        <hr className="border-slate-700" />

        {/* Flow Link */}
        <div>
          <label className="block text-xs text-slate-400 mb-2">Behavior</label>
          {selectedComponent.triggersFlow ? (
            <div className="flex items-center gap-2">
              <span className="text-sm text-green-400">✓ Linked to flow</span>
              <button
                onClick={() => {
                  setViewMode('flow')
                  useStore.getState().setCurrentFlow(selectedComponent.triggersFlow)
                }}
                className="text-xs text-blue-400 hover:underline"
              >
                Edit flow →
              </button>
            </div>
          ) : (
            <button
              onClick={handleLinkFlow}
              className="w-full py-2 bg-purple-600 hover:bg-purple-500 text-white rounded text-sm font-medium"
            >
              + Create Flow
            </button>
          )}
        </div>
      </div>

      {/* Delete button */}
      <div className="p-3 border-t border-slate-700">
        <button
          onClick={() => deleteComponent(selectedComponent.id)}
          className="w-full py-2 bg-red-600/20 hover:bg-red-600/30 text-red-400 rounded text-sm font-medium"
        >
          Delete Component
        </button>
      </div>
    </div>
  )
}

function FlowNodeProperties() {
  const currentFlow = useCurrentFlow()
  const selectedFlowNodeId = useStore(s => s.selectedFlowNodeId)
  const updateFlowNode = useStore(s => s.updateFlowNode)
  const flows = useStore(s => s.flows)

  const selectedNode = currentFlow?.nodes.find(n => n.id === selectedFlowNodeId)

  if (!currentFlow) {
    return (
      <div className="p-4 text-slate-500 text-sm">
        <p>Select or create a flow to edit</p>
      </div>
    )
  }

  if (!selectedNode) {
    return (
      <div className="p-4 text-slate-500 text-sm">
        <h3 className="text-slate-300 font-medium mb-2">{currentFlow.name}</h3>
        <p>Select a node to edit its properties</p>
      </div>
    )
  }

  const typeDef = Object.values(FLOW_NODE_TYPES).find(t => t.type === selectedNode.type)

  return (
    <div className="flex flex-col h-full">
      <div className="p-3 border-b border-slate-700">
        <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wide">
          Node Properties
        </h2>
        <p className="text-xs mt-1" style={{ color: typeDef?.color }}>
          {typeDef?.label}
        </p>
      </div>

      <div className="flex-1 overflow-auto p-3 space-y-4">
        <div>
          <label className="block text-xs text-slate-400 mb-1">Node ID</label>
          <input
            type="text"
            value={selectedNode.id}
            readOnly
            className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded text-sm text-slate-300"
          />
        </div>

        <div>
          <label className="block text-xs text-slate-400 mb-1">Label</label>
          <input
            type="text"
            value={selectedNode.data.label}
            onChange={(e) => updateFlowNode(currentFlow.id, selectedNode.id, {
              data: { ...selectedNode.data, label: e.target.value }
            })}
            className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-sm text-white"
          />
        </div>

        <p className="text-xs text-slate-500">{typeDef?.description}</p>

        {/* Node-specific config would go here */}
      </div>
    </div>
  )
}

function PropertyInput({ label, value, onChange }) {
  const displayLabel = label.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase())

  if (typeof value === 'boolean') {
    return (
      <div className="flex items-center justify-between">
        <label className="text-sm text-slate-300">{displayLabel}</label>
        <input
          type="checkbox"
          checked={value}
          onChange={(e) => onChange(e.target.checked)}
          className="w-5 h-5"
        />
      </div>
    )
  }

  if (Array.isArray(value)) {
    return (
      <div>
        <label className="block text-xs text-slate-400 mb-1">{displayLabel}</label>
        <textarea
          value={value.join('\n')}
          onChange={(e) => onChange(e.target.value.split('\n'))}
          rows={3}
          className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-sm text-white resize-none"
          placeholder="One item per line"
        />
      </div>
    )
  }

  if (typeof value === 'number') {
    return (
      <div>
        <label className="block text-xs text-slate-400 mb-1">{displayLabel}</label>
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-sm text-white"
        />
      </div>
    )
  }

  // String select for known options
  if (label === 'variant') {
    return (
      <div>
        <label className="block text-xs text-slate-400 mb-1">{displayLabel}</label>
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-sm text-white"
        >
          <option value="primary">Primary</option>
          <option value="secondary">Secondary</option>
          <option value="outline">Outline</option>
        </select>
      </div>
    )
  }

  if (label === 'size') {
    return (
      <div>
        <label className="block text-xs text-slate-400 mb-1">{displayLabel}</label>
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-sm text-white"
        >
          <option value="small">Small</option>
          <option value="medium">Medium</option>
          <option value="large">Large</option>
        </select>
      </div>
    )
  }

  if (label === 'layout') {
    return (
      <div>
        <label className="block text-xs text-slate-400 mb-1">{displayLabel}</label>
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-sm text-white"
        >
          <option value="horizontal">Horizontal</option>
          <option value="vertical">Vertical</option>
        </select>
      </div>
    )
  }

  if (label === 'fontWeight') {
    return (
      <div>
        <label className="block text-xs text-slate-400 mb-1">{displayLabel}</label>
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-sm text-white"
        >
          <option value="normal">Normal</option>
          <option value="bold">Bold</option>
        </select>
      </div>
    )
  }

  return (
    <div>
      <label className="block text-xs text-slate-400 mb-1">{displayLabel}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-sm text-white"
      />
    </div>
  )
}

export default PropertiesPanel
