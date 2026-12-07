# COMP229 — Assignment 3: Marketplace (Dress Store) REST API

**Student:** Xu Binhang (徐斌航)  **StudentID:** 2024110514
**Course:** COMP229 – Web Application Development
**Stack:** Node.js · Express.js · MongoDB (Mongoose ODM) · EJS · CORS

A Node.js/Express application that exports REST APIs for an Online Dress Store,
interacts with a MongoDB database named **Marketplace** through Mongoose, and
renders all products on an EJS web page. *(Front-end beyond the EJS page is not
part of this assignment.)*

---

## 1. Database design

| Item | Value |
|------|-------|
| Database | `Marketplace` |
| Connection string (URI) | `mongodb://127.0.0.1:27017/Marketplace` |
| Collection `product` | `name: String`, `description: String`, `price: Number`, `quantity: Number`, `category: String` (+ `published: Boolean` for the published endpoint) |
| Collection `categories` | `name: String` — values: `Men`, `Women`, `teens` |

The `.env` file holds `MONGODB_URI` and `PORT`. For MongoDB Atlas, replace the
URI with your `mongodb+srv://...` connection string.

---

## 2. Project structure (Express + MVC layers)

```
marketplace/
├── server.js                          Express web server entry point
├── seed.js                            Creates DB, collections & sample data
├── package.json                       Dependencies & npm scripts
├── .env / .env.example                MongoDB URI & port configuration
├── app/
│   ├── config/db.config.js            MongoDB connection configuration
│   ├── models/
│   │   ├── product.model.js           Product Mongoose schema/model
│   │   ├── category.model.js          Category Mongoose schema/model
│   │   └── index.js                  Model registry & DB URI
│   ├── controllers/
│   │   ├── product.controller.js      CRUD business logic for products
│   │   └── web.controller.js          Logic for the EJS product page
│   └── routes/
│       ├── product.routes.js          REST API endpoints
│       └── web.routes.js              EJS web page routes
├── views/products.ejs                 EJS page displaying all products
├── public/css/style.css               Custom page styles
└── README.md
```

---

## 3. How to run in Visual Studio Code

**Prerequisites:** Node.js and a running MongoDB server (local Community Server
on port `27017`, or a MongoDB Atlas cluster).

1. Open this folder in VS Code: **File → Open Folder… → marketplace**
2. Open a terminal: **Terminal → New Terminal** (or `` Ctrl + ` ``)
3. Install the modules (`express`, `mongoose`, `cors`, `dotenv`, `ejs`):
   ```
   npm install
   ```
4. Load the sample data (creates the `Marketplace` DB, both collections, the
   three categories and six sample products):
   ```
   npm run seed
   ```
5. Start the Express web server:
   ```
   npm start
   ```
6. Open a browser and visit:
   - Web page (all products): **http://localhost:3000/products**
   - REST API (JSON): **http://localhost:3000/api/products**

### Starting MongoDB locally (portable / no-install edition)

If MongoDB is not installed as a Windows service, start the portable server:

```
mongod --dbpath "C:\path\to\mongodb-data"
```

Keep that terminal open while the app runs. Use **MongoDB Compass** with
`mongodb://127.0.0.1:27017` to view/screenshot the `Marketplace` database.

---

## 4. REST API reference

Base URL: `http://localhost:3000/api`

| Method | URL | Action |
|--------|-----|--------|
| GET | `/products` | get all Products |
| GET | `/products?name=[kw]` | find all Products whose name contains `kw` |
| GET | `/products/published` | find all published Products |
| GET | `/products/:id` | get Product by id |
| POST | `/products` | add new Product |
| PUT | `/products/:id` | update Product by id |
| DELETE | `/products/:id` | remove Product by id |
| DELETE | `/products` | remove all Products |
| GET | `/categories` | get all Categories |

**POST / PUT request body (JSON):**
```json
{
  "name": "Linen Summer Shirt",
  "description": "Breathable short sleeve shirt.",
  "price": 45.00,
  "quantity": 20,
  "category": "Men",
  "published": true
}
```

Test these endpoints with **Postman**, **Thunder Client** (VS Code extension),
or `curl`, and capture screenshots for the submission document.

---

## 5. Submission

According to the assignment brief, submit:

1. A **zip archive** of the Marketplace project files (excluding `node_modules`).
2. A **link to GitHub** (5 marks).
3. A **Word document** showing the required screenshots:
   - MongoDB database `Marketplace` with the `product` and `categories` collections
   - The connection string / URI
   - The Express app running in the browser
   - REST API test results (Postman / Thunder Client)
   - The EJS page showing all products
