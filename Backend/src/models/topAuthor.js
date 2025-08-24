const mongoose = require('mongoose');

const TopAuthorSchema = new mongoose.Schema({
  TopAuth: {
    type: [String], 
    required: true,
  },
});

module.exports = mongoose.model('TopAuth', TopAuthorSchema);
