import React, { useCallback, useRef } from 'react'
import ReactFlow, {
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  MarkerType
} from 'reactflow'
import 'reactflow/dist/style.css'
import { useStore, useCurrentFlow, FLOW_NODE_TYPES } from '../store'

// Custom node component
function FlowNode({ data, selected }) {
  const typeDef = Object.values(FLOW_NODE_TYPES).find(t => t.type === data.nodeType)
  
  return (
    <div 
      className={`px-4 py-3 rounded-lg border-2 min-w-[150px] ${
        selected ? 'border-white' : 'border-transparent'
      }`}
      style={{ 
        backgroundColor: typeDef?.color || '#64748b',
        boxShadow: '0 4px 6px rgba(0,0,0,0.3)'
      }}
    >
      <div className="text-white font-medium text-sm">{data.label}</div>
      {data.description && (
        <div className="text-white/70 text-xs mt-1">{data.description}</div>
      )}
    </div>
  )
}

const nodeTypes = {
  flowNode: FlowNode
}

function FlowBuilder() {
  const reactFlowWrapper = useRef(null)
  const flows = useStore(s => s.flows)
  const currentFlowId = useStore(s => s.currentFlowId)
  const setCurrentFlow = useStore(s => s.setCurrentFlow)
  const addFlow = useStore(s => s.addFlow)
  const addFlowNode = useStore(s => s.addFlowNode)
  const addFlowEdge = useStore(s => s.addFlowEdge)
  const updateFlow = useStore(s => s.updateFlow)
  const selectFlowNode = (nodeId) => useStore.setState({ selectedFlowNodeId: nodeId })

  const currentFlow = useCurrentFlow()

  // Convert store nodes to ReactFlow format
  const rfNodes = currentFlow?.nodes.map(n => ({
    id: n.id,
    type: 'flowNode',
    position: n.position,
    data: { ...n.data, nodeType: n.type },
    selected: false
  })) || []

  const rfEdges = currentFlow?.edges.map(e => ({
    id: e.id,
    source: e.source,
    target: e.target,
    sourceHandle: e.sourceHandle,
    targetHandle: e.targetHandle,
    markerEnd: { type: MarkerType.ArrowClosed, color: '#64748b' },
    style: { stroke: '#64748b', strokeWidth: 2 }
  })) || []

  const onNodesChange = useCallback((changes) => {
    if (!currentFlow) return
    
    // Handle position changes
    changes.forEach(change => {
      if (change.type === 'position' && change.position) {
        const node = currentFlow.nodes.find(n => n.id === change.id)
        if (node) {
          useStore.getState().updateFlowNode(currentFlow.id, change.id, {
            position: change.position
          })
        }
      }
      if (change.type === 'select') {
        selectFlowNode(change.selected ? change.id : null)
      }
    })
  }, [currentFlow])

  const onConnect = useCallback((params) => {
    if (!currentFlow) return
    addFlowEdge(currentFlow.id, params)
  }, [currentFlow, addFlowEdge])

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    if (!currentFlow || !reactFlowWrapper.current) return

    const typeKey = e.dataTransfer.getData('flowNodeType')
    if (!typeKey) return

    const bounds = reactFlowWrapper.current.getBoundingClientRect()
    const position = {
      x: e.clientX - bounds.left - 75,
      y: e.clientY - bounds.top - 25
    }

    addFlowNode(currentFlow.id, typeKey, position)
  }, [currentFlow, addFlowNode])

  const handleDragOver = (e) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'copy'
  }

  const handleCreateFlow = () => {
    const name = prompt('Flow name:')
    if (name?.trim()) {
      addFlow(name.trim())
    }
  }

  if (!currentFlow) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-slate-950 text-slate-400">
        <p className="text-4xl mb-4">🔀</p>
        <p className="mb-4">No flow selected</p>
        {flows.length > 0 ? (
          <div className="space-y-2">
            <p className="text-sm text-slate-500">Select a flow:</p>
            {flows.map(f => (
              <button
                key={f.id}
                onClick={() => setCurrentFlow(f.id)}
                className="block w-full px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded text-sm text-left"
              >
                {f.name}
              </button>
            ))}
          </div>
        ) : (
          <button
            onClick={handleCreateFlow}
            className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded font-medium"
          >
            + Create First Flow
          </button>
        )}
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Flow tabs */}
      <div className="h-10 bg-slate-800 border-b border-slate-700 flex items-center px-2 gap-1">
        {flows.map(f => (
          <button
            key={f.id}
            onClick={() => setCurrentFlow(f.id)}
            className={`px-3 py-1.5 rounded text-sm ${
              currentFlowId === f.id
                ? 'bg-purple-600 text-white'
                : 'text-slate-400 hover:text-white hover:bg-slate-700'
            }`}
          >
            {f.name}
          </button>
        ))}
        <button
          onClick={handleCreateFlow}
          className="flex items-center justify-center w-8 h-8 text-slate-400 hover:text-white hover:bg-slate-700 rounded"
        >
          +
        </button>
      </div>

      {/* Flow canvas */}
      <div 
        ref={reactFlowWrapper}
        className="flex-1"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >
        <ReactFlow
          nodes={rfNodes}
          edges={rfEdges}
          onNodesChange={onNodesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          fitView
          className="bg-slate-950"
          defaultEdgeOptions={{
            type: 'smoothstep',
            markerEnd: { type: MarkerType.ArrowClosed, color: '#64748b' }
          }}
        >
          <Background color="#334155" gap={20} />
          <Controls className="bg-slate-800 border-slate-700" />
        </ReactFlow>
      </div>
    </div>
  )
}

export default FlowBuilder
