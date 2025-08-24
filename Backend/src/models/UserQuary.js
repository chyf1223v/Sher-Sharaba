const mongoose = require('mongoose');

const userQuerySchema = new mongoose.Schema({
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true,
  },
  role: {
    type: String,
    required: [true, 'Role is required'],
    trim: true,
  },
  permissions: {
    type: [String],
    required: [true, 'Permissions are required'],
    default: [],
  },
}, { 
  timestamps: true 
});

const UserQuery = mongoose.model('UserQuery', userQuerySchema);
module.exports = UserQuery;
