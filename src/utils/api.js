export const callOpenAI = async (message, apiKey, systemPrompt = '', andhbhaktMode = false) => {
  if (!apiKey || apiKey.startsWith('temp-')) {
    throw new Error('Valid OpenAI API key is required')
  }
  
  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          ...(systemPrompt ? [{ role: 'system', content: systemPrompt }] : []),
          { role: 'user', content: message }
        ],
        max_tokens: 1000,
        temperature: 0.7
      })
    })
    
    if (!response.ok) {
      const errorData = await response.text()
      throw new Error(`OpenAI API error: ${response.status} - ${errorData}`)
    }
    
    const data = await response.json()
    return data.choices[0]?.message?.content || 'No response received'
  } catch (error) {
    console.error('OpenAI API call failed:', error)
    throw error
  }
}

export const callClaude = async (message, apiKey, systemPrompt = '', andhbhaktMode = false) => {
  if (!apiKey || apiKey.startsWith('temp-')) {
    throw new Error('Valid Claude API key is required')
  }
  
  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-3-sonnet-20240229',
        max_tokens: 1000,
        messages: [
          { role: 'user', content: systemPrompt ? `${systemPrompt}\n\n${message}` : message }
        ]
      })
    })
    
    if (!response.ok) {
      const errorData = await response.text()
      throw new Error(`Claude API error: ${response.status} - ${errorData}`)
    }
    
    const data = await response.json()
    return data.content[0]?.text || 'No response received'
  } catch (error) {
    console.error('Claude API call failed:', error)
    throw error
  }
}

export const callGemini = async (message, apiKey, systemPrompt = '', andhbhaktMode = false) => {
  if (!apiKey || apiKey.startsWith('temp-')) {
    throw new Error('Valid Gemini API key is required')
  }
  
  try {
    const fullMessage = systemPrompt ? `${systemPrompt}\n\n${message}` : message
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: fullMessage
          }]
        }]
      })
    })
    
    if (!response.ok) {
      const errorData = await response.text()
      throw new Error(`Gemini API error: ${response.status} - ${errorData}`)
    }
    
    const data = await response.json()
    return data.candidates[0]?.content?.parts[0]?.text || 'No response received'
  } catch (error) {
    console.error('Gemini API call failed:', error)
    throw error
  }
}

export const callDeepSeek = async (message, apiKey, systemPrompt = '', andhbhaktMode = false) => {
  if (!apiKey || apiKey.startsWith('temp-')) {
    throw new Error('Valid DeepSeek API key is required')
  }
  
  try {
    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [
          ...(systemPrompt ? [{ role: 'system', content: systemPrompt }] : []),
          { role: 'user', content: message }
        ],
        max_tokens: 1000,
        temperature: 0.7
      })
    })
    
    if (!response.ok) {
      const errorData = await response.text()
      throw new Error(`DeepSeek API error: ${response.status} - ${errorData}`)
    }
    
    const data = await response.json()
    return data.choices[0]?.message?.content || 'No response received'
  } catch (error) {
    console.error('DeepSeek API call failed:', error)
    throw error
  }
}

export const callPerplexity = async (message, apiKey, systemPrompt = '', andhbhaktMode = false) => {
  if (!apiKey || apiKey.startsWith('temp-')) {
    throw new Error('Valid Perplexity API key is required')
  }
  
  try {
    const response = await fetch('https://api.perplexity.ai/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'llama-3.1-sonar-small-128k-online',
        messages: [
          ...(systemPrompt ? [{ role: 'system', content: systemPrompt }] : []),
          { role: 'user', content: message }
        ],
        max_tokens: 1000,
        temperature: 0.7
      })
    })
    
    if (!response.ok) {
      const errorData = await response.text()
      throw new Error(`Perplexity API error: ${response.status} - ${errorData}`)
    }
    
    const data = await response.json()
    return data.choices[0]?.message?.content || 'No response received'
  } catch (error) {
    console.error('Perplexity API call failed:', error)
    throw error
  }
}

export const callAI = async (modelId, message, apiKey, systemPrompt = '', andhbhaktMode = false) => {
  switch (modelId) {
    case 'openai':
      return callOpenAI(message, apiKey, systemPrompt, andhbhaktMode)
    case 'claude':
      return callClaude(message, apiKey, systemPrompt, andhbhaktMode)
    case 'gemini':
      return callGemini(message, apiKey, systemPrompt, andhbhaktMode)
    case 'deepseek':
      return callDeepSeek(message, apiKey, systemPrompt, andhbhaktMode)
    case 'perplexity':
      return callPerplexity(message, apiKey, systemPrompt, andhbhaktMode)
    default:
      throw new Error(`Unknown model: ${modelId}`)
  }
}
