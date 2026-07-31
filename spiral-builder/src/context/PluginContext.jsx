import { createContext, useContext, useState, useCallback } from 'react'
import { generateJS } from '../generators/jsGenerator'

const PluginContext = createContext(null)

const EMPTY_PLUGIN = {
  name: 'my-plugin',
  description: '',
  author: '',
  version: '1.0.0',
  enabled: true,
  config: { enabled: true }
}

function makeId() {
  return 'b' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
}

export function PluginProvider({ children }) {
  const [plugin, setPlugin] = useState(EMPTY_PLUGIN)
  const [blocks, setBlocks] = useState([])
  const [selectedBlockId, setSelectedBlockId] = useState(null)
  const [generatedCode, setGeneratedCode] = useState('')
  const [mode, setMode] = useState('form')

  const updatePlugin = useCallback((updates) => {
    setPlugin(prev => ({ ...prev, ...updates }))
  }, [])

  const addBlock = useCallback((block) => {
    const id = makeId()
    setBlocks(prev => [...prev, { ...block, id, children: block.children || [] }])
  }, [])

  const updateBlock = useCallback((id, updates) => {
    setBlocks(prev => prev.map(b => b.id === id ? { ...b, ...updates } : b))
  }, [])

  const removeBlock = useCallback((id) => {
    setBlocks(prev => prev.filter(b => b.id !== id))
    if (selectedBlockId === id) setSelectedBlockId(null)
  }, [selectedBlockId])

  const addChildBlock = useCallback((parentId, block) => {
    const id = makeId()
    const newBlock = { ...block, id, children: block.children || [] }
    setBlocks(prev => prev.map(b => {
      if (b.id !== parentId) return b
      return { ...b, children: [...(b.children || []), newBlock] }
    }))
  }, [])

  const removeChildBlock = useCallback((parentId, childId) => {
    setBlocks(prev => prev.map(b => {
      if (b.id !== parentId) return b
      return { ...b, children: (b.children || []).filter(c => c.id !== childId) }
    }))
  }, [])

  const moveBlock = useCallback((fromIndex, toIndex) => {
    setBlocks(prev => {
      const next = [...prev]
      const [moved] = next.splice(fromIndex, 1)
      next.splice(toIndex, 0, moved)
      return next
    })
  }, [])

  const refreshCode = useCallback(() => {
    setBlocks(prev => {
      const code = generateJS(prev, plugin)
      setGeneratedCode(code)
      return prev
    })
  }, [plugin])

  const selectedBlock = blocks.find(b => b.id === selectedBlockId) || null

  const resetBuilder = useCallback(() => {
    setPlugin(EMPTY_PLUGIN)
    setBlocks([])
    setSelectedBlockId(null)
    setGeneratedCode('')
  }, [])

  return (
    <PluginContext.Provider value={{
      plugin, updatePlugin,
      blocks, setBlocks, addBlock, updateBlock, removeBlock, moveBlock,
      addChildBlock, removeChildBlock,
      selectedBlockId, setSelectedBlockId, selectedBlock,
      generatedCode, setGeneratedCode, refreshCode,
      mode, setMode,
      makeId, resetBuilder
    }}>
      {children}
    </PluginContext.Provider>
  )
}

export function usePlugin() {
  const ctx = useContext(PluginContext)
  if (!ctx) throw new Error('usePlugin must be used within PluginProvider')
  return ctx
}
