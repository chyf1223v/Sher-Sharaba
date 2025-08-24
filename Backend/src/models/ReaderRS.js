const mongoose = require('mongoose');

const ReaderSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Please use a valid email address']
  },
  mobile: {
    type: String,
    required: true,
    unique: true,
    match: [/^\d{10,15}$/, 'Mobile number must be between 10-15 digits']
  },
  interestedIn: {
    type: String,
    required: true,
    enum: ['POETRY', 'STORY', 'NOVEL']
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
  ,
  role: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Role',
  },
  permissions: [String],
});

module.exports = mongoose.model('Reader', ReaderSchema);
