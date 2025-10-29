"use client"

function CartItem({ item, onRemove }) {
  return (
    <div className="cart-item">
      <div className="cart-item-image">
        <img
          src={item.image_url ? `http://localhost:5000${item.image_url}` : `https://via.placeholder.com/100x100?text=${encodeURIComponent(item.name)}`}
          alt={item.name}
          onError={(e) => {
            e.target.src = `https://via.placeholder.com/100x100?text=${encodeURIComponent(item.name)}`
          }}
        />
      </div>
      <div className="cart-item-details">
        <h4>{item.name}</h4>
        <p className="item-price">${item.price.toFixed(2)}</p>
      </div>
      <div className="cart-item-quantity">
        <span>Qty: {item.quantity}</span>
      </div>
      <div className="cart-item-total">
        <span>${(item.price * item.quantity).toFixed(2)}</span>
      </div>
      <button className="btn-remove" onClick={() => onRemove(item.id)} title="Remove item">
        ✕
      </button>
    </div>
  )
}

export default CartItem
