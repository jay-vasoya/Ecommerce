"use client"

function Header({ currentPage, onPageChange, cartItemCount }) {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h1>Vibe Commerce</h1>
        </div>

        <nav className="nav">
          <button
            className={`nav-btn ${currentPage === "products" ? "active" : ""}`}
            onClick={() => onPageChange("products")}
          >
            Shop
          </button>
          <button className={`nav-btn ${currentPage === "cart" ? "active" : ""}`} onClick={() => onPageChange("cart")}>
            Cart ({cartItemCount})
          </button>
        </nav>
      </div>
    </header>
  )
}

export default Header
