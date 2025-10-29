"use client"

import { useState, useEffect } from "react"
import "./App.css"
import ProductGrid from "./components/ProductGrid"
import Cart from "./components/Cart"
import Header from "./components/Header"

function App() {
  const [currentPage, setCurrentPage] = useState("products")
  const [cartItems, setCartItems] = useState([])
  const [cartTotal, setCartTotal] = useState(0)
  const [receipt, setReceipt] = useState(null)
  const [showReceiptModal, setShowReceiptModal] = useState(false)

  const API_BASE_URL = "http://localhost:5000/api"

  useEffect(() => {
    fetchCart()
  }, [])

  const fetchCart = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/cart`)
      if (response.ok) {
        const data = await response.json()
        setCartItems(data.items || [])
        setCartTotal(data.total || 0)
      }
    } catch (error) {
      console.error("Error fetching cart:", error)
    }
  }

  const handleAddToCart = async (productId, quantity) => {
    try {
      const response = await fetch(`${API_BASE_URL}/cart`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, quantity }),
      })
      if (response.ok) {
        await fetchCart()
      }
    } catch (error) {
      console.error("Error adding to cart:", error)
    }
  }

  const handleRemoveFromCart = async (cartItemId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/cart/${cartItemId}`, {
        method: "DELETE",
      })
      if (response.ok) {
        await fetchCart()
      }
    } catch (error) {
      console.error("Error removing from cart:", error)
    }
  }

  const handleCheckout = async (customerInfo) => {
    try {
      const response = await fetch(`${API_BASE_URL}/checkout`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cartItems,
          customerInfo,
        }),
      })
      if (response.ok) {
        const data = await response.json()
        setReceipt(data)
        setShowReceiptModal(true)
        setCartItems([])
        setCartTotal(0)
      }
    } catch (error) {
      console.error("Error during checkout:", error)
    }
  }

  const handleCloseReceipt = () => {
    setShowReceiptModal(false)
    setCurrentPage("products")
  }

  return (
    <div className="app">
      <Header currentPage={currentPage} onPageChange={setCurrentPage} cartItemCount={cartItems.length} />

      <main className="main-content">
        {currentPage === "products" && <ProductGrid onAddToCart={handleAddToCart} />}

        {currentPage === "cart" && (
          <Cart
            items={cartItems}
            total={cartTotal}
            onRemoveItem={handleRemoveFromCart}
            onCheckout={handleCheckout}
            onBackToProducts={() => setCurrentPage("products")}
          />
        )}
      </main>

      {showReceiptModal && receipt && (
        <div className="modal-overlay" onClick={handleCloseReceipt}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="receipt">
              <h2>Order Confirmation</h2>
              <div className="receipt-section">
                <p>
                  <strong>Order ID:</strong> {receipt.orderId}
                </p>
                <p>
                  <strong>Customer Name:</strong> {receipt.customerName}
                </p>
                <p>
                  <strong>Email:</strong> {receipt.customerEmail}
                </p>
              </div>

              <div className="receipt-section">
                <h3>Items Ordered</h3>
                {receipt.items.map((item) => (
                  <div key={item.id} className="receipt-item">
                    <span>
                      {item.name} x {item.quantity}
                    </span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="receipt-section">
                <div className="receipt-total">
                  <strong>Total Amount:</strong>
                  <strong>${receipt.total.toFixed(2)}</strong>
                </div>
                <p className="receipt-timestamp">Order placed on: {new Date(receipt.timestamp).toLocaleString()}</p>
              </div>

              <button className="btn-primary" onClick={handleCloseReceipt}>
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
