const express = require("express")
const cors = require("cors")
const sqlite3 = require("sqlite3").verbose()
const path = require("path")

const app = express()
const PORT = 5000

// Middleware
app.use(cors())
app.use(express.json())

app.use("/images", express.static(path.join(__dirname, "public/images")))


// Database setup
const dbPath = path.join(__dirname, "ecommerce.db")
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("Database connection error:", err)
  } else {
    console.log("Connected to SQLite database")
    initializeDatabase()
  }
})

// Initialize database tables
function initializeDatabase() {
  db.serialize(() => {
    // Products table
    // db.run(`
    //   CREATE TABLE IF NOT EXISTS products (
    //     id INTEGER PRIMARY KEY AUTOINCREMENT,
    //     name TEXT NOT NULL,
    //     description TEXT,
    //     price REAL NOT NULL,
    //     created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    //   )
    // `)

    db.run(`
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    price REAL NOT NULL,
    image_url TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`)


    // Cart table
    db.run(`
      CREATE TABLE IF NOT EXISTS cart (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        product_id INTEGER NOT NULL,
        quantity INTEGER NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (product_id) REFERENCES products(id)
      )
    `)

    // Orders table
    db.run(`
      CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        order_id TEXT UNIQUE NOT NULL,
        customer_name TEXT NOT NULL,
        customer_email TEXT NOT NULL,
        total REAL NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `)

    // Order items table
    db.run(`
      CREATE TABLE IF NOT EXISTS order_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        order_id TEXT NOT NULL,
        product_id INTEGER NOT NULL,
        product_name TEXT NOT NULL,
        quantity INTEGER NOT NULL,
        price REAL NOT NULL,
        FOREIGN KEY (order_id) REFERENCES orders(order_id)
      )
    `)

    // Seed products if table is empty
    db.get("SELECT COUNT(*) as count FROM products", (err, row) => {
      if (row.count === 0) {
        seedProducts()
      }
    })
  })
}

// Seed mock products
// function seedProducts() {
//   const products = [
//     { name: "Wireless Headphones", description: "Premium noise-cancelling headphones", price: 199.99 },
//     { name: "USB-C Cable", description: "High-speed USB-C charging cable", price: 19.99 },
//     { name: "Phone Stand", description: "Adjustable phone stand for desk", price: 24.99 },
//     { name: "Portable Charger", description: "20000mAh portable power bank", price: 49.99 },
//     { name: "Screen Protector", description: "Tempered glass screen protector", price: 14.99 },
//     { name: "Phone Case", description: "Durable protective phone case", price: 29.99 },
//     { name: "Keyboard", description: "Mechanical wireless keyboard", price: 89.99 },
//     { name: "Mouse", description: "Ergonomic wireless mouse", price: 39.99 },
//   ]

//   const stmt = db.prepare("INSERT INTO products (name, description, price) VALUES (?, ?, ?)")
//   products.forEach((product) => {
//     stmt.run(product.name, product.description, product.price)
//   })
//   stmt.finalize()
//   console.log("Products seeded successfully")
// }

function seedProducts() {
  const products = [
    { name: "Wireless Headphones", description: "Premium noise-cancelling headphones", price: 199.99, image_url: "/images/headphones.jpg" },
    { name: "USB-C Cable", description: "High-speed USB-C charging cable", price: 19.99, image_url: "/images/usb-c.jpg" },
    { name: "Phone Stand", description: "Adjustable phone stand for desk", price: 24.99, image_url: "/images/stand.jpg" },
    { name: "Portable Charger", description: "20000mAh portable power bank", price: 49.99, image_url: "/images/powerbank.jpg" },
    { name: "Screen Protector", description: "Tempered glass screen protector", price: 14.99, image_url: "/images/screen.jpg" },
    { name: "Phone Case", description: "Durable protective phone case", price: 29.99, image_url: "/images/case.jpg" },
    { name: "Keyboard", description: "Mechanical wireless keyboard", price: 89.99, image_url: "/images/keyboard.jpg" },
    { name: "Mouse", description: "Ergonomic wireless mouse", price: 39.99, image_url: "/images/mouse.jpg" },
  ]

  const stmt = db.prepare("INSERT INTO products (name, description, price, image_url) VALUES (?, ?, ?, ?)")
  products.forEach((product) => {
    stmt.run(product.name, product.description, product.price, product.image_url)
  })
  stmt.finalize()
  console.log("Products seeded successfully")
}


// Routes

// GET /api/products - Get all products
app.get("/api/products", (req, res) => {
  db.all("SELECT * FROM products", (err, rows) => {
    if (err) {
      return res.status(500).json({ error: "Failed to fetch products" })
    }
    res.json(rows)
  })
})

// GET /api/cart - Get cart items and total
// app.get("/api/cart", (req, res) => {
//   db.all(
//     `
//     SELECT c.id, p.id as product_id, p.name, p.price, c.quantity
//     FROM cart c
//     JOIN products p ON c.product_id = p.id
//   `,
//     (err, rows) => {
//       if (err) {
//         return res.status(500).json({ error: "Failed to fetch cart" })
//       }

//       const items = rows.map((row) => ({
//         id: row.id,
//         productId: row.product_id,
//         name: row.name,
//         price: row.price,
//         quantity: row.quantity,
//       }))

//       const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

//       res.json({ items, total })
//     },
//   )
// })

app.get("/api/cart", (req, res) => {
  db.all(
    `
    SELECT c.id, p.id as product_id, p.name, p.price, p.image_url, c.quantity
    FROM cart c
    JOIN products p ON c.product_id = p.id
  `,
    (err, rows) => {
      if (err) {
        return res.status(500).json({ error: "Failed to fetch cart" })
      }

      const items = rows.map((row) => ({
        id: row.id,
        productId: row.product_id,
        name: row.name,
        price: row.price,
        quantity: row.quantity,
        image_url: row.image_url,  
      }))

      const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

      res.json({ items, total })
    },
  )
})


// POST /api/cart - Add item to cart
app.post("/api/cart", (req, res) => {
  const { productId, quantity } = req.body

  if (!productId || !quantity || quantity < 1) {
    return res.status(400).json({ error: "Invalid product ID or quantity" })
  }

  // Check if product exists
  db.get("SELECT id FROM products WHERE id = ?", [productId], (err, product) => {
    if (err || !product) {
      return res.status(404).json({ error: "Product not found" })
    }

    // Check if item already in cart
    db.get("SELECT id, quantity FROM cart WHERE product_id = ?", [productId], (err, cartItem) => {
      if (cartItem) {
        // Update quantity
        const newQuantity = cartItem.quantity + quantity
        db.run("UPDATE cart SET quantity = ? WHERE id = ?", [newQuantity, cartItem.id], (err) => {
          if (err) {
            return res.status(500).json({ error: "Failed to update cart" })
          }
          res.json({ message: "Cart updated successfully" })
        })
      } else {
        // Insert new item
        db.run("INSERT INTO cart (product_id, quantity) VALUES (?, ?)", [productId, quantity], (err) => {
          if (err) {
            return res.status(500).json({ error: "Failed to add to cart" })
          }
          res.json({ message: "Item added to cart" })
        })
      }
    })
  })
})

// DELETE /api/cart/:id - Remove item from cart
app.delete("/api/cart/:id", (req, res) => {
  const { id } = req.params

  db.run("DELETE FROM cart WHERE id = ?", [id], (err) => {
    if (err) {
      return res.status(500).json({ error: "Failed to remove item from cart" })
    }
    res.json({ message: "Item removed from cart" })
  })
})

// POST /api/checkout - Process checkout
app.post("/api/checkout", (req, res) => {
  const { cartItems, customerInfo } = req.body

  if (!customerInfo || !customerInfo.name || !customerInfo.email) {
    return res.status(400).json({ error: "Customer information is required" })
  }

  if (!cartItems || cartItems.length === 0) {
    return res.status(400).json({ error: "Cart is empty" })
  }

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(customerInfo.email)) {
    return res.status(400).json({ error: "Invalid email format" })
  }

  const orderId = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const timestamp = new Date().toISOString()

  db.serialize(() => {
    // Insert order
    db.run(
      "INSERT INTO orders (order_id, customer_name, customer_email, total) VALUES (?, ?, ?, ?)",
      [orderId, customerInfo.name, customerInfo.email, total],
      (err) => {
        if (err) {
          return res.status(500).json({ error: "Failed to create order" })
        }

        // Insert order items
        const stmt = db.prepare(
          "INSERT INTO order_items (order_id, product_id, product_name, quantity, price) VALUES (?, ?, ?, ?, ?)",
        )
        cartItems.forEach((item) => {
          stmt.run(orderId, item.productId, item.name, item.quantity, item.price)
        })
        stmt.finalize()

        // Clear cart
        db.run("DELETE FROM cart", (err) => {
          if (err) {
            console.error("Error clearing cart:", err)
          }

          res.json({
            orderId,
            customerName: customerInfo.name,
            customerEmail: customerInfo.email,
            items: cartItems,
            total,
            timestamp,
          })
        })
      },
    )
  })
})

// Error handling middleware
app.use((err, req, res, next) => {
  console.error("Server error:", err)
  res.status(500).json({ error: "Internal server error" })
})

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})

// Graceful shutdown
process.on("SIGINT", () => {
  db.close((err) => {
    if (err) {
      console.error("Error closing database:", err)
    } else {
      console.log("Database connection closed")
    }
    process.exit(0)
  })
})
