// scripts/resetDatabase.js
const mongoose = require('mongoose');
const Role = require('../models/Role');
const User = require('../models/User');
const Category = require('../models/Category');
const SubCategory = require('../models/SubCategory');
const Product = require('../models/Product');
require('dotenv').config();

const resetDatabase = async () => {
  try {
    console.log('🔗 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB connected successfully');

    console.log('🗑️  Clearing all existing data...');
    
    // Clear data in order to avoid foreign key constraints
    await Product.deleteMany({});
    console.log('   ✅ Products cleared');
    
    await SubCategory.deleteMany({});
    console.log('   ✅ SubCategories cleared');
    
    await Category.deleteMany({});
    console.log('   ✅ Categories cleared');
    
    await User.deleteMany({});
    console.log('   ✅ Users cleared');
    
    await Role.deleteMany({});
    console.log('   ✅ Roles cleared');

    console.log('🎯 Database reset completed!');
    console.log('🚀 Now restart the server to auto-seed fresh data.');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error resetting database:', error);
    process.exit(1);
  }
};

// Run if called directly
if (require.main === module) {
  resetDatabase();
}

module.exports = resetDatabase;