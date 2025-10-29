"use client"

import { useState } from "react"
import CartItem from "./CartItem"
import CheckoutForm from "./CheckoutForm"

function Cart({ items, total, onRemoveItem, onCheckout, onBackToProducts }) {
  const [showCheckout, setShowCheckout] = useState(false)

  if (items.length === 0 && !showCheckout) {
    return (
      <div className="cart-section">
        <h2>Shopping Cart</h2>
        <div className="empty-cart">
          <p>Your cart is empty</p>
          <button className="btn-primary" onClick={onBackToProducts}>
            Continue Shopping
          </button>
        </div>
      </div>
    )
  }

  if (showCheckout) {
    return (
      <CheckoutForm
        total={total}
        itemCount={items.length}
        onSubmit={onCheckout}
        onCancel={() => setShowCheckout(false)}
      />
    )
  }

  return (
    <div className="cart-section">
      <h2>Shopping Cart</h2>
      <div className="cart-container">
        <div className="cart-items">
          {items.map((item) => (
            <CartItem key={item.id} item={item} onRemove={onRemoveItem} />
          ))}
        </div>

        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-row">
            <span>Subtotal:</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping:</span>
            <span>Free</span>
          </div>
          <div className="summary-row total">
            <span>Total:</span>
            <span>${total.toFixed(2)}</span>
          </div>

          <button className="btn-primary btn-checkout" onClick={() => setShowCheckout(true)}>
            Proceed to Checkout
          </button>

          <button className="btn-secondary" onClick={onBackToProducts}>
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  )
}

export default Cart
