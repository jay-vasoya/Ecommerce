"use client";

import { useState } from "react";

function ProductCard({ product, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);

  const handleAddClick = async () => {
    setIsAdding(true);
    await onAddToCart(product.id, quantity);
    setQuantity(1);
    setIsAdding(false);
  };

  return (
    <div className="product-card">
      <div className="product-image">
        <img
          src={
            product.image_url
              ? `http://localhost:5000${product.image_url}`
              : `https://via.placeholder.com/200x200?text=${encodeURIComponent(
                  product.name
                )}`
          }
          alt={product.name}
          onError={(e) => {
            e.target.src = `https://via.placeholder.com/200x200?text=${encodeURIComponent(
              product.name
            )}`;
          }}
        />
      </div>
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-footer">
          <span className="price">${product.price.toFixed(2)}</span>
          <div className="quantity-selector">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              disabled={quantity <= 1}
            >
              −
            </button>
            <input
              type="number"
              value={quantity}
              onChange={(e) =>
                setQuantity(Math.max(1, Number.parseInt(e.target.value) || 1))
              }
              min="1"
            />
            <button onClick={() => setQuantity(quantity + 1)}>+</button>
          </div>
        </div>
        <button
          className="btn-primary btn-add-to-cart"
          onClick={handleAddClick}
          disabled={isAdding}
        >
          {isAdding ? "Adding..." : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
