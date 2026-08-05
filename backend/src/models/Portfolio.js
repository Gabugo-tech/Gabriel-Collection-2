const mongoose = require('mongoose');

const portfolioSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  holdings: [{
    symbol: String,
    name: String,
    quantity: Number,
    purchasePrice: Number,
    currentPrice: Number,
    purchaseDate: Date,
    value: Number
  }],
  totalValue: {
    type: Number,
    default: 0
  },
  cashBalance: {
    type: Number,
    default: 0
  },
  dailyGain: {
    type: Number,
    default: 0
  },
  dailyGainPercent: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Portfolio', portfolioSchema);
