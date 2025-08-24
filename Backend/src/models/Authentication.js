const mongoose = require('mongoose');

const Authentication = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
  },
  email: {
    type: String, // ✅ Fixed typo here
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    default: 'user',
  },
}, 
{
  timestamps: true, 
});

module.exports = mongoose.model('AuthUser', Authentication);
