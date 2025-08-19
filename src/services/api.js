// API service for generating explanations at different levels

const DEFAULT_OPENROUTER_API_KEY = 'sk-or-v1-your-key-here'
const DEFAULT_OPENAI_API_KEY = 'sk-your-key-here'

// Get API configuration from localStorage or use defaults
export const getApiConfig = () => {
  const config = localStorage.getItem('explainify-config')
  if (config) {
    return JSON.parse(config)
  }
  
  return {
    provider: 'openrouter',
    apiKey: DEFAULT_OPENROUTER_API_KEY,
    model: 'anthropic/claude-3.5-sonnet',
    defaultLevel: 'beginner'
  }
}

// Save API configuration to localStorage
export const saveApiConfig = (config) => {
  localStorage.setItem('explainify-config', JSON.stringify(config))
}

// Generate explanations for all levels
export const generateExplanations = async (text) => {
  const config = getApiConfig()
  
  const levels = [
    {
      id: 'kid',
      prompt: `Explain this text in a way that a 5-year-old child would understand. Use simple words, fun analogies, and make it engaging like you're telling a story to a young child:\n\n${text}`
    },
    {
      id: 'beginner',
      prompt: `Explain this text in simple terms that anyone can understand, regardless of their background. Break down complex concepts into easy-to-follow explanations:\n\n${text}`
    },
    {
      id: 'student',
      prompt: `Explain this text from an academic perspective suitable for a student. Include key concepts, methodologies, and provide educational context:\n\n${text}`
    },
    {
      id: 'pro',
      prompt: `Provide a professional, technical explanation of this text. Include advanced concepts, technical details, and assume expert-level knowledge:\n\n${text}`
    }
  ]

  try {
    const explanations = {}
    
    // Generate explanations for each level
    for (const level of levels) {
      const explanation = await callAI(level.prompt, config)
      explanations[level.id] = explanation
    }
    
    return explanations
  } catch (error) {
    console.error('Error generating explanations:', error)
    throw new Error('Failed to generate explanations. Please check your API configuration.')
  }
}

// Call AI provider based on configuration
const callAI = async (prompt, config) => {
  switch (config.provider) {
    case 'openrouter':
      return await callOpenRouter(prompt, config)
    case 'openai':
      return await callOpenAI(prompt, config)
    case 'claude':
      return await callClaude(prompt, config)
    case 'gemini':
      return await callGemini(prompt, config)
    default:
      throw new Error(`Unsupported provider: ${config.provider}`)
  }
}

// OpenRouter API call
const callOpenRouter = async (prompt, config) => {
  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${config.apiKey}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': window.location.origin,
      'X-Title': 'Explainify'
    },
    body: JSON.stringify({
      model: config.model || 'anthropic/claude-3.5-sonnet',
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: 1000,
      temperature: 0.7
    })
  })

  if (!response.ok) {
    throw new Error(`OpenRouter API error: ${response.status}`)
  }

  const data = await response.json()
  return data.choices[0].message.content
}

// OpenAI API call
const callOpenAI = async (prompt, config) => {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${config.apiKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: config.model || 'gpt-4',
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: 1000,
      temperature: 0.7
    })
  })

  if (!response.ok) {
    throw new Error(`OpenAI API error: ${response.status}`)
  }

  const data = await response.json()
  return data.choices[0].message.content
}

// Claude API call (Anthropic)
const callClaude = async (prompt, config) => {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'x-api-key': config.apiKey,
      'Content-Type': 'application/json',
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model: config.model || 'claude-3-sonnet-20240229',
      max_tokens: 1000,
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ]
    })
  })

  if (!response.ok) {
    throw new Error(`Claude API error: ${response.status}`)
  }

  const data = await response.json()
  return data.content[0].text
}

// Gemini API call
const callGemini = async (prompt, config) => {
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${config.apiKey}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            {
              text: prompt
            }
          ]
        }
      ]
    })
  })

  if (!response.ok) {
    throw new Error(`Gemini API error: ${response.status}`)
  }

  const data = await response.json()
  return data.candidates[0].content.parts[0].text
}

// Get available models for each provider
export const getAvailableModels = (provider) => {
  const models = {
    openrouter: [
      'anthropic/claude-3.5-sonnet',
      'openai/gpt-4',
      'openai/gpt-3.5-turbo',
      'meta-llama/llama-3.1-8b-instruct',
      'google/gemini-pro'
    ],
    openai: [
      'gpt-4',
      'gpt-4-turbo',
      'gpt-3.5-turbo'
    ],
    claude: [
      'claude-3-opus-20240229',
      'claude-3-sonnet-20240229',
      'claude-3-haiku-20240307'
    ],
    gemini: [
      'gemini-pro',
      'gemini-pro-vision'
    ]
  }
  
  return models[provider] || []
}

