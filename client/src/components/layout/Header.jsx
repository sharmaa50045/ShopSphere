
import { useSelector } from "react-redux";
import {
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";
import { useEffect, useState } from "react";
import "./Header.css";

function Header() {
  const navigate = useNavigate();
  const location = useLocation();

  // Cart
  const cartItems = useSelector((state) => state.cart.items);

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Menu states
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);

  // User state
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user"));
    } catch {
      return null;
    }
  });

  // Update user whenever route changes or login event occurs
  useEffect(() => {
    const updateUser = () => {
      try {
        const savedUser = JSON.parse(
          localStorage.getItem("user")
        );

        setUser(savedUser);
      } catch {
        setUser(null);
      }
    };

    updateUser();

    window.addEventListener("userUpdated", updateUser);

    return () => {
      window.removeEventListener("userUpdated", updateUser);
    };
  }, [location.pathname]);

  // Authentication
  const token = localStorage.getItem("token");
  const isLoggedIn = Boolean(token && user);

  // Close menus
  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setMegaMenuOpen(false);
    setAccountMenuOpen(false);
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
    setAccountMenuOpen(false);

    closeMobileMenu();

    window.dispatchEvent(new Event("userUpdated"));

    navigate("/login");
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

                    <p>
                      Discover amazing deals on electronics.
                    </p>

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

            {/* Account Menu */}
            <div className="account-dropdown">
              <button
                type="button"
                className="header-icon-link account-button"
                title="My Account"
                onClick={() =>
                  setAccountMenuOpen(!accountMenuOpen)
                }
              >
                <span className="header-icon">♙</span>
              </button>

              {accountMenuOpen && (
                <div className="account-menu">

                  {isLoggedIn ? (
                    <>
                      {/* Logged In User */}
                      <div className="account-menu-user">
                        <strong>
                          Hello, {user?.name || "Customer"}!
                        </strong>

                        <span>{user?.email}</span>
                      </div>

                      <Link
                        to="/account"
                        onClick={() =>
                          setAccountMenuOpen(false)
                        }
                      >
                        My Account
                      </Link>

                      <Link
                        to="/orders"
                        onClick={() =>
                          setAccountMenuOpen(false)
                        }
                      >
                        My Orders
                      </Link>

                      {/* Logout */}
                      <button
                        type="button"
                        className="account-logout-button"
                        onClick={handleLogout}
                      >
                        🚪 Logout
                      </button>
                    </>
                  ) : (
                    <>
                      {/* Guest User */}
                      <Link
                        to="/login"
                        onClick={() =>
                          setAccountMenuOpen(false)
                        }
                      >
                        Login
                      </Link>

                      <Link
                        to="/register"
                        onClick={() =>
                          setAccountMenuOpen(false)
                        }
                      >
                        Create Account
                      </Link>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`mobile-menu-button ${
              mobileMenuOpen ? "active" : ""
            }`}
            onClick={() =>
              setMobileMenuOpen(!mobileMenuOpen)
            }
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

            <Link
              to="/products"
              onClick={closeMobileMenu}
            >
              Shop All Products
            </Link>

            <Link
              to="/products"
              onClick={closeMobileMenu}
            >
              Electronics
            </Link>

            <Link
              to="/products"
              onClick={closeMobileMenu}
            >
              Accessories
            </Link>

            <Link
              to="/products"
              onClick={closeMobileMenu}
            >
              Deals & Offers
            </Link>

            <Link
              to="/products"
              onClick={closeMobileMenu}
            >
              Search Products
            </Link>

            <Link
              to="/account"
              onClick={closeMobileMenu}
            >
              My Account
            </Link>

            <Link
              to="/orders"
              onClick={closeMobileMenu}
            >
              My Orders
            </Link>

            <Link
              to="/cart"
              onClick={closeMobileMenu}
            >
              Shopping Cart ({cartCount})
            </Link>

            {isLoggedIn ? (
              <button
                type="button"
                className="mobile-logout-button"
                onClick={handleLogout}
              >
                Logout
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={closeMobileMenu}
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  onClick={closeMobileMenu}
                >
                  Create Account
                </Link>
              </>
            )}
          </div>
        )}
      </header>
    </>
  );
}

export default Header;
