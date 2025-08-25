import React, { useState, useRef, useEffect } from 'react'
import ModelColumn from './ModelColumn'
import ChatInput from './ChatInput'
import SettingsPanel from './SettingsPanel'
import Sidebar from './Sidebar'
import { callAI } from '../utils/api'
import './ChatInterface.css'

const ChatInterface = ({ enabledModels, apiKeys, onToggleModel, onUpdateApiKey, models, systemPrompt, onUpdateSystemPrompt, andhbhaktMode, onToggleAndhbhaktMode, customSystemPrompt }) => {
  const [messages, setMessages] = useState([])
  const [loadingStates, setLoadingStates] = useState({})
  const [showSettings, setShowSettings] = useState(false)
  const [isFollowUp, setIsFollowUp] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async (message) => {
    if (!message.trim()) return

    // Check if this is a follow-up message
    const hasExistingMessages = messages.length > 0
    const lastMessageHasResponses = hasExistingMessages && 
      Object.keys(messages[messages.length - 1].responses).some(modelId => 
        messages[messages.length - 1].responses[modelId] && 
        !messages[messages.length - 1].responses[modelId].startsWith('Error:')
      )

    if (hasExistingMessages && lastMessageHasResponses && isFollowUp) {
      // Append to the last message as a follow-up
      const followUpMessage = {
        content: message,
        timestamp: new Date().toISOString(),
        responses: {}
      }

      setMessages(prev => {
        const updated = [...prev]
        const lastMessage = updated[updated.length - 1]
        if (!lastMessage.followUps) {
          lastMessage.followUps = []
        }
        lastMessage.followUps.push(followUpMessage)
        return updated
      })

      // Process responses for the follow-up
      const updatedMessages = [...messages]
      const targetMessage = updatedMessages[updatedMessages.length - 1]
      await processMessageResponses(message, updatedMessages.length - 1, targetMessage.followUps.length - 1, true)
    } else {
      // Create a new message group
      const newMessage = {
        id: Date.now(),
        content: message,
        timestamp: new Date().toISOString(),
        responses: {},
        followUps: []
      }

      setMessages(prev => [...prev, newMessage])
      await processMessageResponses(message, messages.length, 0, false)
    }

    setIsFollowUp(true) // Next message will be considered a follow-up
  }

  const processMessageResponses = async (message, messageIndex, followUpIndex, isFollowUpMessage) => {
    // Initialize loading states for enabled models
    const initialLoadingStates = {}
    Object.keys(enabledModels).forEach(modelId => {
      if (enabledModels[modelId]) {
        initialLoadingStates[modelId] = true
      }
    })
    setLoadingStates(initialLoadingStates)

    // Call all enabled AI models and wait for all to complete
    const enabledModelIds = Object.keys(enabledModels).filter(id => enabledModels[id])
    
    try {
      // Get all responses in parallel
      const responsePromises = enabledModelIds.map(async (modelId) => {
        const apiKey = apiKeys[modelId]
        if (!apiKey) {
          throw new Error(`API key required for ${modelId}`)
        }
        const response = await callAI(modelId, message, apiKey, systemPrompt, andhbhaktMode)
        return { modelId, response }
      })

      // Wait for all responses to complete
      const results = await Promise.allSettled(responsePromises)
      
      // Process all responses together
      const allResponses = {}
      results.forEach((result, index) => {
        const modelId = enabledModelIds[index]
        if (result.status === 'fulfilled') {
          allResponses[modelId] = result.value.response
        } else {
          allResponses[modelId] = `Error: ${result.reason?.message || 'Unknown error'}`
        }
        // Turn off loading for this model
        setLoadingStates(prev => ({ ...prev, [modelId]: false }))
      })

      // Update all responses at once with streaming effect
      await simulateTypingForAllModels(allResponses, messageIndex, followUpIndex, isFollowUpMessage)

    } catch (error) {
      console.error('Error processing responses:', error)
      // Turn off all loading states
      const finalLoadingStates = {}
      enabledModelIds.forEach(modelId => {
        finalLoadingStates[modelId] = false
      })
      setLoadingStates(finalLoadingStates)
    }
  }

  const simulateTypingForAllModels = async (allResponses, messageIndex, followUpIndex, isFollowUpMessage) => {
    const modelIds = Object.keys(allResponses)
    const typingStates = {}
    
    // Initialize typing states for each model
    modelIds.forEach(modelId => {
      typingStates[modelId] = { currentText: '', words: allResponses[modelId].split(' '), wordIndex: 0 }
    })

    // Simulate typing for all models simultaneously
    const typingInterval = setInterval(() => {
      let allComplete = true
      
      modelIds.forEach(modelId => {
        const state = typingStates[modelId]
        if (state.wordIndex < state.words.length) {
          allComplete = false
          state.currentText += (state.wordIndex > 0 ? ' ' : '') + state.words[state.wordIndex]
          state.wordIndex++
          
          // Update the message with current typing state
          setMessages(prev => {
            const updated = [...prev]
            if (isFollowUpMessage) {
              const targetMessage = updated[messageIndex]
              if (targetMessage && targetMessage.followUps && targetMessage.followUps[followUpIndex]) {
                targetMessage.followUps[followUpIndex].responses = {
                  ...targetMessage.followUps[followUpIndex].responses,
                  [modelId]: state.currentText
                }
              }
            } else {
              const targetMessage = updated[messageIndex]
              if (targetMessage) {
                targetMessage.responses = { ...targetMessage.responses, [modelId]: state.currentText }
              }
            }
            return updated
          })
        }
      })
      
      if (allComplete) {
        clearInterval(typingInterval)
      }
    }, 100) // Faster typing speed for all models together
  }

  const copyResponse = (response) => {
    navigator.clipboard.writeText(response)
  }

  const handleFeedback = (modelId, messageId, feedback) => {
    // Handle feedback (could be sent to analytics or stored)
    console.log(`Feedback for ${modelId}:`, feedback)
  }

  const handleNewChat = () => {
    setMessages([])
    setLoadingStates({})
    setIsFollowUp(false)
  }

  const handleNewTopic = () => {
    setIsFollowUp(false)
  }

  const enabledModelList = Object.keys(models).filter(id => enabledModels[id])
  const disabledModelList = Object.keys(models)
    .filter(id => !enabledModels[id])
    .map(id => models[id])

  const handleEnableModel = (modelId) => {
    onToggleModel(modelId)
  }

  return (
    <div className="chat-interface">
      <Sidebar 
        onNewChat={handleNewChat}
        onShowSettings={() => setShowSettings(!showSettings)}
        disabledModels={disabledModelList}
        onEnableModel={handleEnableModel}
      />

      {showSettings && (
        <SettingsPanel
          enabledModels={enabledModels}
          apiKeys={apiKeys}
          onToggleModel={onToggleModel}
          onUpdateApiKey={onUpdateApiKey}
          models={models}
          systemPrompt={customSystemPrompt}
          onUpdateSystemPrompt={onUpdateSystemPrompt}
          andhbhaktMode={andhbhaktMode}
          onToggleAndhbhaktMode={onToggleAndhbhaktMode}
          onClose={() => setShowSettings(false)}
        />
      )}

      <div className="chat-content">
        {messages.length === 0 ? (
          <div className="welcome-message">
            <h2>Welcome to Open Fiesta</h2>
            <p>Compare responses from multiple AI models in real-time</p>
            <p>Ask me anything...</p>
          </div>
        ) : (
          <div className="messages-container">
            {messages.map((message) => (
              <div key={message.id} className="message-group">
                <div className="ai-responses">
                  {enabledModelList.map((modelId) => (
                    <ModelColumn
                      key={modelId}
                      model={models[modelId]}
                      userQuestion={message.content}
                      response={message.responses[modelId]}
                      followUps={message.followUps || []}
                      isLoading={loadingStates[modelId]}
                      isEnabled={enabledModels[modelId]}
                      onToggle={onToggleModel}
                      onCopy={() => copyResponse(message.responses[modelId])}
                      onFeedback={(feedback) => handleFeedback(modelId, message.id, feedback)}
                    />
                  ))}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      <ChatInput onSendMessage={handleSendMessage} onNewTopic={handleNewTopic} />
    </div>
  )
}

export default ChatInterface
