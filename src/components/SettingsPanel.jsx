import React, { useState } from 'react'
import './SettingsPanel.css'

const SettingsPanel = ({ enabledModels, apiKeys, onToggleModel, onUpdateApiKey, models, onClose, systemPrompt, onUpdateSystemPrompt, andhbhaktMode, onToggleAndhbhaktMode }) => {
  const [localApiKeys, setLocalApiKeys] = useState(apiKeys)
  const [localSystemPrompt, setLocalSystemPrompt] = useState(systemPrompt || '')
  const [localAndhbhaktMode, setLocalAndhbhaktMode] = useState(andhbhaktMode || false)

  const defaultPrompts = [
    {
      name: "Assistant",
      prompt: "You are a helpful, harmless, and honest AI assistant. Provide clear, accurate, and helpful responses to user queries."
    },
    {
      name: "Creative Writer",
      prompt: "You are a creative writing assistant. Help users with storytelling, character development, plot ideas, and creative expression. Be imaginative and inspiring."
    },
    {
      name: "Code Expert",
      prompt: "You are an expert software developer and programming tutor. Provide clear, well-commented code examples, explain programming concepts, and help debug issues."
    },
    {
      name: "Academic Tutor",
      prompt: "You are an educational tutor. Explain complex topics in simple terms, provide step-by-step solutions, and encourage learning through examples and practice."
    },
    {
      name: "Professional Advisor",
      prompt: "You are a professional business advisor. Provide practical, actionable advice on career development, business strategy, and professional communication."
    }
  ]

  const handleApiKeyChange = (modelId, value) => {
    setLocalApiKeys(prev => ({
      ...prev,
      [modelId]: value
    }))
  }

  const handleSystemPromptChange = (value) => {
    setLocalSystemPrompt(value)
  }

  const handleDefaultPromptSelect = (prompt) => {
    setLocalSystemPrompt(prompt)
  }

  const handleSave = () => {
    Object.keys(localApiKeys).forEach(modelId => {
      if (localApiKeys[modelId] !== apiKeys[modelId]) {
        onUpdateApiKey(modelId, localApiKeys[modelId])
      }
    })
    if (localSystemPrompt !== systemPrompt) {
      onUpdateSystemPrompt(localSystemPrompt)
    }
    if (localAndhbhaktMode !== andhbhaktMode) {
      onToggleAndhbhaktMode(localAndhbhaktMode)
    }
    onClose()
  }

  const handleCancel = () => {
    setLocalApiKeys(apiKeys)
    setLocalSystemPrompt(systemPrompt || '')
    setLocalAndhbhaktMode(andhbhaktMode || false)
    onClose()
  }

  return (
    <div className="settings-overlay">
      <div className="settings-panel">
        <div className="settings-header">
          <h2>Settings</h2>
          <button className="close-button" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="settings-content">
          <div className="settings-section">
            <h3>System Prompt</h3>
            <p className="section-description">
              Set a system prompt that will be used to guide the AI's behavior and responses
            </p>
            
            <div className="system-prompt-section">
              <label className="system-prompt-label">
                Custom System Prompt
                <textarea
                  value={localSystemPrompt}
                  onChange={(e) => handleSystemPromptChange(e.target.value)}
                  placeholder="Enter a custom system prompt to guide the AI's behavior..."
                  className="system-prompt-textarea"
                  rows={4}
                  disabled={localAndhbhaktMode}
                />
                {localAndhbhaktMode && (
                  <p className="disabled-notice">
                    System prompt is overridden by Andhbhakt Mode
                  </p>
                )}
              </label>
              
              <div className="default-prompts">
                <h4>Default Prompt Templates</h4>
                <div className="default-prompts-grid">
                  {defaultPrompts.map((template, index) => (
                    <button
                      key={index}
                      className="default-prompt-button"
                      onClick={() => handleDefaultPromptSelect(template.prompt)}
                      title={template.prompt}
                      disabled={localAndhbhaktMode}
                    >
                      {template.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="andhbhakt-mode-section">
                <h4>Special Modes</h4>
                <div className="special-mode-toggle">
                  <label className="toggle-switch-horizontal">
                    <span className="toggle-label">Andhbhakt Mode</span>
                    <div className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={localAndhbhaktMode}
                        onChange={(e) => setLocalAndhbhaktMode(e.target.checked)}
                      />
                      <span className="toggle-slider"></span>
                    </div>
                  </label>
                  {localAndhbhaktMode && (
                    <p className="mode-description">
                      AI will act as a passionate critic of Dhruv Rathee with strong skepticism and mockery, while maintaining ethical bounds.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="settings-section">
            <h3>AI Models</h3>
            <p className="section-description">
              Enable or disable AI models and configure your API keys
            </p>
            
            <div className="models-list">
              {Object.keys(models).map(modelId => {
                const model = models[modelId]
                const isEnabled = enabledModels[modelId]
                const apiKey = localApiKeys[modelId] || ''

                return (
                  <div key={modelId} className="model-setting">
                    <div className="model-setting-header">
                      <div className="model-setting-info">
                        <img 
                          src={model.logo} 
                          alt={`${model.name} logo`}
                          className="model-setting-logo"
                        />
                        <div className="model-setting-details">
                          <span className="model-setting-name">{model.name}</span>
                          <span className="model-setting-description">{model.description}</span>
                        </div>
                      </div>
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={isEnabled}
                          onChange={() => onToggleModel(modelId)}
                        />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>

                    {isEnabled && (
                      <div className="api-key-section">
                        <label className="api-key-label">
                          API Key {!apiKey && <span className="required">*Required</span>}
                          <input
                            type="password"
                            value={apiKey}
                            onChange={(e) => handleApiKeyChange(modelId, e.target.value)}
                            placeholder={`Enter your ${model.name} API key`}
                            className="api-key-input"
                          />
                        </label>
                        {!apiKey && (
                          <p className="api-key-warning">
                            API key is required for {model.name} to work. Get your key from the official provider.
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          <div className="settings-section">
            <h3>About</h3>
            <p className="about-text">
              Open Fiesta is a frontend-only chatbot that compares responses from multiple AI models.
              Connect your own API keys to chat with real AI models including OpenAI, Claude, Gemini, DeepSeek, and Perplexity.
              All API calls are made directly from your browser - no server required!
            </p>
            <div className="features-info">
              <p><strong>Features:</strong></p>
              <ul>
                <li>✅ Real-time responses from multiple AI models</li>
                <li>✅ Compare different AI perspectives</li>
                <li>✅ Secure - API keys stored locally only</li>
                <li>✅ Frontend-only - no server required</li>
                <li>✅ Custom system prompts</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="settings-footer">
          <button className="cancel-button" onClick={handleCancel}>
            Cancel
          </button>
          <button className="save-button" onClick={handleSave}>
            Save Settings
          </button>
        </div>
      </div>
    </div>
  )
}

export default SettingsPanel
