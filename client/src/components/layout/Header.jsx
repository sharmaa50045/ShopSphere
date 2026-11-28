
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { useState } from "react";

function Header() {
  const cartItems = useSelector((state) => state.cart.items);

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setMegaMenuOpen(false);
  };

  return (
    <>
      {/* Announcement Bar */}
      <div className="announcement-bar">
        <div className="announcement-left">
          <span>📞 Support: +91 8287417065</span>
        </div>

        <div className="announcement-center">
          🎉 Special Offer — Free Shipping on Orders Above ₹999
        </div>

        <div className="announcement-right">
          <Link to="/products">Shop Now →</Link>
        </div>
      </div>

      {/* Main Navbar */}
      <header className="shop-header">
        <div className="shop-header-container">

          {/* Logo */}
          <Link
            to="/"
            className="shop-logo"
            onClick={closeMobileMenu}
          >
            <span className="shop-logo-icon">S</span>

            <span>
              Shop<span className="logo-highlight">Sphere</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="shop-navigation">
            <Link to="/">Home</Link>

            {/* Shop Mega Menu */}
            <div
              className="nav-dropdown"
              onMouseEnter={() => setMegaMenuOpen(true)}
              onMouseLeave={() => setMegaMenuOpen(false)}
            >
              <Link to="/products" className="shop-link">
                Shop <span className="dropdown-arrow">⌄</span>
              </Link>

              {megaMenuOpen && (
                <div className="mega-menu">
                  <div className="mega-menu-column">
                    <h3>Electronics</h3>
                    <Link to="/products">Smartphones</Link>
                    <Link to="/products">Laptops</Link>
                    <Link to="/products">Smart Watches</Link>
                    <Link to="/products">Headphones</Link>
                    <Link to="/products">Speakers</Link>
                  </div>

                  <div className="mega-menu-column">
                    <h3>Accessories</h3>
                    <Link to="/products">Chargers</Link>
                    <Link to="/products">Power Banks</Link>
                    <Link to="/products">Cables</Link>
                    <Link to="/products">Keyboard & Mouse</Link>
                    <Link to="/products">Gaming Accessories</Link>
                  </div>

                  <div className="mega-menu-column">
                    <h3>Explore</h3>
                    <Link to="/products">New Arrivals</Link>
                    <Link to="/products">Best Sellers</Link>
                    <Link to="/products">Trending Products</Link>
                    <Link to="/products">Special Offers</Link>
                  </div>

                  <div className="mega-menu-feature">
                    <span>LIMITED TIME OFFER</span>
                    <h2>Up to 50% OFF</h2>
                    <p>Discover amazing deals on electronics.</p>

                    <Link
                      to="/products"
                      className="mega-menu-button"
                    >
                      Shop Deals →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link to="/products">Electronics</Link>
            <Link to="/products">Accessories</Link>
            <Link to="/products">Deals</Link>
          </nav>

          {/* Navbar Actions */}
          <div className="shop-header-actions">

            {/* Search */}
            <Link
              to="/products"
              className="header-icon-link"
              title="Search Products"
            >
              <span className="header-icon">⌕</span>
            </Link>

            {/* Wishlist */}
            <Link
              to="/products"
              className="header-icon-link"
              title="Wishlist"
            >
              <span className="header-icon">♡</span>
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className="header-icon-link cart-icon-link"
              title="Shopping Cart"
            >
              <span className="header-icon">🛒</span>

              {cartCount > 0 && (
                <span className="cart-count-badge">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Customer Account Dashboard */}
            <Link
              to="/account"
              className="header-icon-link"
              title="My Account"
            >
              <span className="header-icon">♙</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`mobile-menu-button ${
              mobileMenuOpen ? "active" : ""
            }`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="mobile-menu-panel">
            <Link to="/" onClick={closeMobileMenu}>
              Home
            </Link>

            <Link to="/products" onClick={closeMobileMenu}>
              Shop All Products
            </Link>

            <Link to="/products" onClick={closeMobileMenu}>
              Electronics
            </Link>

            <Link to="/products" onClick={closeMobileMenu}>
              Accessories
            </Link>

            <Link to="/products" onClick={closeMobileMenu}>
              Deals & Offers
            </Link>

            <Link to="/products" onClick={closeMobileMenu}>
              Search Products
            </Link>

            <Link to="/account" onClick={closeMobileMenu}>
              My Account
            </Link>

            <Link to="/orders" onClick={closeMobileMenu}>
              My Orders
            </Link>

            <Link to="/cart" onClick={closeMobileMenu}>
              Shopping Cart ({cartCount})
            </Link>
          </div>
        )}
      </header>
    </>
  );
}

export default Header;
