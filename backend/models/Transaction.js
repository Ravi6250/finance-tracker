const mongoose = require('mongoose');

const TransactionSchema = new mongoose.Schema({
  title: {
    type: String,
    trim: true,
    required: [true, 'Please add a title']
  },
  amount: {
    type: Number,
    required: [true, 'Please add an amount']
  },
  date: {
    type: Date,
    required: [true, 'Please add a date']
  },
  category: {
    type: String,
    trim: true,
    required: [true, 'Please add a category']
  },
}, {
  timestamps: true
});

module.exports = mongoose.model('Transaction', TransactionSchema);