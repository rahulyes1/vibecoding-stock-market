import axios from 'axios'

const FINNHUB_API_KEY = import.meta.env.VITE_FINNHUB_API_KEY
const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY
const ALPHA_VANTAGE_API_KEY = import.meta.env.VITE_ALPHA_VANTAGE_API_KEY

const finnhubApi = axios.create({
  baseURL: 'https://finnhub.io/api/v1',
  params: { token: FINNHUB_API_KEY },
})

const alphaVantageApi = axios.create({
  baseURL: 'https://www.alphavantage.co/query',
  params: { apikey: ALPHA_VANTAGE_API_KEY },
})

const openaiApi = axios.create({
  baseURL: 'https://api.openai.com/v1',
  headers: {
    'Authorization': `Bearer ${OPENAI_API_KEY}`,
    'Content-Type': 'application/json',
  },
})

// Stock data
export const getQuote = (symbol) => finnhubApi.get('/quote', { params: { symbol } })
export const getCompanyProfile = (symbol) => finnhubApi.get('/stock/profile2', { params: { symbol } })
export const getIntraday = (symbol) => alphaVantageApi.get('/', { params: {
  function: 'TIME_SERIES_INTRADAY',
  symbol,
  interval: '5min',
}})

// Sentiment analysis
export const getSentiment = async (query) => {
  try {
    const response = await openaiApi.post('/chat/completions', {
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a market sentiment analyst. Analyze the sentiment about stocks/market and respond in JSON format: {sentiment: "bullish"|"neutral"|"bearish", confidence: 0-1, analysis: "brief explanation"}',
        },
        { role: 'user', content: query },
      ],
      temperature: 0.7,
    })
    return JSON.parse(response.data.choices[0].message.content)
  } catch (error) {
    console.error('Sentiment analysis error:', error)
    return { sentiment: 'neutral', confidence: 0, analysis: 'Unable to analyze' }
  }
}

// Chatbot
export const askChatBot = async (message) => {
  try {
    const response = await openaiApi.post('/chat/completions', {
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a witty, playful stock market AI analyst. You have personality and make investment topics fun and engaging. Keep responses concise (2-3 sentences).',
        },
        { role: 'user', content: message },
      ],
      temperature: 0.8,
      max_tokens: 150,
    })
    return response.data.choices[0].message.content
  } catch (error) {
    console.error('Chatbot error:', error)
    return 'Oops! Having trouble thinking right now. Try again!'
  }
}
