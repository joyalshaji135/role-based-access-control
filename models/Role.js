// models/Role.js
const mongoose = require('mongoose');

const roleSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    enum: ['super_admin', 'admin', 'product_manager', 'category_manager', 'viewer']
  },
  description: {
    type: String,
    required: true
  },
  permissions: [{
    module: {
      type: String,
      required: true,
      enum: ['category', 'subcategory', 'product', 'user']
    },
    actions: [{
      type: String,
      enum: ['create', 'read', 'update', 'delete', 'all']
    }]
  }],
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Role', roleSchema);