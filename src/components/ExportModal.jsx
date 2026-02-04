import React, { useState } from 'react'
import { useStore } from '../store'

function ExportModal({ onClose }) {
  const exportSpec = useStore(s => s.exportSpec)
  const [copied, setCopied] = useState(false)
  
  const spec = exportSpec()
  const specJson = JSON.stringify(spec, null, 2)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(specJson)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDownload = () => {
    const blob = new Blob([specJson], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${spec.project.name.toLowerCase().replace(/\s+/g, '-')}-spec.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
      <div className="bg-slate-800 rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-700">
          <h2 className="text-xl font-bold text-white">📤 Export Spec</h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white text-2xl leading-none"
          >
            ×
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-4">
          <div className="mb-4 p-4 bg-blue-500/20 border border-blue-500/50 rounded-lg">
            <p className="text-blue-200 text-sm">
              <strong>💡 How to use:</strong> Copy this JSON spec and paste it into Claude Code, 
              Cursor, or any AI coding agent along with the prompt template below.
            </p>
          </div>

          {/* Prompt Template */}
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-slate-300 mb-2">Prompt for AI Agent:</h3>
            <div className="bg-slate-900 rounded-lg p-4 text-sm text-slate-300 font-mono">
              <p className="text-green-400">// Paste this prompt along with the spec</p>
              <br />
              <p>Build an application from this FlowForge spec. Follow these rules:</p>
              <br />
              <p>1. Analyze the entire spec before writing any code</p>
              <p>2. Create all pages defined in the spec</p>
              <p>3. Implement every component with exact positioning and properties</p>
              <p>4. Build all flows with proper event handling and data flow</p>
              <p>5. Use the specified platform, database, and auth providers</p>
              <p>6. Add proper error handling for all user interactions</p>
              <p>7. Make the UI responsive and accessible</p>
              <br />
              <p className="text-yellow-400">// Then paste your spec JSON below</p>
            </div>
          </div>

          {/* JSON Output */}
          <div>
            <h3 className="text-sm font-semibold text-slate-300 mb-2">Application Spec (JSON):</h3>
            <pre className="bg-slate-900 rounded-lg p-4 text-sm text-green-400 overflow-auto max-h-80 font-mono">
              {specJson}
            </pre>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-4 border-t border-slate-700">
          <button
            onClick={handleDownload}
            className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-medium"
          >
            📁 Download JSON
          </button>
          <button
            onClick={handleCopy}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              copied
                ? 'bg-green-600 text-white'
                : 'bg-blue-600 hover:bg-blue-500 text-white'
            }`}
          >
            {copied ? '✓ Copied!' : '📋 Copy to Clipboard'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ExportModal
