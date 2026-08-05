const express = require('express');
const Portfolio = require('../models/Portfolio');
const Transaction = require('../models/Transaction');
const auth = require('../middleware/auth');

const router = express.Router();

// Get portfolio
router.get('/', auth, async (req, res) => {
  try {
    let portfolio = await Portfolio.findOne({ userId: req.userId });
    
    if (!portfolio) {
      portfolio = new Portfolio({ userId: req.userId });
      await portfolio.save();
    }
    
    res.json(portfolio);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Buy stock
router.post('/buy', auth, async (req, res) => {
  try {
    const { symbol, quantity, price } = req.body;
    
    let portfolio = await Portfolio.findOne({ userId: req.userId });
    if (!portfolio) {
      portfolio = new Portfolio({ userId: req.userId });
    }

    const amount = quantity * price;
    if (portfolio.cashBalance < amount) {
      return res.status(400).json({ error: 'Insufficient balance' });
    }

    // Add to holdings
    const existingHolding = portfolio.holdings.find(h => h.symbol === symbol);
    if (existingHolding) {
      existingHolding.quantity += quantity;
      existingHolding.value = existingHolding.quantity * existingHolding.currentPrice;
    } else {
      portfolio.holdings.push({ symbol, quantity, purchasePrice: price, currentPrice: price, purchaseDate: new Date(), value: amount });
    }

    portfolio.cashBalance -= amount;
    await portfolio.save();

    // Record transaction
    const transaction = new Transaction({
      userId: req.userId,
      type: 'buy',
      symbol,
      quantity,
      price,
      amount
    });
    await transaction.save();

    res.json({ message: 'Buy order completed', portfolio });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get transactions
router.get('/transactions', auth, async (req, res) => {
  try {
    const transactions = await Transaction.find({ userId: req.userId }).sort({ createdAt: -1 });
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
