import React from 'react'
import openLogo from '../images/open-logo.png'
import './Sidebar.css'

const Sidebar = ({ onNewChat, onShowSettings, disabledModels, onEnableModel }) => {
  return (
    <div className="sidebar">
      <div className="sidebar-content">
        <div className="sidebar-logo">
          <img 
            src={openLogo} 
            alt="Open Fiesta Logo" 
            className="logo-image"
          />
        </div>
        
        <div className="sidebar-actions">
          <button 
            className="sidebar-button new-chat-button"
            onClick={onNewChat}
            title="New Chat"
          >
            <span className="icon">+</span>
          </button>
          
          <button 
            className="sidebar-button settings-button"
            onClick={onShowSettings}
            title="Settings"
          >
            <span className="icon">⚙️</span>
          </button>
        </div>

        {/* Disabled Models Section */}
        {disabledModels && disabledModels.length > 0 && (
          <div className="disabled-models-section">
            <div className="section-title">Disabled Models</div>
            <div className="disabled-models-list">
              {disabledModels.map((model) => (
                <div key={model.id} className="disabled-model-item">
                  <button
                    className="disabled-model-button"
                    onClick={() => onEnableModel(model.id)}
                    title={`Add ${model.name} to chat`}
                  >
                    <img 
                      src={model.logo} 
                      alt={`${model.name} logo`}
                      className="disabled-model-logo"
                    />
                  </button>
                  <span className="disabled-model-name">{model.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Sidebar
