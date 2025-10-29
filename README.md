# Vibe Commerce - Mock E-Commerce Cart Application

A full-stack e-commerce shopping cart application built with React, Node.js/Express, and SQLite. This project demonstrates core e-commerce functionality including product browsing, cart management, and checkout processing.

## Project Overview

Vibe Commerce is a mock e-commerce platform designed to showcase full-stack development capabilities. The application handles product display, shopping cart operations, and order processing with a clean, responsive user interface.

## Features

### Frontend (React)
- **Product Grid**: Display 8 mock products with images, descriptions, and prices
- **Add to Cart**: Quantity selector and add-to-cart functionality
- **Shopping Cart**: View cart items, quantities, and totals
- **Checkout Form**: Customer information collection with validation
- **Receipt Modal**: Order confirmation with order details
- **Responsive Design**: Mobile-friendly interface that works on all devices
- **Error Handling**: User-friendly error messages and loading states

### Backend (Node.js/Express)
- **REST API Endpoints**:
  - `GET /api/products` - Retrieve all products
  - `POST /api/cart` - Add items to cart
  - `GET /api/cart` - Retrieve cart contents and total
  - `DELETE /api/cart/:id` - Remove items from cart
  - `POST /api/checkout` - Process checkout and create orders

### Database (SQLite)
- **Products Table**: Store product information
- **Cart Table**: Manage shopping cart items
- **Orders Table**: Store completed orders
- **Order Items Table**: Track items in each order

## Tech Stack

- **Frontend**: React 18, CSS3
- **Backend**: Node.js, Express.js
- **Database**: SQLite3
- **API**: REST with JSON
- **Styling**: Custom CSS with responsive design

## Project Structure

\`\`\`
ecommerce-app/
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── ProductGrid.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── CartItem.jsx
│   │   │   └── CheckoutForm.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.jsx
│   └── package.json
├── backend/
│   ├── server.js
│   ├── ecommerce.db (created on first run)
│   └── package.json
└── README.md
\`\`\`

## Installation and Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
\`\`\`bash
cd backend
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Start the server:
\`\`\`bash
npm start
\`\`\`

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
\`\`\`bash
cd frontend
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Start the development server:
\`\`\`bash
npm start
\`\`\`

The frontend will open at `http://localhost:3000`

## API Documentation

### GET /api/products
Retrieves all available products.

**Response:**
\`\`\`json
[
  {
    "id": 1,
    "name": "Wireless Headphones",
    "description": "Premium noise-cancelling headphones",
    "price": 199.99
  }
]
\`\`\`

### POST /api/cart
Adds an item to the shopping cart.

**Request Body:**
\`\`\`json
{
  "productId": 1,
  "quantity": 2
}
\`\`\`

**Response:**
\`\`\`json
{
  "message": "Item added to cart"
}
\`\`\`

### GET /api/cart
Retrieves all items in the cart with total price.

**Response:**
\`\`\`json
{
  "items": [
    {
      "id": 1,
      "productId": 1,
      "name": "Wireless Headphones",
      "price": 199.99,
      "quantity": 2
    }
  ],
  "total": 399.98
}
\`\`\`

### DELETE /api/cart/:id
Removes an item from the cart.

**Response:**
\`\`\`json
{
  "message": "Item removed from cart"
}
\`\`\`

### POST /api/checkout
Processes the checkout and creates an order.

**Request Body:**
\`\`\`json
{
  "cartItems": [
    {
      "id": 1,
      "productId": 1,
      "name": "Wireless Headphones",
      "price": 199.99,
      "quantity": 2
    }
  ],
  "customerInfo": {
    "name": "John Doe",
    "email": "john@example.com"
  }
}
\`\`\`

**Response:**
\`\`\`json
{
  "orderId": "ORD-1698765432123-ABC123XYZ",
  "customerName": "Jay Vasoya",
  "customerEmail": "vasoyaj10@gmail.com",
  "items": [...],
  "total": 399.98,
  "timestamp": "2024-10-29T12:34:56.789Z"
}
\`\`\`

## Features Implemented

### Core Requirements
- ✅ Product grid with 8 mock items
- ✅ Add to cart functionality with quantity selector
- ✅ Cart view with item management
- ✅ Remove items from cart
- ✅ Cart total calculation
- ✅ Checkout form with name and email
- ✅ Order receipt modal
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ REST API backend
- ✅ SQLite database integration

### Bonus Features
- ✅ Database persistence for products, cart, and orders
- ✅ Comprehensive error handling and validation
- ✅ Email format validation
- ✅ Loading states and user feedback
- ✅ Sticky cart summary on desktop
- ✅ Order ID generation with timestamp
- ✅ CORS support for frontend-backend communication
- ✅ Graceful database shutdown

## Usage Guide

1. **Browse Products**: The home page displays all available products
2. **Add to Cart**: Select quantity and click "Add to Cart"
3. **View Cart**: Click the "Cart" button in the header
4. **Remove Items**: Click the "✕" button on any cart item
5. **Checkout**: Click "Proceed to Checkout" and fill in your information
6. **Confirm Order**: Review your order in the receipt modal

## Error Handling

The application includes comprehensive error handling:
- Invalid email format validation
- Empty cart prevention
- Product availability checking
- Network error handling
- Database error management
- User-friendly error messages

## Responsive Design

The application is fully responsive with breakpoints for:
- **Desktop**: Full layout with sidebar cart summary
- **Tablet**: Adjusted grid and layout
- **Mobile**: Single column layout with optimized touch targets

## Database Schema

### Products Table
\`\`\`sql
CREATE TABLE products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  description TEXT,
  price REAL NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
\`\`\`

### Cart Table
\`\`\`sql
CREATE TABLE cart (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  product_id INTEGER NOT NULL,
  quantity INTEGER NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (product_id) REFERENCES products(id)
)
\`\`\`

### Orders Table
\`\`\`sql
CREATE TABLE orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id TEXT UNIQUE NOT NULL,
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  total REAL NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
\`\`\`

### Order Items Table
\`\`\`sql
CREATE TABLE order_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id TEXT NOT NULL,
  product_id INTEGER NOT NULL,
  product_name TEXT NOT NULL,
  quantity INTEGER NOT NULL,
  price REAL NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(order_id)
)
\`\`\`

## Deployment to GitHub

1. Initialize a git repository:
\`\`\`bash
git init
\`\`\`

2. Add all files:
\`\`\`bash
git add .
\`\`\`

3. Create initial commit:
\`\`\`bash
git commit -m "Initial commit: Full-stack e-commerce cart application"
\`\`\`

4. Add remote repository:
\`\`\`bash
git remote add origin https://github.com/yourusername/ecommerce-cart.git
\`\`\`

5. Push to GitHub:
\`\`\`bash
git branch -M main
git push -u origin main
\`\`\`


### Backend won't start
- Ensure Node.js is installed: `node --version`
- Check if port 5000 is available
- Delete `ecommerce.db` and restart to reset database

### Frontend won't connect to backend
- Verify backend is running on `http://localhost:5000`
- Check CORS is enabled in backend
- Clear browser cache and restart frontend

### Database errors
- Ensure SQLite3 is properly installed: `npm install sqlite3`
- Check file permissions in the backend directory
- Delete `ecommerce.db` to reset database

