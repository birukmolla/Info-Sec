'use strict';
const crypto = require('crypto');

// 1. Temporary In-Memory "Database"
let stockLikes = {}; 

async function getStockData(symbol) {
  try {
    const response = await fetch(`https://stock-price-checker-proxy.freecodecamp.rocks/v1/stock/${symbol}/quote`);
    const data = await response.json();
    return { symbol: data.symbol, price: data.latestPrice };
  } catch (e) {
    return { symbol: symbol.toUpperCase(), price: 0 };
  }
}

module.exports = function (app) {
  app.route('/api/stock-prices')
    .get(async (req, res) => {
      let { stock, like } = req.query;
      // Anonymize IP
      const hashedIp = crypto.createHash('sha256').update(req.ip).digest('hex');

      if (Array.isArray(stock)) {
        const [data1, data2] = await Promise.all([
          getStockData(stock[0]),
          getStockData(stock[1])
        ]);

        // Initialize likes if they don't exist
        if (!stockLikes[data1.symbol]) stockLikes[data1.symbol] = new Set();
        if (!stockLikes[data2.symbol]) stockLikes[data2.symbol] = new Set();

        if (like === 'true' || like === true) {
          stockLikes[data1.symbol].add(hashedIp);
          stockLikes[data2.symbol].add(hashedIp);
        }

        const likes1 = stockLikes[data1.symbol].size;
        const likes2 = stockLikes[data2.symbol].size;

        return res.json({
          stockData: [
            { stock: data1.symbol, price: data1.price, rel_likes: likes1 - likes2 },
            { stock: data2.symbol, price: data2.price, rel_likes: likes2 - likes1 }
          ]
        });
      } else {
        const data = await getStockData(stock);
        if (!stockLikes[data.symbol]) stockLikes[data.symbol] = new Set();

        if (like === 'true' || like === true) {
          stockLikes[data.symbol].add(hashedIp);
        }

        res.json({
          stockData: { 
            stock: data.symbol, 
            price: data.latestPrice || data.price, 
            likes: stockLikes[data.symbol].size 
          }
        });
      }
    });
};