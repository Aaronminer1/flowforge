import React, { useRef, useCallback } from 'react'
import { useStore, useCurrentPageComponents, COMPONENT_TYPES } from '../store'

// Platform configurations - Operating System specific
const PLATFORM_FRAMES = {
  windows: {
    width: 1280,
    height: 800,
    label: '🪟 Windows',
    frameClass: 'rounded-lg',
    category: 'desktop',
    hasWindowControls: true,
    windowControlsStyle: 'windows' // minimize, maximize, close on right
  },
  macos: {
    width: 1280,
    height: 800,
    label: '🍎 macOS',
    frameClass: 'rounded-xl',
    category: 'desktop',
    hasWindowControls: true,
    windowControlsStyle: 'mac' // traffic lights on left
  },
  linux: {
    width: 1280,
    height: 800,
    label: '🐧 Linux',
    frameClass: 'rounded-lg',
    category: 'desktop',
    hasWindowControls: true,
    windowControlsStyle: 'linux' // varies, we'll use GNOME style
  },
  ios: {
    width: 393,
    height: 852,
    label: '📱 iOS',
    frameClass: 'rounded-[3rem]',
    category: 'mobile',
    hasNotch: true,
    hasDynamicIsland: true,
    hasHomeIndicator: true
  },
  android: {
    width: 393,
    height: 873,
    label: '🤖 Android',
    frameClass: 'rounded-[2rem]',
    category: 'mobile',
    hasNotch: false,
    hasPunchHole: true,
    hasNavBar: true
  }
}

function UICanvas() {
  const canvasRef = useRef(null)
  const dropZoneRef = useRef(null)
  const components = useCurrentPageComponents()
  const addComponent = useStore(s => s.addComponent)
  const updateComponent = useStore(s => s.updateComponent)
  const selectComponent = useStore(s => s.selectComponent)
  const selectedComponentId = useStore(s => s.selectedComponentId)
  const platform = useStore(s => s.project.platform || 'windows')
  const updateProject = useStore(s => s.updateProject)

  const platformConfig = PLATFORM_FRAMES[platform] || PLATFORM_FRAMES.windows

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    
    const typeKey = e.dataTransfer.getData('componentType')
    if (!typeKey || !dropZoneRef.current) return

    const rect = dropZoneRef.current.getBoundingClientRect()
    const position = {
      x: Math.max(0, e.clientX - rect.left - 60),
      y: Math.max(0, e.clientY - rect.top - 20)
    }

    addComponent(typeKey, position)
  }, [addComponent])

  const handleDragOver = (e) => {
    e.preventDefault()
    e.stopPropagation()
    e.dataTransfer.dropEffect = 'copy'
  }

  const handleCanvasClick = (e) => {
    if (e.target === dropZoneRef.current || e.target === canvasRef.current) {
      selectComponent(null)
    }
  }

  // Scale factor for large frames
  const maxWidth = 900
  const maxHeight = 650
  const scaleX = platformConfig.width > maxWidth ? maxWidth / platformConfig.width : 1
  const scaleY = platformConfig.height > maxHeight ? maxHeight / platformConfig.height : 1
  const scale = Math.min(scaleX, scaleY, 1)

  return (
    <div className="flex-1 flex flex-col bg-slate-950 overflow-hidden min-h-0">
      {/* Platform Selector */}
      <div className="h-14 bg-slate-900 border-b border-slate-700 flex items-center justify-center gap-1 px-4 shrink-0">
        {/* Desktop Platforms */}
        <div className="flex items-center gap-1 mr-2">
          <span className="text-slate-500 text-xs mr-1">Desktop:</span>
          {['windows', 'macos', 'linux'].map((key) => (
            <button
              key={key}
              onClick={() => updateProject({ platform: key })}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                platform === key
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              {PLATFORM_FRAMES[key].label}
            </button>
          ))}
        </div>
        <div className="w-px h-8 bg-slate-700 mx-2" />
        {/* Mobile Platforms */}
        <div className="flex items-center gap-1">
          <span className="text-slate-500 text-xs mr-1">Mobile:</span>
          {['ios', 'android'].map((key) => (
            <button
              key={key}
              onClick={() => updateProject({ platform: key })}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                platform === key
                  ? 'bg-green-600 text-white shadow-lg'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              {PLATFORM_FRAMES[key].label}
            </button>
          ))}
        </div>
      </div>

      {/* Canvas Area */}
      <div
        ref={canvasRef}
        onClick={handleCanvasClick}
        className="flex-1 relative overflow-auto flex items-start justify-center p-4 min-h-0"
        style={{
          backgroundImage: 'radial-gradient(circle, #334155 1px, transparent 1px)',
          backgroundSize: '20px 20px'
        }}
      >
        {/* Platform Frame */}
        <div 
          className={`bg-slate-800 shadow-2xl border-4 border-slate-600 ${platformConfig.frameClass} overflow-hidden flex flex-col shrink-0`}
          style={{
            width: platformConfig.width * scale,
            height: platformConfig.height * scale,
          }}
        >
          {/* Windows Title Bar */}
          {platformConfig.windowControlsStyle === 'windows' && (
            <div className="h-8 bg-slate-700 flex items-center shrink-0">
              <div className="flex-1 flex items-center px-3">
                <span className="text-xs text-slate-400">📁 My App</span>
              </div>
              <div className="flex">
                <button className="w-12 h-8 hover:bg-slate-600 text-slate-400 text-xs">─</button>
                <button className="w-12 h-8 hover:bg-slate-600 text-slate-400 text-xs">□</button>
                <button className="w-12 h-8 hover:bg-red-600 text-slate-400 hover:text-white text-xs">✕</button>
              </div>
            </div>
          )}

          {/* macOS Title Bar */}
          {platformConfig.windowControlsStyle === 'mac' && (
            <div className="h-7 bg-gradient-to-b from-slate-600 to-slate-700 flex items-center px-3 gap-2 shrink-0">
              <div className="w-3 h-3 rounded-full bg-red-500 border border-red-600" />
              <div className="w-3 h-3 rounded-full bg-yellow-500 border border-yellow-600" />
              <div className="w-3 h-3 rounded-full bg-green-500 border border-green-600" />
              <div className="flex-1 text-center text-xs text-slate-300 font-medium">My App</div>
            </div>
          )}

          {/* Linux (GNOME) Title Bar */}
          {platformConfig.windowControlsStyle === 'linux' && (
            <div className="h-9 bg-slate-800 flex items-center shrink-0 border-b border-slate-600">
              <div className="flex-1 flex items-center px-4">
                <span className="text-sm text-slate-300 font-medium">My App</span>
              </div>
              <div className="flex items-center gap-1 px-3">
                <button className="w-6 h-6 rounded-full hover:bg-slate-600 text-slate-400 text-xs flex items-center justify-center">−</button>
                <button className="w-6 h-6 rounded-full hover:bg-slate-600 text-slate-400 text-xs flex items-center justify-center">□</button>
                <button className="w-6 h-6 rounded-full hover:bg-red-600 text-slate-400 hover:text-white text-xs flex items-center justify-center">×</button>
              </div>
            </div>
          )}

          {/* iOS Status Bar & Dynamic Island */}
          {platformConfig.hasDynamicIsland && (
            <div className="h-12 bg-white flex items-start justify-center pt-2 shrink-0">
              <div className="w-28 h-7 bg-black rounded-full" />
            </div>
          )}

          {/* Android Status Bar & Punch Hole */}
          {platformConfig.hasPunchHole && (
            <div className="h-7 bg-white flex items-center justify-between px-4 shrink-0">
              <span className="text-xs text-slate-800 font-medium">12:00</span>
              <div className="flex items-center gap-1">
                <div className="w-4 h-4 bg-black rounded-full" />
              </div>
              <div className="flex items-center gap-1 text-xs text-slate-800">
                <span>📶</span><span>🔋</span>
              </div>
            </div>
          )}

          {/* Drop Zone - The actual canvas area */}
          <div 
            ref={dropZoneRef}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onClick={handleCanvasClick}
            className="flex-1 relative bg-white overflow-auto"
            style={{ minHeight: 0 }}
          >
            {components.map((comp) => (
              <CanvasComponent
                key={comp.id}
                component={comp}
                isSelected={comp.id === selectedComponentId}
                onSelect={() => selectComponent(comp.id)}
                onUpdate={(updates) => updateComponent(comp.id, updates)}
              />
            ))}
            
            {components.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center text-slate-400 pointer-events-none">
                <div className="text-center">
                  <p className="text-4xl mb-2">
                    {platform === 'windows' ? '🪟' : platform === 'macos' ? '🍎' : platform === 'linux' ? '🐧' : platform === 'ios' ? '📱' : '🤖'}
                  </p>
                  <p className="text-sm">Drag components here</p>
                  <p className="text-xs text-slate-500 mt-1">{platformConfig.width} × {platformConfig.height}</p>
                  <p className="text-xs text-slate-500">{PLATFORM_FRAMES[platform].label}</p>
                </div>
              </div>
            )}
          </div>

          {/* iOS Home Indicator */}
          {platformConfig.hasHomeIndicator && (
            <div className="h-8 bg-white flex items-center justify-center shrink-0">
              <div className="w-32 h-1 bg-slate-800 rounded-full" />
            </div>
          )}

          {/* Android Navigation Bar */}
          {platformConfig.hasNavBar && (
            <div className="h-12 bg-white flex items-center justify-center gap-16 shrink-0 border-t border-slate-200">
              <button className="text-lg text-slate-400">◁</button>
              <button className="w-4 h-4 border-2 border-slate-400 rounded-full"></button>
              <button className="text-lg text-slate-400">■</button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function CanvasComponent({ component, isSelected, onSelect, onUpdate }) {
  const handleMouseDown = (e) => {
    e.stopPropagation()
    onSelect()
    
    const startX = e.clientX
    const startY = e.clientY
    const startPosX = component.position.x
    const startPosY = component.position.y

    const handleMouseMove = (moveEvent) => {
      const deltaX = moveEvent.clientX - startX
      const deltaY = moveEvent.clientY - startY
      onUpdate({
        position: {
          x: Math.max(0, startPosX + deltaX),
          y: Math.max(0, startPosY + deltaY)
        }
      })
    }

    const handleMouseUp = () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
    }

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseup', handleMouseUp)
  }

  return (
    <div
      onMouseDown={handleMouseDown}
      onClick={(e) => { e.stopPropagation(); onSelect() }}
      className={`absolute cursor-move select-none ${isSelected ? 'ring-2 ring-blue-500 ring-offset-1' : 'hover:ring-2 hover:ring-blue-300'}`}
      style={{
        left: component.position.x,
        top: component.position.y,
        width: component.size.width,
        height: component.size.height,
        zIndex: isSelected ? 100 : 1
      }}
    >
      <ComponentPreview type={component.type} props={component.props} />
      {isSelected && (
        <div className="absolute -top-6 left-0 bg-blue-600 text-white text-xs px-2 py-0.5 rounded whitespace-nowrap z-50">
          {component.id}
        </div>
      )}
    </div>
  )
}

function ComponentPreview({ type, props }) {
  // Generic fallback for unknown types
  const renderDefault = () => (
    <div className="w-full h-full bg-slate-100 rounded-lg flex items-center justify-center text-slate-500 border border-slate-300 text-sm">
      {type}
    </div>
  )

  switch (type) {
    // ===== INPUTS =====
    case 'button':
      return (
        <button className={`w-full h-full rounded-lg font-medium text-sm shadow-sm ${
          props.variant === 'primary' ? 'bg-blue-600 text-white' : 
          props.variant === 'outline' ? 'bg-white border-2 border-blue-600 text-blue-600' :
          'bg-slate-200 text-slate-800'
        }`}>{props.text}</button>
      )
    case 'textbox':
      return (
        <div className="w-full h-full flex flex-col justify-center">
          {props.label && <label className="text-xs text-slate-600 mb-1 font-medium">{props.label}</label>}
          <input type="text" placeholder={props.placeholder} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white" readOnly />
        </div>
      )
    case 'textarea':
      return (
        <div className="w-full h-full flex flex-col">
          {props.label && <label className="text-xs text-slate-600 mb-1 font-medium">{props.label}</label>}
          <textarea placeholder={props.placeholder} className="flex-1 w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white resize-none" readOnly />
        </div>
      )
    case 'dropdown':
      return (
        <div className="w-full h-full flex flex-col justify-center">
          {props.label && <label className="text-xs text-slate-600 mb-1 font-medium">{props.label}</label>}
          <select className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white"><option>{props.placeholder}</option></select>
        </div>
      )
    case 'checkbox':
      return (
        <label className="flex items-center gap-2 text-sm text-slate-800">
          <input type="checkbox" checked={props.checked} readOnly className="w-4 h-4 rounded" />
          {props.label}
        </label>
      )
    case 'radio':
      return (
        <div className="flex flex-col gap-1">
          {props.label && <span className="text-xs text-slate-600 font-medium">{props.label}</span>}
          {props.options?.slice(0, 3).map((opt, i) => (
            <label key={i} className="flex items-center gap-2 text-sm text-slate-700">
              <input type="radio" name="radio" readOnly className="w-4 h-4" />
              {opt}
            </label>
          ))}
        </div>
      )
    case 'toggle':
      return (
        <label className="flex items-center justify-between text-sm text-slate-800 w-full">
          {props.label}
          <div className={`w-10 h-6 rounded-full relative ${props.enabled ? 'bg-blue-600' : 'bg-slate-300'}`}>
            <div className={`absolute w-4 h-4 bg-white rounded-full top-1 transition-all ${props.enabled ? 'right-1' : 'left-1'}`} />
          </div>
        </label>
      )
    case 'slider':
      return (
        <div className="w-full h-full flex flex-col justify-center">
          <div className="flex justify-between text-xs text-slate-600 mb-1">
            <span>{props.label}</span>
            {props.showValue && <span>{props.value}</span>}
          </div>
          <input type="range" min={props.min} max={props.max} value={props.value} className="w-full" readOnly />
        </div>
      )
    case 'datepicker':
      return (
        <div className="w-full h-full flex flex-col justify-center">
          {props.label && <label className="text-xs text-slate-600 mb-1 font-medium">{props.label}</label>}
          <div className="flex items-center px-3 py-2 border border-slate-300 rounded-lg bg-white">
            <span className="text-sm text-slate-400 flex-1">{props.placeholder}</span>
            <span>📅</span>
          </div>
        </div>
      )
    case 'timepicker':
      return (
        <div className="w-full h-full flex flex-col justify-center">
          {props.label && <label className="text-xs text-slate-600 mb-1 font-medium">{props.label}</label>}
          <div className="flex items-center px-3 py-2 border border-slate-300 rounded-lg bg-white">
            <span className="text-sm text-slate-400 flex-1">{props.placeholder}</span>
            <span>🕐</span>
          </div>
        </div>
      )
    case 'fileupload':
      return (
        <div className="w-full h-full flex flex-col justify-center">
          {props.label && <label className="text-xs text-slate-600 mb-1 font-medium">{props.label}</label>}
          <div className="border-2 border-dashed border-slate-300 rounded-lg p-3 text-center bg-slate-50">
            <span className="text-2xl">📁</span>
            <p className="text-xs text-slate-500 mt-1">Click or drag file</p>
          </div>
        </div>
      )
    case 'searchbox':
      return (
        <div className="w-full h-full flex items-center px-3 border border-slate-300 rounded-full bg-white">
          {props.showIcon && <span className="mr-2">🔍</span>}
          <input type="text" placeholder={props.placeholder} className="flex-1 text-sm bg-transparent outline-none" readOnly />
        </div>
      )

    // ===== DISPLAY =====
    case 'text':
      return <div className="text-slate-800" style={{ fontSize: props.fontSize, fontWeight: props.fontWeight }}>{props.content}</div>
    case 'heading':
      const HeadingTag = props.level || 'h1'
      const sizes = { h1: 'text-3xl', h2: 'text-2xl', h3: 'text-xl', h4: 'text-lg' }
      return <div className={`font-bold text-slate-800 ${sizes[props.level] || 'text-2xl'}`}>{props.content}</div>
    case 'label':
      return <span className="text-sm text-slate-600">{props.text}</span>
    case 'badge':
      const badgeColors = { primary: 'bg-blue-500', success: 'bg-green-500', warning: 'bg-yellow-500', error: 'bg-red-500' }
      return <span className={`px-2 py-1 rounded-full text-xs text-white ${badgeColors[props.variant] || 'bg-blue-500'}`}>{props.text}</span>
    case 'icon':
      return <span style={{ fontSize: props.size }}>{props.icon}</span>
    case 'avatar':
      return (
        <div className="w-full h-full rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-medium border-2 border-slate-300">
          {props.src ? <img src={props.src} className="w-full h-full rounded-full object-cover" /> : props.initials}
        </div>
      )
    case 'image':
      return (
        <div className="w-full h-full bg-slate-100 rounded-lg flex items-center justify-center text-slate-400 border-2 border-dashed border-slate-300">
          {props.src ? <img src={props.src} alt={props.alt} className="w-full h-full object-cover rounded-lg" /> : <span className="text-3xl">🖼️</span>}
        </div>
      )
    case 'video':
      return (
        <div className="w-full h-full bg-slate-900 rounded-lg flex items-center justify-center text-white">
          <span className="text-4xl">▶️</span>
        </div>
      )
    case 'divider':
      return props.orientation === 'vertical' 
        ? <div className="w-px h-full bg-slate-300" />
        : <div className="w-full h-px bg-slate-300" />
    case 'spacer':
      return <div className="w-full h-full bg-slate-50 border border-dashed border-slate-200 flex items-center justify-center text-slate-300 text-xs">spacer</div>
    case 'progressbar':
      return (
        <div className="w-full h-full flex flex-col justify-center">
          {props.showLabel && <span className="text-xs text-slate-600 mb-1">{props.value}%</span>}
          <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
            <div className="h-full bg-blue-600 rounded-full" style={{ width: `${props.value}%` }} />
          </div>
        </div>
      )
    case 'spinner':
      return (
        <div className="w-full h-full flex flex-col items-center justify-center text-slate-400">
          <div className="text-2xl animate-spin">⏳</div>
          {props.label && <span className="text-xs mt-1">{props.label}</span>}
        </div>
      )

    // ===== LAYOUT =====
    case 'card':
      return (
        <div className="w-full h-full bg-white rounded-xl shadow-md p-4 border border-slate-200">
          <h3 className="font-semibold text-slate-800 mb-2">{props.title}</h3>
          <p className="text-sm text-slate-600">{props.content}</p>
        </div>
      )
    case 'container':
      return <div className="w-full h-full border-2 border-dashed border-slate-300 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 text-xs">Container</div>
    case 'row':
      return <div className="w-full h-full border-2 border-dashed border-blue-300 rounded bg-blue-50 flex items-center justify-center gap-2 px-2 text-blue-400 text-xs">↔ Row</div>
    case 'column':
      return <div className="w-full h-full border-2 border-dashed border-green-300 rounded bg-green-50 flex flex-col items-center justify-center text-green-400 text-xs">↕ Column</div>
    case 'grid':
      return (
        <div className="w-full h-full grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg">
          {[...Array(6)].map((_, i) => <div key={i} className="bg-white rounded border border-slate-200" />)}
        </div>
      )
    case 'accordion':
      return (
        <div className="w-full h-full bg-white rounded-lg border border-slate-200 overflow-hidden">
          {props.items?.slice(0, 2).map((item, i) => (
            <div key={i} className="border-b border-slate-200 last:border-0">
              <div className="px-3 py-2 bg-slate-50 flex justify-between items-center text-sm font-medium">{item.title} <span>▼</span></div>
            </div>
          ))}
        </div>
      )
    case 'tabs':
      return (
        <div className="w-full h-full flex flex-col bg-white rounded-lg border border-slate-200 overflow-hidden">
          <div className="flex border-b border-slate-200">
            {props.tabs?.map((tab, i) => (
              <div key={i} className={`px-3 py-2 text-sm ${i === props.activeTab ? 'border-b-2 border-blue-500 text-blue-600' : 'text-slate-500'}`}>{tab}</div>
            ))}
          </div>
          <div className="flex-1 p-2 text-slate-400 text-xs">Tab content</div>
        </div>
      )
    case 'modal':
      return <button className="w-full h-full bg-slate-600 hover:bg-slate-700 text-white rounded-lg text-sm font-medium shadow-sm">{props.triggerText}</button>

    // ===== DATA =====
    case 'table':
      return (
        <div className="w-full h-full bg-white border border-slate-300 rounded-lg overflow-hidden">
          <div className="grid bg-slate-100 border-b border-slate-300" style={{ gridTemplateColumns: `repeat(${props.columns?.length || 3}, 1fr)` }}>
            {props.columns?.map((col, i) => <div key={i} className="px-2 py-2 text-xs font-semibold text-slate-600 border-r border-slate-300 last:border-r-0">{col}</div>)}
          </div>
          <div className="text-xs text-slate-400 p-2 text-center">Data rows...</div>
        </div>
      )
    case 'list':
      return (
        <div className={`w-full h-full flex ${props.layout === 'horizontal' ? 'flex-row gap-2 overflow-x-auto' : 'flex-col gap-1 overflow-y-auto'}`}>
          {props.items?.slice(0, 3).map((item, i) => <div key={i} className="bg-white px-3 py-2 rounded-lg border border-slate-200 text-sm text-slate-700 shadow-sm shrink-0">{item}</div>)}
        </div>
      )
    case 'datagrid':
      return (
        <div className="w-full h-full bg-white border border-slate-300 rounded-lg overflow-hidden flex flex-col">
          <div className="flex border-b border-slate-300 bg-slate-100">
            {props.columns?.map((col, i) => <div key={i} className="flex-1 px-2 py-2 text-xs font-semibold text-slate-600 border-r border-slate-200 last:border-r-0">{col}</div>)}
          </div>
          <div className="flex-1 flex items-center justify-center text-xs text-slate-400">Sortable data grid</div>
        </div>
      )
    case 'chart':
      return (
        <div className="w-full h-full bg-white rounded-lg border border-slate-200 p-3 flex flex-col">
          <span className="text-sm font-medium text-slate-700 mb-2">{props.title}</span>
          <div className="flex-1 flex items-end justify-around gap-1">
            {[60, 80, 40, 90, 50].map((h, i) => <div key={i} className="flex-1 bg-blue-500 rounded-t" style={{ height: `${h}%` }} />)}
          </div>
        </div>
      )
    case 'calendar':
      return (
        <div className="w-full h-full bg-white rounded-lg border border-slate-200 p-2">
          <div className="text-sm font-medium text-center mb-2">February 2026</div>
          <div className="grid grid-cols-7 gap-1 text-xs text-center">
            {['S','M','T','W','T','F','S'].map((d, i) => <div key={i} className="text-slate-400">{d}</div>)}
            {[...Array(28)].map((_, i) => <div key={i} className="p-1 hover:bg-blue-50 rounded">{i + 1}</div>)}
          </div>
        </div>
      )

    // ===== NAVIGATION =====
    case 'nav':
      return (
        <nav className={`w-full h-full flex items-center bg-white border border-slate-200 rounded-lg px-2 shadow-sm ${props.layout === 'horizontal' ? 'justify-around' : 'flex-col justify-center gap-1'}`}>
          {props.items?.map((item, i) => <a key={i} className="text-sm text-blue-600 px-2 py-1 hover:underline cursor-pointer">{item}</a>)}
        </nav>
      )
    case 'sidebar':
      return (
        <div className="w-full h-full bg-slate-800 text-white rounded-lg p-2 flex flex-col gap-1">
          {props.items?.map((item, i) => <div key={i} className="px-3 py-2 rounded hover:bg-slate-700 text-sm cursor-pointer">{item}</div>)}
        </div>
      )
    case 'breadcrumb':
      return (
        <div className="flex items-center gap-2 text-sm">
          {props.items?.map((item, i) => (
            <React.Fragment key={i}>
              {i > 0 && <span className="text-slate-400">/</span>}
              <span className={i === props.items.length - 1 ? 'text-slate-800' : 'text-blue-600 hover:underline cursor-pointer'}>{item}</span>
            </React.Fragment>
          ))}
        </div>
      )
    case 'link':
      return <a className="text-blue-600 hover:underline text-sm cursor-pointer">{props.text}</a>
    case 'pagination':
      return (
        <div className="flex items-center gap-1">
          <button className="px-2 py-1 rounded bg-slate-200 text-sm">←</button>
          {[1, 2, 3].map(n => <button key={n} className={`px-2 py-1 rounded text-sm ${n === props.currentPage ? 'bg-blue-600 text-white' : 'bg-slate-100'}`}>{n}</button>)}
          <span className="text-slate-400">...</span>
          <button className="px-2 py-1 rounded bg-slate-200 text-sm">→</button>
        </div>
      )
    case 'stepper':
      return (
        <div className="flex items-center w-full">
          {props.steps?.map((step, i) => (
            <React.Fragment key={i}>
              <div className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium ${i < props.currentStep ? 'bg-blue-600 text-white' : i === props.currentStep ? 'border-2 border-blue-600 text-blue-600' : 'bg-slate-200 text-slate-500'}`}>{i + 1}</div>
              {i < props.steps.length - 1 && <div className={`flex-1 h-1 mx-1 ${i < props.currentStep ? 'bg-blue-600' : 'bg-slate-200'}`} />}
            </React.Fragment>
          ))}
        </div>
      )

    // ===== FORMS =====
    case 'form':
      return (
        <div className="w-full h-full bg-white rounded-xl p-4 border border-slate-200 shadow-sm flex flex-col">
          <div className="flex-1 text-slate-400 text-sm mb-4 border-2 border-dashed border-slate-200 rounded-lg flex items-center justify-center">Form fields</div>
          <button className="w-full py-2 bg-blue-600 text-white rounded-lg text-sm font-medium">{props.submitText}</button>
        </div>
      )
    case 'loginform':
      return (
        <div className="w-full h-full bg-white rounded-xl p-4 border border-slate-200 shadow-lg flex flex-col gap-3">
          <h3 className="text-lg font-semibold text-center">Login</h3>
          <input placeholder="Email" className="px-3 py-2 border rounded-lg text-sm" readOnly />
          <input placeholder="Password" type="password" className="px-3 py-2 border rounded-lg text-sm" readOnly />
          {props.showRemember && <label className="flex items-center gap-2 text-xs"><input type="checkbox" /> Remember me</label>}
          <button className="w-full py-2 bg-blue-600 text-white rounded-lg text-sm font-medium">Sign In</button>
          {props.showForgot && <a className="text-xs text-blue-600 text-center">Forgot password?</a>}
        </div>
      )
    case 'signupform':
      return (
        <div className="w-full h-full bg-white rounded-xl p-4 border border-slate-200 shadow-lg flex flex-col gap-3">
          <h3 className="text-lg font-semibold text-center">Sign Up</h3>
          <input placeholder="Name" className="px-3 py-2 border rounded-lg text-sm" readOnly />
          <input placeholder="Email" className="px-3 py-2 border rounded-lg text-sm" readOnly />
          <input placeholder="Password" type="password" className="px-3 py-2 border rounded-lg text-sm" readOnly />
          <button className="w-full py-2 bg-blue-600 text-white rounded-lg text-sm font-medium">Create Account</button>
        </div>
      )
    case 'contactform':
      return (
        <div className="w-full h-full bg-white rounded-xl p-4 border border-slate-200 shadow-sm flex flex-col gap-3">
          <h3 className="text-lg font-semibold">Contact Us</h3>
          <input placeholder="Name" className="px-3 py-2 border rounded-lg text-sm" readOnly />
          <input placeholder="Email" className="px-3 py-2 border rounded-lg text-sm" readOnly />
          <textarea placeholder="Message" className="flex-1 px-3 py-2 border rounded-lg text-sm resize-none" readOnly />
          <button className="w-full py-2 bg-blue-600 text-white rounded-lg text-sm font-medium">Send</button>
        </div>
      )

    // ===== FEEDBACK =====
    case 'alert':
      const alertColors = { info: 'bg-blue-50 border-blue-500 text-blue-800', success: 'bg-green-50 border-green-500 text-green-800', warning: 'bg-yellow-50 border-yellow-500 text-yellow-800', error: 'bg-red-50 border-red-500 text-red-800' }
      return (
        <div className={`w-full h-full flex items-center px-4 border-l-4 rounded ${alertColors[props.type] || alertColors.info}`}>
          <span className="text-sm flex-1">{props.message}</span>
          {props.dismissible && <button className="ml-2">×</button>}
        </div>
      )
    case 'toast':
      return (
        <div className="w-full h-full bg-slate-800 text-white rounded-lg px-4 py-3 flex items-center shadow-lg">
          <span className="text-sm flex-1">{props.message}</span>
          <span className="text-lg ml-2">{props.type === 'success' ? '✓' : 'ℹ'}</span>
        </div>
      )
    case 'tooltip':
      return (
        <div className="w-full h-full bg-slate-800 text-white rounded px-2 py-1 text-xs flex items-center justify-center">
          {props.text}
        </div>
      )
    case 'skeleton':
      return (
        <div className="w-full h-full flex flex-col gap-2">
          {[...Array(props.lines || 3)].map((_, i) => (
            <div key={i} className="h-4 bg-slate-200 rounded animate-pulse" style={{ width: `${100 - i * 15}%` }} />
          ))}
        </div>
      )

    // ===== MOBILE =====
    case 'bottomnav':
      return (
        <div className="w-full h-full bg-white border-t border-slate-200 flex items-center justify-around">
          {props.items?.map((item, i) => (
            <div key={i} className="flex flex-col items-center text-slate-600">
              <span className="text-xl">{item.icon}</span>
              <span className="text-xs">{item.label}</span>
            </div>
          ))}
        </div>
      )
    case 'floatingbutton':
      return (
        <div className="w-full h-full bg-blue-600 rounded-full flex items-center justify-center text-white text-2xl shadow-lg">
          {props.icon}
        </div>
      )
    case 'pulltorefresh':
      return (
        <div className="w-full h-full flex items-center justify-center text-slate-400 text-sm border-b border-slate-200">
          ↓ {props.text}
        </div>
      )
    case 'swipeactions':
      return (
        <div className="w-full h-full flex">
          <div className="w-16 bg-blue-500 flex items-center justify-center text-white text-xs">{props.leftAction}</div>
          <div className="flex-1 bg-white border-y border-slate-200 flex items-center px-3 text-sm">Swipe me</div>
          <div className="w-16 bg-red-500 flex items-center justify-center text-white text-xs">{props.rightAction}</div>
        </div>
      )
    case 'actionsheet':
      return <button className="w-full h-full bg-slate-100 border border-slate-300 rounded-lg text-sm font-medium">{props.triggerText}</button>

    // ===== DESKTOP =====
    case 'menubar':
      return (
        <div className="w-full h-full bg-slate-100 flex items-center gap-4 px-2 border-b border-slate-300">
          {props.menus?.map((menu, i) => <span key={i} className="text-sm text-slate-700 hover:bg-slate-200 px-2 py-1 rounded cursor-pointer">{menu.label}</span>)}
        </div>
      )
    case 'toolbar':
      return (
        <div className="w-full h-full bg-slate-100 flex items-center gap-1 px-2 border-b border-slate-300">
          {props.items?.map((item, i) => <button key={i} className="px-3 py-1 text-sm bg-white border border-slate-300 rounded hover:bg-slate-50">{item}</button>)}
        </div>
      )
    case 'statusbar':
      return (
        <div className="w-full h-full bg-slate-200 flex items-center justify-between px-3 text-xs text-slate-600 border-t border-slate-300">
          {props.items?.map((item, i) => <span key={i}>{item}</span>)}
        </div>
      )
    case 'treeview':
      return (
        <div className="w-full h-full bg-white border border-slate-200 rounded p-2 text-sm">
          <div className="flex items-center gap-1"><span>▼</span> Root</div>
          <div className="ml-4 flex items-center gap-1 text-slate-600"><span>▶</span> Child 1</div>
          <div className="ml-4 flex items-center gap-1 text-slate-600"><span>▶</span> Child 2</div>
        </div>
      )
    case 'splitview':
      return (
        <div className={`w-full h-full flex ${props.orientation === 'vertical' ? 'flex-col' : ''} border border-slate-300 rounded overflow-hidden`}>
          <div className="flex-1 bg-white flex items-center justify-center text-slate-400 text-xs">Panel 1</div>
          <div className={`${props.orientation === 'vertical' ? 'h-1 w-full' : 'w-1 h-full'} bg-slate-300 cursor-col-resize`} />
          <div className="flex-1 bg-white flex items-center justify-center text-slate-400 text-xs">Panel 2</div>
        </div>
      )
    case 'contextmenu':
      return <button className="w-full h-full bg-slate-100 border border-slate-300 rounded text-sm">Right-click</button>

    // ===== WEB =====
    case 'header':
      return (
        <div className="w-full h-full bg-white border-b border-slate-200 flex items-center justify-between px-4">
          <span className="font-bold text-lg">{props.title}</span>
          <nav className="flex gap-4 text-sm text-slate-600">Home About Contact</nav>
        </div>
      )
    case 'footer':
      return (
        <div className="w-full h-full bg-slate-800 text-white flex flex-col items-center justify-center p-4">
          <div className="flex gap-4 text-sm mb-2">{props.links?.map((l, i) => <a key={i} className="hover:underline cursor-pointer">{l}</a>)}</div>
          <span className="text-xs text-slate-400">{props.copyright}</span>
        </div>
      )
    case 'hero':
      return (
        <div className="w-full h-full bg-gradient-to-r from-blue-600 to-purple-600 text-white flex flex-col items-center justify-center p-6 rounded-lg">
          <h1 className="text-2xl font-bold mb-2">{props.title}</h1>
          <p className="text-sm opacity-80 mb-4">{props.subtitle}</p>
          <button className="px-4 py-2 bg-white text-blue-600 rounded-lg font-medium text-sm">{props.ctaText}</button>
        </div>
      )
    case 'testimonial':
      return (
        <div className="w-full h-full bg-white rounded-xl p-4 border border-slate-200 shadow-sm flex flex-col">
          <p className="text-sm text-slate-600 italic flex-1">"{props.quote}"</p>
          <div className="mt-3">
            <p className="font-medium text-slate-800">{props.author}</p>
            <p className="text-xs text-slate-500">{props.role}</p>
          </div>
        </div>
      )
    case 'pricing':
      return (
        <div className="w-full h-full bg-white rounded-xl p-4 border border-slate-200 shadow-lg flex flex-col">
          <h3 className="font-bold text-lg">{props.plan}</h3>
          <div className="my-2"><span className="text-3xl font-bold">{props.price}</span><span className="text-slate-500">/{props.period}</span></div>
          <ul className="flex-1 text-sm text-slate-600">{props.features?.map((f, i) => <li key={i} className="flex items-center gap-1">✓ {f}</li>)}</ul>
          <button className="w-full py-2 bg-blue-600 text-white rounded-lg mt-3">Choose Plan</button>
        </div>
      )
    case 'socialmedia':
      return (
        <div className="w-full h-full flex items-center gap-3">
          {props.platforms?.map((p, i) => <div key={i} className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center text-sm">📱</div>)}
        </div>
      )
    case 'cookiebanner':
      return (
        <div className="w-full h-full bg-slate-800 text-white rounded-lg px-4 py-3 flex items-center">
          <span className="text-sm flex-1">{props.message}</span>
          <button className="px-3 py-1 bg-blue-600 rounded text-sm ml-2">{props.acceptText}</button>
          <button className="px-3 py-1 bg-slate-600 rounded text-sm ml-2">{props.declineText}</button>
        </div>
      )

    default:
      return renderDefault()
  }
}

export default UICanvas