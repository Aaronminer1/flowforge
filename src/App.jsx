import React, { useState } from 'react'
import { useStore } from './store'
import UICanvas from './components/UICanvas'
import FlowBuilder from './components/FlowBuilder'
import ComponentPalette from './components/ComponentPalette'
import PropertiesPanel from './components/PropertiesPanel'
import PageTabs from './components/PageTabs'
import FlowPalette from './components/FlowPalette'
import ProjectSettings from './components/ProjectSettings'
import ExportModal from './components/ExportModal'

function App() {
  const viewMode = useStore(s => s.viewMode)
  const setViewMode = useStore(s => s.setViewMode)
  const projectName = useStore(s => s.project.name)
  const [showExport, setShowExport] = useState(false)

  return (
    <div className="h-screen w-screen flex flex-col bg-slate-900 overflow-hidden">
      {/* Header */}
      <header className="h-14 bg-slate-800 border-b border-slate-700 flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold text-white">⚡ FlowForge</h1>
          <span className="text-slate-400">|</span>
          <span className="text-slate-300">{projectName}</span>
        </div>

        {/* View Mode Tabs */}
        <div className="flex bg-slate-700 rounded-lg p-1">
          <button
            onClick={() => setViewMode('canvas')}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
              viewMode === 'canvas'
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            🎨 UI Canvas
          </button>
          <button
            onClick={() => setViewMode('flow')}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
              viewMode === 'flow'
                ? 'bg-purple-600 text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            🔀 Flow Builder
          </button>
          <button
            onClick={() => setViewMode('settings')}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
              viewMode === 'settings'
                ? 'bg-emerald-600 text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            ⚙️ Settings
          </button>
        </div>

        <button
          onClick={() => setShowExport(true)}
          className="px-4 py-2 bg-green-600 hover:bg-green-500 text-white rounded-lg font-medium text-sm transition-colors"
        >
          📤 Export Spec
        </button>
      </header>

      {/* Main Content - Fixed layout with flex */}
      <div className="flex-1 flex min-h-0 min-w-0 overflow-hidden">
        {viewMode === 'canvas' && (
          <>
            {/* Left Sidebar - Component Palette */}
            <aside className="w-56 shrink-0 bg-slate-800 border-r border-slate-700 flex flex-col overflow-hidden">
              <ComponentPalette />
            </aside>

            {/* Center - Canvas */}
            <main className="flex-1 min-w-0 flex flex-col overflow-hidden">
              <PageTabs />
              <UICanvas />
            </main>

            {/* Right Sidebar - Properties */}
            <aside className="w-72 shrink-0 bg-slate-800 border-l border-slate-700 flex flex-col overflow-hidden">
              <PropertiesPanel />
            </aside>
          </>
        )}

        {viewMode === 'flow' && (
          <>
            {/* Left Sidebar - Flow Nodes Palette */}
            <aside className="w-56 shrink-0 bg-slate-800 border-r border-slate-700 flex flex-col overflow-hidden">
              <FlowPalette />
            </aside>

            {/* Center - Flow Builder */}
            <main className="flex-1 min-w-0 overflow-hidden">
              <FlowBuilder />
            </main>

            {/* Right Sidebar - Node Properties */}
            <aside className="w-72 shrink-0 bg-slate-800 border-l border-slate-700 flex flex-col overflow-hidden">
              <PropertiesPanel isFlowMode />
            </aside>
          </>
        )}

        {viewMode === 'settings' && (
          <main className="flex-1 p-6 overflow-auto">
            <ProjectSettings />
          </main>
        )}
      </div>

      {/* Export Modal */}
      {showExport && <ExportModal onClose={() => setShowExport(false)} />}
    </div>
  )
}

export default App