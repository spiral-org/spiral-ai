import { useState } from 'react'
import { usePlugin } from '../context/PluginContext'
import Sidebar from './Sidebar'
import Toolbar from './Toolbar'
import BlocklyCanvas from './BlocklyCanvas'
import FormCanvas from './FormCanvas'
import AIGenerate from './AIGenerate'
import PropertiesPanel from './PropertiesPanel'
import CodePreview from './CodePreview'
import ExportDialog from './ExportDialog'
import SettingsDialog from './SettingsDialog'
import PluginSettings from './PluginSettings'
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
      <Sidebar onOpenMyPlugins={() => setShowMyPlugins(true)} />

      <div className="main-area">
        <Toolbar
          onExport={() => setShowExport(true)}
          onSettings={() => setShowSettings(true)}
          onPluginSettings={() => setShowPluginSettings(true)}
        />

        <div className="canvas-area">
          {mode === 'blockly' && <BlocklyCanvas />}
          {mode === 'form' && <FormCanvas />}
          {mode === 'ai' && <AIGenerate />}
        </div>

        <CodePreview />
      </div>

      <PropertiesPanel />

      {showExport && <ExportDialog onClose={() => setShowExport(false)} />}
      {showSettings && <SettingsDialog onClose={() => setShowSettings(false)} />}
      {showPluginSettings && <PluginSettings onClose={() => setShowPluginSettings(false)} />}
    </div>
  )
}
