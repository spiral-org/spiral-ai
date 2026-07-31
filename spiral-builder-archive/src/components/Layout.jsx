import { useState } from 'react'
import { usePlugin } from '../context/PluginContext'
import Sidebar from './Sidebar'
import Toolbar from './Toolbar'
import FormCanvas from './FormCanvas'
import BlocklyCanvas from './BlocklyCanvas'
import AIGenerate from './AIGenerate'
import DragDropCanvas from './DragDropCanvas'
import PropertiesPanel from './PropertiesPanel'
import CodePreview from './CodePreview'
import ExportDialog from './ExportDialog'
import PluginSettings from './PluginSettings'
import SettingsDialog from './SettingsDialog'
import MyPlugins from '../views/MyPlugins'

export default function Layout() {
  const { mode } = usePlugin()
  const [showExport, setShowExport] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [showPluginSettings, setShowPluginSettings] = useState(false)
  const [showMyPlugins, setShowMyPlugins] = useState(false)

  if (showMyPlugins) {
    return <MyPlugins onBack={() => setShowMyPlugins(false)} />
  }

  return (
    <div className="builder-layout">
      <Sidebar
        onOpenMyPlugins={() => setShowMyPlugins(true)}
        onOpenSettings={() => setShowSettings(true)}
      />

      <div className="main-area">
        <Toolbar
          onExport={() => setShowExport(true)}
          onSettings={() => setShowSettings(true)}
          onPluginSettings={() => setShowPluginSettings(true)}
        />

        <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
          <div className="canvas-area">
            {mode === 'form' && <FormCanvas />}
            {mode === 'blockly' && <BlocklyCanvas />}
            {mode === 'ai' && <AIGenerate />}
            {mode === 'dragdrop' && <DragDropCanvas />}
          </div>
          <PropertiesPanel />
        </div>

        <CodePreview />
      </div>

      {showExport && <ExportDialog onClose={() => setShowExport(false)} />}
      {showPluginSettings && <PluginSettings onClose={() => setShowPluginSettings(false)} />}
      {showSettings && <SettingsDialog onClose={() => setShowSettings(false)} />}
    </div>
  )
}
