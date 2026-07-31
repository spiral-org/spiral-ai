import { useState } from 'react'
import { PluginProvider } from './context/PluginContext'
import Layout from './components/Layout'

export default function App() {
  return (
    <PluginProvider>
      <Layout />
    </PluginProvider>
  )
}
