const mongoose = require('mongoose');

const SubmissionSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Please use a valid email address'],
  },
  mobile: {
    type: String,
    required: true,
    trim: true,
  },
  writeUp: {
    type: String,
    required: true,
  },
  genre: {
    type: String,
    required: true,
  },
  theme: {
    type: String,
    required: true,
  },
  address: {
    type: String,
    required: true,
  },
  lastPublishDate: {
    type: Date,
    required: true,
  },
  referenceFrom: {
    type: String,
    required: true,
  },
  payNow: {
    type: Boolean,
    default: false,
  }
}, { timestamps: true });

module.exports = mongoose.model('Submission', SubmissionSchema);
