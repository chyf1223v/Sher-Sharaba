// models/RoleSchema.js

const mongoose = require('mongoose');

const RoleSchema = new mongoose.Schema({
  roleId: {
    type: String,
    required: true,
    unique: true,
  },
  roleName: {
    type: String,
    required: true,
  },
}, {
  timestamps: true 
});

module.exports = mongoose.model('RoleUsers', RoleSchema);
