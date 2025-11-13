// scripts/autoSeed.js
const mongoose = require('mongoose');
const Role = require('../models/Role');
const User = require('../models/User');
const Category = require('../models/Category');
const SubCategory = require('../models/SubCategory');
const Product = require('../models/Product');

const autoSeed = async () => {
  try {
    console.log('🌱 Starting automatic database seeding...');

    // 1. Seed Roles (only if they don't exist)
    console.log('📋 Checking and seeding roles...');
    const roles = [
      {
        name: 'super_admin',
        description: 'Super Administrator with all permissions across all modules',
        permissions: [
          { module: 'category', actions: ['create', 'read', 'update', 'delete', 'all'] },
          { module: 'subcategory', actions: ['create', 'read', 'update', 'delete', 'all'] },
          { module: 'product', actions: ['create', 'read', 'update', 'delete', 'all'] },
          { module: 'user', actions: ['create', 'read', 'update', 'delete', 'all'] }
        ]
      },
      {
        name: 'admin',
        description: 'Administrator with management permissions for content',
        permissions: [
          { module: 'category', actions: ['create', 'read', 'update', 'delete', 'all'] },
          { module: 'subcategory', actions: ['create', 'read', 'update', 'delete', 'all'] },
          { module: 'product', actions: ['create', 'read', 'update', 'delete', 'all'] },
          { module: 'user', actions: ['read'] }
        ]
      },
      {
        name: 'product_manager',
        description: 'User with product management permissions',
        permissions: [
          { module: 'category', actions: ['read'] },
          { module: 'subcategory', actions: ['read'] },
          { module: 'product', actions: ['create', 'read', 'update'] }
        ]
      },
      {
        name: 'category_manager',
        description: 'User with category and subcategory management permissions',
        permissions: [
          { module: 'category', actions: ['create', 'read', 'update'] },
          { module: 'subcategory', actions: ['create', 'read', 'update'] },
          { module: 'product', actions: ['read'] }
        ]
      },
      {
        name: 'viewer',
        description: 'Regular user with view-only permissions',
        permissions: [
          { module: 'category', actions: ['read'] },
          { module: 'subcategory', actions: ['read'] },
          { module: 'product', actions: ['read'] }
        ]
      }
    ];

    let createdRoles = [];
    for (const roleData of roles) {
      const existingRole = await Role.findOne({ name: roleData.name });
      if (!existingRole) {
        const role = await Role.create(roleData);
        createdRoles.push(role);
        console.log(`   ✅ Created role: ${role.name}`);
      } else {
        createdRoles.push(existingRole);
        console.log(`   ⚡ Role already exists: ${existingRole.name}`);
      }
    }

    // 2. Create Super Admin User (only if doesn't exist)
    console.log('👤 Checking and creating super admin user...');
    const superAdminRole = await Role.findOne({ name: 'super_admin' });
    
    let adminUser = await User.findOne({ email: 'admin@rbac.com' });
    if (!adminUser) {
      adminUser = await User.create({
        name: 'System Administrator',
        email: 'admin@rbac.com',
        password: 'Admin123!',
        role: superAdminRole._id
      });
      console.log('✅ Super admin user created');
      console.log('   Email: admin@rbac.com');
      console.log('   Password: Admin123!');
      console.log('⚠️  Please change the password after first login!');
    } else {
      console.log('✅ Super admin user already exists');
      console.log('   Email: admin@rbac.com');
    }

    // 2. Create Product Manager User (only if doesn't exist)
    console.log('👤 Checking and creating product manager user...');
    const productManagerRole = await Role.findOne({ name: 'product_manager' });
    
    let productManagerUser = await User.findOne({ email: 'product_manager@rbac.com' });
    if (!productManagerUser) {
      productManagerUser = await User.create({
        name: 'Product Manager',
        email: 'product_manager@rbac.com',
        password: 'Product123!',
        role: productManagerRole._id
      });
      console.log('✅ Product manager user created');
      console.log('   Email: product_manager@rbac.com');
      console.log('   Password: Product123!');
      console.log('⚠️  Please change the password after first login!');
    } else {
      console.log('✅ Product manager user already exists');
      console.log('   Email: product_manager@rbac.com');
    }

    // 2. Create Category Manager User (only if doesn't exist)
    console.log('👤 Checking and creating category manager user...');
    const categoryManagerRole = await Role.findOne({ name: 'category_manager' });
    
    let categoryManagerUser = await User.findOne({ email: 'category_manager@rbac.com' });
    if (!categoryManagerUser) {
      categoryManagerUser = await User.create({
        name: 'Category Manager',
        email: 'category_manager@rbac.com',
        password: 'Category123!',
        role: categoryManagerRole._id
      });
      console.log('✅ Category manager user created');
      console.log('   Email: category_manager@rbac.com');
      console.log('   Password: Category123!');
      console.log('⚠️  Please change the password after first login!');
    } else {
      console.log('✅ Category manager user already exists');
      console.log('   Email: category_manager@rbac.com');
    }

    // 2. Create Viewer User (only if doesn't exist)
    console.log('👤 Checking and creating viewer user...');
    const viewerRole = await Role.findOne({ name: 'viewer' });
    
    let viewerUser = await User.findOne({ email: 'viewer@rbac.com' });
    if (!viewerUser) {
      viewerUser = await User.create({
        name: 'Viewer',
        email: 'viewer@rbac.com',
        password: 'Viewer123!',
        role: viewerRole._id
      });
      console.log('✅ Viewer user created');
      console.log('   Email: viewer@rbac.com');
      console.log('   Password: Viewer123!');
      console.log('⚠️  Please change the password after first login!');
    } else {
      console.log('✅ Viewer user already exists');
      console.log('   Email: viewer@rbac.com');
    }

    // 3. Seed Sample Categories (only if they don't exist)
    console.log('📁 Checking and seeding sample categories...');
    const categories = [
      {
        name: 'Electronics',
        description: 'Electronic devices and gadgets',
        createdBy: adminUser._id
      },
      {
        name: 'Clothing',
        description: 'Fashion and apparel items',
        createdBy: adminUser._id
      },
      {
        name: 'Books',
        description: 'Various books and publications',
        createdBy: adminUser._id
      }
    ];

    let createdCategories = [];
    for (const categoryData of categories) {
      const existingCategory = await Category.findOne({ name: categoryData.name });
      if (!existingCategory) {
        const category = await Category.create(categoryData);
        createdCategories.push(category);
        console.log(`   ✅ Created category: ${category.name}`);
      } else {
        createdCategories.push(existingCategory);
        console.log(`   ⚡ Category already exists: ${existingCategory.name}`);
      }
    }

    // 4. Seed Sample SubCategories (only if they don't exist)
    console.log('📂 Checking and seeding sample subcategories...');
    const electronicsCategory = await Category.findOne({ name: 'Electronics' });
    const clothingCategory = await Category.findOne({ name: 'Clothing' });
    const booksCategory = await Category.findOne({ name: 'Books' });

    const subCategories = [
      {
        name: 'Smartphones',
        description: 'Mobile phones and smartphones',
        category: electronicsCategory._id,
        createdBy: adminUser._id
      },
      {
        name: 'Laptops',
        description: 'Laptop computers and accessories',
        category: electronicsCategory._id,
        createdBy: adminUser._id
      },
      {
        name: 'Men Clothing',
        description: 'Clothing for men',
        category: clothingCategory._id,
        createdBy: adminUser._id
      },
      {
        name: 'Women Clothing',
        description: 'Clothing for women',
        category: clothingCategory._id,
        createdBy: adminUser._id
      },
      {
        name: 'Fiction',
        description: 'Fictional books and novels',
        category: booksCategory._id,
        createdBy: adminUser._id
      },
      {
        name: 'Non-Fiction',
        description: 'Non-fictional books',
        category: booksCategory._id,
        createdBy: adminUser._id
      }
    ];

    let createdSubCategories = [];
    for (const subCatData of subCategories) {
      const existingSubCat = await SubCategory.findOne({ 
        name: subCatData.name, 
        category: subCatData.category 
      });
      if (!existingSubCat) {
        const subCategory = await SubCategory.create(subCatData);
        createdSubCategories.push(subCategory);
        console.log(`   ✅ Created subcategory: ${subCategory.name}`);
      } else {
        createdSubCategories.push(existingSubCat);
        console.log(`   ⚡ Subcategory already exists: ${existingSubCat.name}`);
      }
    }

    // 5. Seed Sample Products (only if they don't exist)
    console.log('📦 Checking and seeding sample products...');
    const smartphonesSubCat = await SubCategory.findOne({ name: 'Smartphones' });
    const laptopsSubCat = await SubCategory.findOne({ name: 'Laptops' });
    const fictionSubCat = await SubCategory.findOne({ name: 'Fiction' });

    const products = [
      {
        name: 'iPhone 14 Pro',
        description: 'Latest Apple smartphone with advanced features',
        price: 999,
        category: electronicsCategory._id,
        subCategory: smartphonesSubCat._id,
        sku: 'IP14PRO-001',
        stock: 50,
        createdBy: adminUser._id
      },
      {
        name: 'MacBook Pro 16"',
        description: 'Powerful laptop for professionals',
        price: 2399,
        category: electronicsCategory._id,
        subCategory: laptopsSubCat._id,
        sku: 'MBP16-001',
        stock: 25,
        createdBy: adminUser._id
      },
      {
        name: 'The Great Gatsby',
        description: 'Classic fictional novel by F. Scott Fitzgerald',
        price: 12.99,
        category: booksCategory._id,
        subCategory: fictionSubCat._id,
        sku: 'BOOK-FIC-001',
        stock: 100,
        createdBy: adminUser._id
      }
    ];

    let createdProducts = [];
    for (const productData of products) {
      const existingProduct = await Product.findOne({ sku: productData.sku });
      if (!existingProduct) {
        const product = await Product.create(productData);
        createdProducts.push(product);
        console.log(`   ✅ Created product: ${product.name}`);
      } else {
        createdProducts.push(existingProduct);
        console.log(`   ⚡ Product already exists: ${existingProduct.name}`);
      }
    }

    console.log('🎉 Database seeding completed successfully!');
    console.log('\n📊 Seeding Summary:');
    console.log(`   Roles: ${createdRoles.length}`);
    console.log(`   Categories: ${createdCategories.length}`);
    console.log(`   SubCategories: ${createdSubCategories.length}`);
    console.log(`   Products: ${createdProducts.length}`);
    
    if (adminUser) {
      console.log('\n🔑 Default Login Credentials:');
      console.log('   Email: admin@rbac.com');
      console.log('   Password: Admin123!');
    }

  } catch (error) {
    console.error('❌ Error during database seeding:', error.message);
    // Don't throw the error, just log it and continue
    console.log('⚠️  Continuing server startup despite seeding errors...');
  }
};

module.exports = autoSeed;