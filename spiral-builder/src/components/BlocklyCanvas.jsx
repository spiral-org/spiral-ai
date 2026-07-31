import { useEffect, useRef } from 'react'
import * as Blockly from 'blockly/core'
import 'blockly/blocks'
import { usePlugin } from '../context/PluginContext'
import { toolbox } from '../blocks/categories'
import '../blocks/definitions'
import { generateJS } from '../generators/jsGenerator'

export default function BlocklyCanvas() {
  const containerRef = useRef(null)
  const workspaceRef = useRef(null)
  const { blocks, setBlocks, setGeneratedCode, plugin } = usePlugin()
  const skipSync = useRef(false)

  useEffect(() => {
    if (!containerRef.current) return

    const workspace = Blockly.inject(containerRef.current, {
      toolbox,
      scrollbars: true,
      trashcan: true,
      zoom: { controls: true, wheel: true, startScale: 0.85, maxScale: 2, minScale: 0.3, scaleSpeed: 1.2 },
      grid: { spacing: 24, length: 3, colour: '#e5e2dc', snap: true },
      theme: Blockly.Theme.defineTheme('spiral', {
        name: 'spiral',
        base: Blockly.Themes.Classic,
        blockStyles: {
          logic_blocks: { colourPrimary: '#a08040' },
          loop_blocks: { colourPrimary: '#a08040' },
          math_blocks: { colourPrimary: '#b05050' },
          text_blocks: { colourPrimary: '#5a8a5a' },
          list_blocks: { colourPrimary: '#b05050' },
        },
        componentStyles: { workspaceBackgroundColour: '#f7f6f3', toolboxBackgroundColour: '#ffffff', flyoutBackgroundColour: '#f0efec' },
      }),
    })

    workspaceRef.current = workspace

    // Load existing blocks from context
    if (blocks.length > 0) {
      try {
        const xml = convertContextToXml(blocks)
        const dom = Blockly.utils.xml.textToDom(xml)
        Blockly.Xml.domToWorkspace(dom, workspace)
      } catch (e) {
        console.warn('Failed to load blocks into Blockly:', e)
      }
    }

    // Listen for workspace changes
    workspace.addChangeListener(() => {
      if (skipSync.current) return
      try {
        const xml = Blockly.Xml.workspaceToDom(workspace)
        const xmlText = Blockly.utils.xml.domToText(xml)
        const newBlocks = convertXmlToContext(xmlText)
        setBlocks(newBlocks)
        const code = generateJS(newBlocks, plugin)
        setGeneratedCode(code)
      } catch (e) {
        // Ignore errors during editing
      }
    })

    const ro = new ResizeObserver(() => Blockly.svgResize(workspace))
    ro.observe(containerRef.current)

    return () => {
      ro.disconnect()
      workspace.dispose()
    }
  }, [])

  return (
    <div ref={containerRef} style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }} />
  )
}

function convertContextToXml(blockList) {
  let xml = '<xml xmlns="https://developers.google.com/blockly/xml">'
  for (const block of blockList) {
    xml += blockToXml(block, 0)
  }
  xml += '</xml>'
  return xml
}

function blockToXml(block, indent) {
  const pad = '  '.repeat(indent)
  const fields = block.fields || {}
  const kids = block.children || []

  let fieldXml = ''
  for (const [key, val] of Object.entries(fields)) {
    if (val !== undefined && val !== null && val !== '') {
      fieldXml += `${pad}  <field name="${key.toUpperCase()}">${escapeXml(String(val))}</field>\n`
    }
  }

  let childXml = ''
  for (const child of kids) {
    childXml += blockToXml(child, indent + 1)
  }

  return `${pad}<block type="${block.type}">\n${fieldXml}${childXml}${pad}</block>\n`
}

function escapeXml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

function convertXmlToContext(xmlText) {
  const parser = new DOMParser()
  const doc = parser.parseFromString(xmlText, 'text/xml')
  const blockElements = doc.querySelectorAll('block')
  const result = []
  const blockMap = new Map()

  for (const el of blockElements) {
    const type = el.getAttribute('type')
    if (!type || !type.startsWith('spiral_')) continue

    const id = 'b' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
    const fields = {}
    for (const f of el.querySelectorAll('field')) {
      const name = f.getAttribute('name')?.toLowerCase()
      if (name) fields[name] = f.textContent
    }

    blockMap.set(el, { id, type, fields, children: [] })
  }

  // Build tree
  for (const el of blockElements) {
    const block = blockMap.get(el)
    if (!block) continue

    let parent = el.parentElement
    while (parent && parent.tagName !== 'xml') {
      if (parent.tagName === 'block' && blockMap.has(parent)) {
        blockMap.get(parent).children.push(block)
        break
      }
      parent = parent.parentElement
    }

    if (!parent || parent.tagName === 'xml') {
      result.push(block)
    }
  }

  return result
}
