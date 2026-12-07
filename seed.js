/*
 * File: seed.js
 * Student: Xu Binhang (徐斌航), StudentID: 2024110514
 * Date: 2026-12-06
 * Course: COMP229 - Web Application Development, Assignment 3
 * Description: One-time setup script. Creates the "Marketplace" database with
 *              the "product" and "categories" collections and loads the
 *              required categories (Men, Women, teens) plus sample products.
 *              Run once with:  npm run seed
 */

require('dotenv').config();

const mongoose = require('mongoose');
const db       = require('./app/models');
const Product  = db.products;
const Category = db.categories;

/* ---------- Section: Sample data ---------- */
const categoryData = [
  { name: 'Men' },
  { name: 'Women' },
  { name: 'teens' }
];

const productData = [
  {
    name: 'Classic Oxford Shirt',
    description: 'Slim-fit long sleeve cotton shirt for business casual wear.',
    price: 49.99, quantity: 40, category: 'Men', published: true
  },
  {
    name: 'Slim Fit Denim Jeans',
    description: 'Stretch denim jeans with a modern tapered cut.',
    price: 69.50, quantity: 25, category: 'Men', published: true
  },
  {
    name: 'Floral Summer Dress',
    description: 'Lightweight midi dress with a floral print.',
    price: 59.99, quantity: 32, category: 'Women', published: true
  },
  {
    name: 'Wool Blend Overcoat',
    description: 'Warm tailored overcoat for the autumn and winter season.',
    price: 129.00, quantity: 12, category: 'Women', published: false
  },
  {
    name: 'Graphic Cotton Hoodie',
    description: 'Soft pullover hoodie with a printed graphic design.',
    price: 39.99, quantity: 55, category: 'teens', published: true
  },
  {
    name: 'Casual Cargo Shorts',
    description: 'Relaxed-fit shorts with multiple utility pockets.',
    price: 29.99, quantity: 48, category: 'teens', published: false
  }
];

/* ---------- Section: Seed the database ---------- */
const seedDatabase = async () => {
  try {
    await mongoose.connect(db.url);
    console.log('[OK] Connected to MongoDB:', db.url);

    // Explicitly create both collections so they are visible in MongoDB Compass
    // even before any document is inserted (helps with the required screenshots).
    const existing = await mongoose.connection.db.listCollections().toArray();
    const names = existing.map((c) => c.name);
    if (!names.includes('product'))    await mongoose.connection.db.createCollection('product');
    if (!names.includes('categories')) await mongoose.connection.db.createCollection('categories');
    console.log('[OK] Collections ready: product, categories');

    // Reset data so running the seed twice does not create duplicates.
    await Category.deleteMany({});
    await Product.deleteMany({});
    console.log('[OK] Cleared existing documents.');

    const savedCategories = await Category.insertMany(categoryData);
    const savedProducts   = await Product.insertMany(productData);
    console.log(`[OK] Inserted ${savedCategories.length} categories: Men, Women, teens`);
    console.log(`[OK] Inserted ${savedProducts.length} sample products.`);
    console.log('[DONE] Marketplace database is ready. Start the app with: npm start');
  } catch (err) {
    console.error('[ERROR] Seeding failed:', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
    console.log('[OK] Database connection closed.');
  }
};

seedDatabase();
