// src/models/Role.js
const mongoose = require('mongoose');

const roleSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  permissions: [{
    type: String,
    enum: [
      "Dashbord", "AdminPro", "allView", "featuredSection", "FeaturredAuthor", 
      "addFeatured", "YoungAuthors", "events", "GoogleForm", "media", 
      "connect", "addMedia", "requests", "Magazine", "ReaderRequset", 
      "Poem", "Story", "Novelist", "addWriter", "pendingWriter", "writeUp", 
      "addWriteUp", "AllUsers", "TabbedAccordion", "Roles"
    ],
    default: []
  }]
});

module.exports = mongoose.model('Role', roleSchema);
