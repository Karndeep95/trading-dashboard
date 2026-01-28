# SPY Options Trading Dashboard

A real-time decision support tool for SPY options trading.

## Quick Start

### Step 1: Install Node.js (if you don't have it)
Download from: https://nodejs.org
(Choose the LTS version)

### Step 2: Run the Server
1. Open Command Prompt (Windows) or Terminal (Mac/Linux)
2. Navigate to this folder:
   ```
   cd path/to/trading-dashboard
   ```
3. Start the server:
   ```
   node server.js
   ```

### Step 3: Open the Dashboard
Open your browser and go to:
```
http://localhost:3000
```

## Features

- **Real-time SPY/QQQ/VIX data** via Finnhub API
- **Options Bias Engine** - Calculates Call/Put/No-Trade signals
- **Confidence scoring** with reasoning
- **Live candlestick charts** (5m, 15m, 1H)
- **VWAP, ATR, Volume analysis**
- **Session timing** (Pre-market, Open, Lunch Chop, Power Hour)
- **Pre-trade checklist**
- **News & catalyst warnings**

## Files

- `index.html` - The dashboard (also works standalone but without live data)
- `server.js` - Local proxy server for Finnhub API

## Troubleshooting

**"node is not recognized"**
- Node.js is not installed. Download from https://nodejs.org

**No data showing**
- Make sure the server is running (you should see the startup message)
- Check if market is open (data updates during trading hours)

**Port 3000 in use**
- Edit server.js and change PORT to 3001 or another number

## Disclaimer

This is a decision-support tool only — NOT financial advice. 
All scenarios are probabilistic estimates, not predictions or guarantees.
Options trading involves substantial risk of loss.
