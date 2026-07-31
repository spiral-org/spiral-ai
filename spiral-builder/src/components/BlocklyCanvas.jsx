import { useEffect, useRef, useCallback } from 'react'
import * as Blockly from 'blockly/core'
import 'blockly/blocks'
import { javascriptGenerator } from 'blockly/javascript'
import { usePlugin } from '../context/PluginContext'
import { toolbox } from '../blocks/categories'
import '../blocks/definitions'

export default function BlocklyCanvas() {
  const containerRef = useRef(null)
  const workspaceRef = useRef(null)
  const { setGeneratedCode } = usePlugin()

  useEffect(() => {
    if (!containerRef.current) return

    const workspace = Blockly.inject(containerRef.current, {
      toolbox,
      scrollbars: true,
      trashcan: true,
      zoom: {
        controls: true,
        wheel: true,
        startScale: 0.9,
        maxScale: 2,
        minScale: 0.3,
        scaleSpeed: 1.2
      },
      grid: {
        spacing: 20,
        length: 3,
        colour: '#ccc',
        snap: true
      }
    })

    workspaceRef.current = workspace

    workspace.addChangeListener(() => {
      try {
        const code = javascriptGenerator.workspaceToCode(workspace)
        setGeneratedCode(code)
      } catch (e) {
        // ignore generation errors during editing
      }
    })

    const resizeObserver = new ResizeObserver(() => {
      Blockly.svgResize(workspace)
    })
    resizeObserver.observe(containerRef.current)

    return () => {
      resizeObserver.disconnect()
      workspace.dispose()
    }
  }, [])

  return (
    <div
      ref={containerRef}
      style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}
    />
  )
}
