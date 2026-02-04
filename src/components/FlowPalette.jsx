import React from 'react'
import { FLOW_NODE_TYPES } from '../store'

function FlowPalette() {
  const handleDragStart = (e, typeKey) => {
    e.dataTransfer.setData('flowNodeType', typeKey)
    e.dataTransfer.effectAllowed = 'copy'
  }

  return (
    <div className="flex flex-col h-full">
      <div className="p-3 border-b border-slate-700">
        <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wide">
          Flow Nodes
        </h2>
        <p className="text-xs text-slate-500 mt-1">Drag onto flow canvas</p>
      </div>
      
      <div className="flex-1 overflow-auto p-2 space-y-2">
        {Object.entries(FLOW_NODE_TYPES).map(([key, node]) => (
          <div
            key={key}
            draggable
            onDragStart={(e) => handleDragStart(e, key)}
            className="flex items-center gap-3 p-3 bg-slate-700 hover:bg-slate-600 rounded-lg cursor-grab active:cursor-grabbing transition-colors border border-slate-600 hover:border-slate-500"
          >
            <div 
              className="w-3 h-3 rounded-full flex-shrink-0"
              style={{ backgroundColor: node.color }}
            />
            <div className="flex-1 min-w-0">
              <div className="text-sm text-slate-200 font-medium">{node.label}</div>
              <div className="text-xs text-slate-400 truncate">{node.description}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default FlowPalette
