import { createContext, useContext, useState, useCallback } from 'react'

const PluginContext = createContext(null)

const DEFAULT_PLUGIN = {
  name: 'my-plugin',
  description: '',
  author: '',
  version: '1.0.0',
  enabled: true,
  config: { enabled: true }
}

export function PluginProvider({ children }) {
  const [plugin, setPlugin] = useState(DEFAULT_PLUGIN)
  const [blocks, setBlocks] = useState([])
  const [selectedBlockId, setSelectedBlockId] = useState(null)
  const [generatedCode, setGeneratedCode] = useState('')
  const [mode, setMode] = useState('blockly') // 'blockly' | 'form' | 'ai'

  const updatePlugin = useCallback((updates) => {
    setPlugin(prev => ({ ...prev, ...updates }))
  }, [])

  const addBlock = useCallback((block) => {
    const id = 'block_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8)
    setBlocks(prev => [...prev, { ...block, id }])
  }, [])

  const updateBlock = useCallback((id, updates) => {
    setBlocks(prev => prev.map(b => b.id === id ? { ...b, ...updates } : b))
  }, [])

  const removeBlock = useCallback((id) => {
    setBlocks(prev => prev.filter(b => b.id !== id))
    if (selectedBlockId === id) setSelectedBlockId(null)
  }, [selectedBlockId])

  const moveBlock = useCallback((fromIndex, toIndex) => {
    setBlocks(prev => {
      const next = [...prev]
      const [moved] = next.splice(fromIndex, 1)
      next.splice(toIndex, 0, moved)
      return next
    })
  }, [])

  const selectedBlock = blocks.find(b => b.id === selectedBlockId) || null

  const resetBuilder = useCallback(() => {
    setPlugin(DEFAULT_PLUGIN)
    setBlocks([])
    setSelectedBlockId(null)
    setGeneratedCode('')
  }, [])

  return (
    <PluginContext.Provider value={{
      plugin, updatePlugin,
      blocks, setBlocks, addBlock, updateBlock, removeBlock, moveBlock,
      selectedBlockId, setSelectedBlockId, selectedBlock,
      generatedCode, setGeneratedCode,
      mode, setMode,
      resetBuilder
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
