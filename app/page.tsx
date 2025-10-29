"use client"

import { useState, useEffect } from "react"

export default function Page() {
  const [currentPage, setCurrentPage] = useState("products")
  const [cartItems, setCartItems] = useState([])
  const [cartTotal, setCartTotal] = useState(0)
  const [receipt, setReceipt] = useState(null)
  const [showReceiptModal, setShowReceiptModal] = useState(false)
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  const API_BASE_URL = "http://localhost:5000/api"

  useEffect(() => {
    fetchProducts()
    fetchCart()
  }, [])

  const fetchProducts = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/products`)
      if (response.ok) {
        const data = await response.json()
        setProducts(data)
      }
    } catch (error) {
      console.error("Error fetching products:", error)
    } finally {
      setLoading(false)
    }
  }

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
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-foreground">Vibe Commerce</h1>
            <div className="flex gap-4">
              <button
                onClick={() => setCurrentPage("products")}
                className={`px-4 py-2 rounded-md font-medium transition-colors ${
                  currentPage === "products" ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"
                }`}
              >
                Products
              </button>
              <button
                onClick={() => setCurrentPage("cart")}
                className={`px-4 py-2 rounded-md font-medium transition-colors relative ${
                  currentPage === "cart" ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"
                }`}
              >
                Cart
                {cartItems.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {cartItems.length}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {currentPage === "products" && (
          <div>
            <h2 className="mb-6 text-3xl font-bold text-foreground">Products</h2>
            {loading ? (
              <div className="text-center text-muted-foreground">Loading products...</div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="rounded-lg border border-border bg-card p-4 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="mb-4 h-40 bg-muted rounded-md flex items-center justify-center">
                      <span className="text-muted-foreground">Product Image</span>
                    </div>
                    <h3 className="font-semibold text-foreground">{product.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{product.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-primary">${product.price.toFixed(2)}</span>
                      <button
                        onClick={() => handleAddToCart(product.id, 1)}
                        className="px-3 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:opacity-90 transition-opacity"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {currentPage === "cart" && (
          <div>
            <h2 className="mb-6 text-3xl font-bold text-foreground">Shopping Cart</h2>
            {cartItems.length === 0 ? (
              <div className="rounded-lg border border-border bg-card p-8 text-center">
                <p className="text-muted-foreground mb-4">Your cart is empty</p>
                <button
                  onClick={() => setCurrentPage("products")}
                  className="px-4 py-2 bg-primary text-primary-foreground rounded-md font-medium hover:opacity-90 transition-opacity"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <div className="grid gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-4">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-lg border border-border bg-card p-4 flex items-center justify-between"
                    >
                      <div>
                        <h3 className="font-semibold text-foreground">{item.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          ${item.price.toFixed(2)} x {item.quantity}
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="font-bold text-foreground">${(item.price * item.quantity).toFixed(2)}</span>
                        <button
                          onClick={() => handleRemoveFromCart(item.id)}
                          className="px-3 py-2 bg-destructive text-destructive-foreground rounded-md text-sm font-medium hover:opacity-90 transition-opacity"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rounded-lg border border-border bg-card p-6 h-fit">
                  <h3 className="mb-4 text-lg font-bold text-foreground">Order Summary</h3>
                  <div className="mb-6 space-y-2 border-b border-border pb-4">
                    <div className="flex justify-between text-foreground">
                      <span>Subtotal:</span>
                      <span>${cartTotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-foreground">
                      <span>Shipping:</span>
                      <span>Free</span>
                    </div>
                  </div>
                  <div className="mb-6 flex justify-between text-lg font-bold text-foreground">
                    <span>Total:</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                  <button
                    onClick={() => {
                      const name = prompt("Enter your name:")
                      const email = prompt("Enter your email:")
                      if (name && email) {
                        handleCheckout({ name, email })
                      }
                    }}
                    className="w-full px-4 py-3 bg-primary text-primary-foreground rounded-md font-bold hover:opacity-90 transition-opacity"
                  >
                    Proceed to Checkout
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Receipt Modal */}
      {showReceiptModal && receipt && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
          onClick={handleCloseReceipt}
        >
          <div
            className="bg-card rounded-lg shadow-lg max-w-md w-full p-6 border border-border"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-2xl font-bold text-foreground mb-4">Order Confirmation</h2>

            <div className="space-y-3 mb-6 pb-6 border-b border-border">
              <p className="text-foreground">
                <strong>Order ID:</strong> {receipt.orderId}
              </p>
              <p className="text-foreground">
                <strong>Customer:</strong> {receipt.customerName}
              </p>
              <p className="text-foreground">
                <strong>Email:</strong> {receipt.customerEmail}
              </p>
            </div>

            <div className="mb-6">
              <h3 className="font-bold text-foreground mb-3">Items Ordered</h3>
              <div className="space-y-2">
                {receipt.items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm text-foreground">
                    <span>
                      {item.name} x {item.quantity}
                    </span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-6 pb-6 border-b border-border">
              <div className="flex justify-between text-lg font-bold text-foreground">
                <span>Total:</span>
                <span>${receipt.total.toFixed(2)}</span>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Order placed on: {new Date(receipt.timestamp).toLocaleString()}
              </p>
            </div>

            <button
              onClick={handleCloseReceipt}
              className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-md font-medium hover:opacity-90 transition-opacity"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
