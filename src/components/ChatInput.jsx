import React, { useState, useRef, useEffect } from 'react'
import './ChatInput.css'

const ChatInput = ({ onSendMessage, onNewTopic }) => {
  const [message, setMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const textareaRef = useRef(null)

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`
    }
  }, [message])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (message.trim()) {
      onSendMessage(message.trim())
      setMessage('')
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto'
      }
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  const handleInput = (e) => {
    setMessage(e.target.value)
    setIsTyping(e.target.value.length > 0)
  }

  const handleGenerateImages = () => {
    // Handle generate images functionality
    console.log('Generate images clicked')
  }

  const handleUploadImage = () => {
    // Handle upload image functionality
    console.log('Upload image clicked')
  }

  const handleNewTopic = () => {
    if (onNewTopic) {
      onNewTopic()
    }
  }

  const handleMicClick = () => {
    // Handle microphone functionality
    console.log('Microphone clicked')
  }

  return (
    <div className="chat-input-container">
      <div className="chat-input-wrapper">
        <form onSubmit={handleSubmit} className="chat-input-form">
          <div className="input-field-container">
            <textarea
              ref={textareaRef}
              value={message}
              onChange={handleInput}
              onKeyDown={handleKeyDown}
              placeholder="Ask me anything..."
              className="chat-input"
              rows={1}
              maxLength={4000}
            />
            <div className="input-actions">
              <button
                type="button"
                className="mic-button"
                onClick={handleMicClick}
                title="Voice input"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z" fill="currentColor"/>
                  <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" fill="currentColor"/>
                </svg>
              </button>
              <button
                type="submit"
                className={`send-button ${isTyping ? 'active' : ''}`}
                disabled={!message.trim()}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" fill="currentColor"/>
                </svg>
              </button>
            </div>
          </div>
          <div className="action-buttons">
            <button
              type="button"
              className="action-button generate-images-button"
              onClick={handleGenerateImages}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z" fill="currentColor"/>
              </svg>
              Generate Images
            </button>
            <button
              type="button"
              className="action-button upload-image-button"
              onClick={handleUploadImage}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 16h6v-6h4l-7-7-7 7h4v6zm-4 2h14v2H5v-2z" fill="currentColor"/>
              </svg>
              Upload Image
            </button>
            <button
              type="button"
              className="action-button new-topic-button"
              onClick={handleNewTopic}
              title="Start a new conversation topic"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" fill="currentColor"/>
              </svg>
              New Topic
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ChatInput
