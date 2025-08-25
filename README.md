# Open Fiesta

A frontend-only chatbot web app that acts as a wrapper around multiple AI models, allowing you to compare responses from different AI services in real-time. Connect your own API keys to chat with real AI models directly from your browser.

## Features

- **Multi-AI Comparison**: Compare responses from OpenAI (ChatGPT), Claude, Google Gemini, DeepSeek, and Perplexity
- **Frontend-Only**: No backend required - all API calls are made directly from your browser
- **Model Toggle**: Enable/disable individual AI models as needed
- **Secure**: API keys are stored locally in your browser and never sent to external servers
- **Modern UI**: Clean, dark-themed interface matching the design from the reference image
- **Real-time Responses**: See responses from all enabled models simultaneously
- **Copy & Feedback**: Copy responses and provide feedback for each model

## Supported AI Models

- **OpenAI (ChatGPT)** - GPT-3.5 Turbo
- **Claude** - Claude 3 Sonnet
- **Google Gemini** - Gemini Pro
- **DeepSeek** - DeepSeek Chat
- **Perplexity** - Llama 3.1 Sonar Small 128k Online

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn
- API keys for the AI models you want to use

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd open-fiesta
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Getting API Keys

You'll need API keys for the AI models you want to use:

- **OpenAI**: [Get API Key](https://platform.openai.com/api-keys)
- **Claude**: [Get API Key](https://console.anthropic.com/)
- **Google Gemini**: [Get API Key](https://makersuite.google.com/app/apikey)
- **DeepSeek**: [Get API Key](https://platform.deepseek.com/api_keys)
- **Perplexity**: [Get API Key](https://www.perplexity.ai/settings/api)

### Configuration

1. Click the settings gear icon (⚙️) in the top-right corner
2. Enable the AI models you want to use
3. Enter your API keys for each enabled model
4. Click "Save Settings"

## Usage

1. **Ask a Question**: Type your question in the input field at the bottom
2. **Compare Responses**: View responses from all enabled AI models side by side
3. **Interact**: Copy responses, provide feedback, or edit your questions
4. **Toggle Models**: Enable/disable specific models in the settings

## Security

- All API keys are stored locally in your browser's localStorage
- No data is sent to external servers except for the AI model APIs
- API calls are made directly from your browser to the respective AI services

## CORS Considerations

Since this is a frontend-only application, you may encounter CORS issues when making direct API calls to some AI services. The application is designed to handle these gracefully and will show error messages if API calls fail.

## Building for Production

To build the application for production:

```bash
npm run build
```

The built files will be in the `dist` directory, which you can deploy to any static hosting service.

## Development

### Project Structure

```
src/
├── components/          # React components
│   ├── ChatInterface.jsx
│   ├── ModelColumn.jsx
│   ├── ChatInput.jsx
│   └── SettingsPanel.jsx
├── constants/           # Configuration constants
│   └── aiModels.js
├── utils/              # Utility functions
│   ├── api.js
│   └── storage.js
├── App.jsx             # Main app component
├── main.jsx           # React entry point
└── index.css          # Global styles
```

### Adding New AI Models

To add a new AI model:

1. Add the model configuration to `src/constants/aiModels.js`
2. Implement the API call function in `src/utils/api.js`
3. Update the `callAI` function to handle the new model

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Disclaimer

This application is for educational and comparison purposes. Please ensure you comply with the terms of service for each AI model you use, and be mindful of API usage costs.
