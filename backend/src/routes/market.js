const express = require('express');
const axios = require('axios');

const router = express.Router();

// Get market data
router.get('/prices', async (req, res) => {
  try {
    const { ids } = req.query;
    const coinList = ids || 'bitcoin,ethereum,cardano,ripple,litecoin';
    
    const response = await axios.get(`${process.env.MARKET_DATA_API}/simple/price`, {
      params: {
        ids: coinList,
        vs_currencies: 'usd',
        include_market_cap: true,
        include_24hr_vol: true,
        include_24hr_change: true
      }
    });

    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch market data' });
  }
});

// Get trending
router.get('/trending', async (req, res) => {
  try {
    const response = await axios.get(`${process.env.MARKET_DATA_API}/search/trending`);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch trending data' });
  }
});

module.exports = router;
