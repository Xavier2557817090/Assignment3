/*
 * File: server.js
 * Student: Xu Binhang (徐斌航), StudentID: 2024110514
 * Date: 2026-12-06
 * Course: COMP229 - Web Application Development, Assignment 3
 * Description: Entry point of the Marketplace (Dress Store) Node.js application.
 *              Configures the Express web server, connects to MongoDB via Mongoose,
 *              registers the REST API routes and the EJS web page routes.
 */

require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./app/models');

const app = express();

/* ---------- Section: Global middleware ---------- */
app.use(cors());                                  // allow cross-origin requests (Postman / front-end)
app.use(express.json());                          // parse JSON request bodies
app.use(express.urlencoded({ extended: true }));  // parse URL-encoded form bodies

/* ---------- Section: View engine & static assets ---------- */
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

/* ---------- Section: MongoDB connection ---------- */
db.mongoose
  .connect(db.url)
  .then(() => {
    console.log('[OK] Connected to MongoDB database: Marketplace');
  })
  .catch((err) => {
    console.error('[ERROR] Cannot connect to MongoDB:', err.message);
    console.error('        Make sure mongod is running on the URI in .env');
  });

/* ---------- Section: Routes ---------- */
// Simple root route so the browser shows a friendly landing page.
app.get('/', (req, res) => {
  res.redirect('/products');
});

// EJS web page: display all products (Assignment requirement: 15 marks).
require('./app/routes/web.routes')(app);

// REST API: full CRUD for products (Assignment requirement: 30 marks).
require('./app/routes/product.routes')(app);

/* ---------- Section: Start the Express web server ---------- */
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`[OK] Marketplace server is running at http://localhost:${PORT}`);
  console.log(`     EJS page : http://localhost:${PORT}/products`);
  console.log(`     REST API : http://localhost:${PORT}/api/products`);
});

module.exports = app;
