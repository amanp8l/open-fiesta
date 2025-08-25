// Import logo images
import chatgptLogo from '../images/chatgpt-logo.png'
import claudeLogo from '../images/claude-logo.png'
import deepseekLogo from '../images/deepseek-logo.png'
import geminiLogo from '../images/google-gemini-logo.png'
import perplexityLogo from '../images/perplexity-logo.png'

export const AI_MODELS = {
  openai: {
    id: 'openai',
    name: 'ChatGPT',
    color: '#10a37f',
    logo: chatgptLogo,
    apiEndpoint: 'https://api.openai.com/v1/chat/completions',
    model: 'gpt-3.5-turbo',
    description: 'OpenAI\'s ChatGPT model'
  },
  claude: {
    id: 'claude',
    name: 'Claude',
    color: '#d97706',
    logo: claudeLogo,
    apiEndpoint: 'https://api.anthropic.com/v1/messages',
    model: 'claude-3-sonnet-20240229',
    description: 'Anthropic\'s Claude model'
  },
  gemini: {
    id: 'gemini',
    name: 'Gemini',
    color: '#4285f4',
    logo: geminiLogo,
    apiEndpoint: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent',
    model: 'gemini-pro',
    description: 'Google\'s Gemini model'
  },
  deepseek: {
    id: 'deepseek',
    name: 'DeepSeek',
    color: '#8b5cf6',
    logo: deepseekLogo,
    apiEndpoint: 'https://api.deepseek.com/v1/chat/completions',
    model: 'deepseek-chat',
    description: 'DeepSeek AI model'
  },
  perplexity: {
    id: 'perplexity',
    name: 'Perplexity',
    color: '#06b6d4',
    logo: perplexityLogo,
    apiEndpoint: 'https://api.perplexity.ai/chat/completions',
    model: 'llama-3.1-sonar-small-128k-online',
    description: 'Perplexity AI model'
  }
}
