import React from 'react'
import { useStore } from '../store'

function ProjectSettings() {
  const project = useStore(s => s.project)
  const updateProject = useStore(s => s.updateProject)

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">⚙️ Project Settings</h2>
        <p className="text-slate-400">Configure your app's infrastructure</p>
      </div>

      {/* Project Name */}
      <div className="bg-slate-800 rounded-xl p-6 space-y-4">
        <h3 className="text-lg font-semibold text-white">General</h3>
        <div>
          <label className="block text-sm text-slate-400 mb-2">Project Name</label>
          <input
            type="text"
            value={project.name}
            onChange={(e) => updateProject({ name: e.target.value })}
            className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:border-blue-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Platform */}
      <div className="bg-slate-800 rounded-xl p-6 space-y-4">
        <h3 className="text-lg font-semibold text-white">Platform</h3>
        <p className="text-sm text-slate-400">Where will your app run?</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { value: 'web', label: 'Web', icon: '🌐' },
            { value: 'windows', label: 'Windows', icon: '🪟' },
            { value: 'mac', label: 'Mac', icon: '🍎' },
            { value: 'linux', label: 'Linux', icon: '🐧' }
          ].map(opt => (
            <button
              key={opt.value}
              onClick={() => updateProject({ platform: opt.value })}
              className={`p-4 rounded-lg border-2 text-center transition-colors ${
                project.platform === opt.value
                  ? 'border-blue-500 bg-blue-500/20 text-white'
                  : 'border-slate-600 text-slate-400 hover:border-slate-500'
              }`}
            >
              <div className="text-2xl mb-1">{opt.icon}</div>
              <div className="text-sm font-medium">{opt.label}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Database */}
      <div className="bg-slate-800 rounded-xl p-6 space-y-4">
        <h3 className="text-lg font-semibold text-white">Database</h3>
        <p className="text-sm text-slate-400">How will you store data?</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { value: 'none', label: 'None', icon: '❌' },
            { value: 'sqlite', label: 'SQLite', icon: '📁' },
            { value: 'postgres', label: 'Postgres', icon: '🐘' },
            { value: 'supabase', label: 'Supabase', icon: '⚡' }
          ].map(opt => (
            <button
              key={opt.value}
              onClick={() => updateProject({ database: opt.value })}
              className={`p-4 rounded-lg border-2 text-center transition-colors ${
                project.database === opt.value
                  ? 'border-purple-500 bg-purple-500/20 text-white'
                  : 'border-slate-600 text-slate-400 hover:border-slate-500'
              }`}
            >
              <div className="text-2xl mb-1">{opt.icon}</div>
              <div className="text-sm font-medium">{opt.label}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Authentication */}
      <div className="bg-slate-800 rounded-xl p-6 space-y-4">
        <h3 className="text-lg font-semibold text-white">Authentication</h3>
        <p className="text-sm text-slate-400">How do users log in?</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { value: 'none', label: 'None', icon: '👤' },
            { value: 'email', label: 'Email/Pass', icon: '📧' },
            { value: 'google', label: 'Google', icon: '🔵' },
            { value: 'magic', label: 'Magic Link', icon: '✨' }
          ].map(opt => (
            <button
              key={opt.value}
              onClick={() => updateProject({ auth: opt.value })}
              className={`p-4 rounded-lg border-2 text-center transition-colors ${
                project.auth === opt.value
                  ? 'border-green-500 bg-green-500/20 text-white'
                  : 'border-slate-600 text-slate-400 hover:border-slate-500'
              }`}
            >
              <div className="text-2xl mb-1">{opt.icon}</div>
              <div className="text-sm font-medium">{opt.label}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Payments */}
      <div className="bg-slate-800 rounded-xl p-6 space-y-4">
        <h3 className="text-lg font-semibold text-white">Payments</h3>
        <p className="text-sm text-slate-400">Accept payments?</p>
        <div className="grid grid-cols-3 gap-3">
          {[
            { value: 'none', label: 'None', icon: '❌' },
            { value: 'stripe', label: 'Stripe', icon: '💳' },
            { value: 'lemon', label: 'LemonSqueezy', icon: '🍋' }
          ].map(opt => (
            <button
              key={opt.value}
              onClick={() => updateProject({ payments: opt.value })}
              className={`p-4 rounded-lg border-2 text-center transition-colors ${
                project.payments === opt.value
                  ? 'border-yellow-500 bg-yellow-500/20 text-white'
                  : 'border-slate-600 text-slate-400 hover:border-slate-500'
              }`}
            >
              <div className="text-2xl mb-1">{opt.icon}</div>
              <div className="text-sm font-medium">{opt.label}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ProjectSettings
