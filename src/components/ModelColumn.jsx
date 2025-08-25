import React from 'react'
import './ModelColumn.css'

const ModelColumn = ({ model, userQuestion, response, followUps = [], isLoading, onCopy, onFeedback, isEnabled, onToggle }) => {
  const formatResponse = (text) => {
    if (!text) return ''
    
    // Enhanced markdown formatting
    return text
      // Headers
      .replace(/^### (.*$)/gm, '<h3>$1</h3>')
      .replace(/^## (.*$)/gm, '<h2>$1</h2>')
      .replace(/^# (.*$)/gm, '<h1>$1</h1>')
      // Bold text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      // Lists with proper bullets
      .replace(/^\s*[-*•]\s+/gm, '• ')
      // Line breaks
      .replace(/\n\n/g, '<br><br>')
      .replace(/\n/g, '<br>')
      // Clean up extra spaces
      .replace(/\s+/g, ' ')
      .trim()
  }

  const handleCopy = () => {
    if (response && !response.startsWith('Error:')) {
      onCopy()
    }
  }

  const handleFeedback = (type) => {
    onFeedback(type)
  }

  return (
    <div className="model-column">
      <div className="model-header">
        <div className="model-info">
          <img 
            src={model.logo} 
            alt={`${model.name} logo`}
            className="model-logo"
          />
          <span className="model-name">{model.name}</span>
        </div>
        <div className="model-toggle">
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={isEnabled}
              onChange={() => onToggle(model.id)}
            />
            <span className="slider"></span>
          </label>
        </div>
      </div>

      <div className="model-response">
        {/* User Question */}
        {userQuestion && (
          <div className="user-question-section">
            <div className="message-with-icon">
              <div className="user-avatar">
                <svg className="user-icon" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                </svg>
              </div>
              <div className="user-question-content">
                {userQuestion}
              </div>
              <div className="pencil-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" fill="currentColor"/>
                </svg>
              </div>
            </div>
          </div>
        )}

        {/* AI Response */}
        <div className="ai-response-section">
          {isLoading ? (
            <div className="message-with-icon">
              <div className="ai-avatar">
                <img 
                  src={model.logo} 
                  alt={`${model.name} logo`}
                  className="ai-avatar-logo"
                />
              </div>
              <div className="loading-indicator">
                <div className="loading-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          ) : response ? (
            <>
              <div className="message-with-icon">
                <div className="ai-avatar">
                  <img 
                    src={model.logo} 
                    alt={`${model.name} logo`}
                    className="ai-avatar-logo"
                  />
                </div>
                <div 
                  className="response-content"
                  dangerouslySetInnerHTML={{ __html: formatResponse(response) }}
                />
              </div>
              
              {!response.startsWith('Error:') && (
                <div className="response-actions">
                  <button 
                    className="action-button copy-button"
                    onClick={handleCopy}
                    title="Copy response"
                  >
                    📋
                  </button>
                  <button 
                    className="action-button feedback-button"
                    onClick={() => handleFeedback('positive')}
                    title="Good response"
                  >
                    👍
                  </button>
                  <button 
                    className="action-button feedback-button"
                    onClick={() => handleFeedback('negative')}
                    title="Bad response"
                  >
                    👎
                  </button>
                  <button 
                    className="action-button share-button"
                    onClick={() => handleFeedback('share')}
                    title="Share feedback"
                  >
                    Share feedback
                  </button>
                </div>
              )}
            </>
          ) : userQuestion ? (
            <div className="message-with-icon">
              <div className="ai-avatar">
                <img 
                  src={model.logo} 
                  alt={`${model.name} logo`}
                  className="ai-avatar-logo"
                />
              </div>
              <div className="temp-response">
                Generating response...
              </div>
            </div>
          ) : (
            <div className="no-response">
              No question asked yet
            </div>
          )}
        </div>

        {/* Follow-up Messages */}
        {followUps && followUps.map((followUp, index) => (
          <div key={index} className="follow-up-section">
            {/* Follow-up User Question */}
            <div className="user-question-section">
              <div className="message-with-icon">
                <div className="user-avatar">
                  <svg className="user-icon" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                  </svg>
                </div>
                <div className="user-question-content">
                  {followUp.content}
                </div>
                <div className="pencil-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" fill="currentColor"/>
                  </svg>
                </div>
              </div>
            </div>

            {/* Follow-up AI Response */}
            <div className="ai-response-section">
              {followUp.responses && followUp.responses[model.id] ? (
                <>
                  <div className="message-with-icon">
                    <div className="ai-avatar">
                      <img 
                        src={model.logo} 
                        alt={`${model.name} logo`}
                        className="ai-avatar-logo"
                      />
                    </div>
                    <div 
                      className="response-content"
                      dangerouslySetInnerHTML={{ __html: formatResponse(followUp.responses[model.id]) }}
                    />
                  </div>
                  
                  {!followUp.responses[model.id].startsWith('Error:') && (
                    <div className="response-actions">
                      <button 
                        className="action-button copy-button"
                        onClick={() => onCopy(followUp.responses[model.id])}
                        title="Copy response"
                      >
                        📋
                      </button>
                      <button 
                        className="action-button feedback-button"
                        onClick={() => onFeedback('positive')}
                        title="Good response"
                      >
                        👍
                      </button>
                      <button 
                        className="action-button feedback-button"
                        onClick={() => onFeedback('negative')}
                        title="Bad response"
                      >
                        👎
                      </button>
                      <button 
                        className="action-button share-button"
                        onClick={() => onFeedback('share')}
                        title="Share feedback"
                      >
                        Share feedback
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="message-with-icon">
                  <div className="ai-avatar">
                    <img 
                      src={model.logo} 
                      alt={`${model.name} logo`}
                      className="ai-avatar-logo"
                    />
                  </div>
                  <div className="temp-response">
                    Generating response...
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ModelColumn
