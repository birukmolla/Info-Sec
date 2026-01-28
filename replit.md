# Stock Price Checker

## Overview
A freeCodeCamp Information Security project - Nasdaq Stock Price Checker API built with Node.js and Express.

## Project Structure
- `server.js` - Main Express server entry point
- `routes/api.js` - API routes for stock price checking
- `routes/fcctesting.js` - freeCodeCamp testing routes
- `views/index.html` - Frontend interface
- `public/` - Static assets (CSS, client-side JS)
- `tests/` - Functional tests

## Setup
- Node.js 20
- Express server running on port 5000
- Dependencies managed via npm

## Running the App
```bash
npm start
```

## API Endpoints
- `GET /api/stock-prices?stock=GOOG` - Get single stock price
- `GET /api/stock-prices?stock=GOOG&like=true` - Like a stock
- `GET /api/stock-prices?stock=GOOG&stock=MSFT` - Compare two stocks
- `GET /api/stock-prices?stock=GOOG&stock=MSFT&like=true` - Compare and like both

## Recent Changes
- 2026-01-28: Configured for Replit environment, set server to listen on 0.0.0.0:5000
