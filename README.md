# 🎨 Vibecoding Stock Market

A creative, interactive stock market experience combining real-time data visualization, portfolio tracking, and AI-powered sentiment analysis.

## Features

### 1. 📈 Live Stock Ticker with Smooth Animations
- Real-time stock price updates
- Smooth candle charts and animations
- Color-coded gains/losses with particle effects
- Responsive grid layout

### 2. 💼 Beautiful Portfolio Tracker
- Drag-and-drop portfolio management
- Real-time P&L calculations
- Animated asset allocation pie chart
- Glass-morphic UI design

### 3. 🎭 Artistic Sentiment Dashboard
- Twitter/Reddit sentiment analysis for stocks
- Generative art visualization based on sentiment
- Heatmap showing market vibe
- AI chatbot for market commentary

## Tech Stack
- **Frontend**: React + Tailwind CSS
- **Visualization**: Chart.js, Three.js for generative effects
- **Real-time Data**: Finnhub API / Alpha Vantage
- **AI**: OpenAI API for sentiment & chatbot
- **State Management**: Zustand
- **Animations**: Framer Motion

## Setup

```bash
npm install
npm run dev
```

## Environment Variables

Create a `.env.local` file:
```
VITE_FINNHUB_API_KEY=your_api_key
VITE_OPENAI_API_KEY=your_api_key
VITE_ALPHA_VANTAGE_API_KEY=your_api_key
```

## Project Structure

```
src/
├── components/
│   ├── Ticker/           # Live stock ticker
│   ├── Portfolio/        # Portfolio tracker
│   ├── Sentiment/        # Sentiment dashboard
│   ├── ChatBot/          # AI market analyst
│   └── Navigation/       # Tab navigation
├── hooks/
│   ├── useStocks.js      # Stock data fetching
│   ├── useSentiment.js   # Sentiment analysis
│   └── usePortfolio.js   # Portfolio management
├── store/
│   └── store.js          # Zustand store
├── utils/
│   ├── api.js            # API calls
│   └── animations.js     # Animation utilities
└── App.jsx
```

## Getting Started

1. Get API keys from:
   - [Finnhub](https://finnhub.io) (free tier available)
   - [OpenAI](https://platform.openai.com)
   - [Alpha Vantage](https://www.alphavantage.co)

2. Run the development server
3. Start building!

## Vibes

This project embraces creative experimentation:
- Smooth, flowing animations
- Unexpected interactions
- Beautiful data visualization
- AI-powered personality
- Playful, immersive experience

Have fun! 🚀
