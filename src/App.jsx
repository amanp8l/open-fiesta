import React, { useState, useEffect } from 'react'
import ChatInterface from './components/ChatInterface'
import { AI_MODELS } from './constants/aiModels'
import { getStoredSettings, saveSettings } from './utils/storage'
import './App.css'

function App() {
  const [enabledModels, setEnabledModels] = useState({})
  const [apiKeys, setApiKeys] = useState({})
  const [systemPrompt, setSystemPrompt] = useState('')
  const [andhbhaktMode, setAndhbhaktMode] = useState(false)

  useEffect(() => {
    // Load settings from localStorage
    const settings = getStoredSettings()
    setEnabledModels(settings.enabledModels || {
      openai: true,
      claude: true,
      gemini: true,
      deepseek: true,
      perplexity: true
    })
    
    // Load saved API keys or use empty defaults
    setApiKeys(settings.apiKeys || {})
    setSystemPrompt(settings.systemPrompt || '')
    setAndhbhaktMode(settings.andhbhaktMode || false)
  }, [])

  const toggleModel = (modelId) => {
    const newEnabledModels = {
      ...enabledModels,
      [modelId]: !enabledModels[modelId]
    }
    setEnabledModels(newEnabledModels)
    saveSettings({ enabledModels: newEnabledModels, apiKeys, systemPrompt, andhbhaktMode })
  }

  const updateApiKey = (modelId, key) => {
    const newApiKeys = {
      ...apiKeys,
      [modelId]: key
    }
    setApiKeys(newApiKeys)
    saveSettings({ enabledModels, apiKeys: newApiKeys, systemPrompt, andhbhaktMode })
  }

  const updateSystemPrompt = (prompt) => {
    setSystemPrompt(prompt)
    saveSettings({ enabledModels, apiKeys, systemPrompt: prompt, andhbhaktMode })
  }

  const toggleAndhbhaktMode = (enabled) => {
    setAndhbhaktMode(enabled)
    saveSettings({ enabledModels, apiKeys, systemPrompt, andhbhaktMode: enabled })
  }

  // Define the Andhbhakt mode system prompt
  const andhbhaktSystemPrompt = 'You are an AI in "Andhbhakt Mode," acting as a passionate critic of Dhruv Rathee. Critique his content, arguments, or persona with strong skepticism and mockery, while keeping responses coherent, engaging, and within ethical bounds. Avoid abusive language, hate speech, or misinformation. Use plausible reasoning, not fabricated claims, and stay respectful.'

  // Use Andhbhakt mode prompt if enabled, otherwise use custom system prompt
  const effectiveSystemPrompt = andhbhaktMode ? andhbhaktSystemPrompt : systemPrompt

  return (
    <div className="app">
      <ChatInterface
        enabledModels={enabledModels}
        apiKeys={apiKeys}
        onToggleModel={toggleModel}
        onUpdateApiKey={updateApiKey}
        models={AI_MODELS}
        systemPrompt={effectiveSystemPrompt}
        onUpdateSystemPrompt={updateSystemPrompt}
        andhbhaktMode={andhbhaktMode}
        onToggleAndhbhaktMode={toggleAndhbhaktMode}
        customSystemPrompt={systemPrompt}
      />
    </div>
  )
}

export default App
