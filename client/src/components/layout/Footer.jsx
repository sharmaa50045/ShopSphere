
import { useState } from "react";
import { Link } from "react-router-dom";

function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (event) => {
    event.preventDefault();

    if (!email.trim()) return;

    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="shop-footer">
      <div className="footer-container">

        {/* Brand */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            ShopSphere<span>.</span>
          </Link>

          <p className="footer-brand-description">
            Technology that moves you forward.
            Discover premium electronics, accessories
            and everyday technology at ShopSphere.
          </p>

          <div className="footer-socials">
            <a href="#" aria-label="Instagram">◎</a>
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="YouTube">▶</a>
            <a href="#" aria-label="Twitter">𝕏</a>
          </div>
        </div>

        {/* Explore */}
        <div className="footer-column">
          <h3>Explore</h3>
          <Link to="/">Home</Link>
          <Link to="/products">Shop All Products</Link>
          <Link to="/products">New Arrivals</Link>
          <Link to="/products">Best Sellers</Link>
          <Link to="/products">Deals & Offers</Link>
        </div>

        {/* Categories */}
        <div className="footer-column">
          <h3>Categories</h3>
          <Link to="/products">Smartphones</Link>
          <Link to="/products">Laptops</Link>
          <Link to="/products">Headphones</Link>
          <Link to="/products">Smart Watches</Link>
          <Link to="/products">Accessories</Link>
        </div>

        {/* Support */}
        <div className="footer-column">
          <h3>Customer Support</h3>
          <Link to="/login">My Account</Link>
          <Link to="/cart">My Cart</Link>
          <Link to="/products">Track Order</Link>
          <a href="mailto:support@shopsphere.com">Contact Us</a>
          <a href="mailto:support@shopsphere.com">Help & FAQs</a>
        </div>

        {/* Newsletter */}
        <div className="footer-newsletter">
          <h3>Stay Connected</h3>

          <p>
            Subscribe to receive exclusive deals,
            new arrivals and special offers.
          </p>

          <form onSubmit={handleSubscribe} className="newsletter-form">
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />

            <button type="submit">
              Subscribe <span>→</span>
            </button>
          </form>

          {subscribed && (
            <p className="newsletter-success">
              Thank you for subscribing!
            </p>
          )}

          <div className="footer-contact">
            <span>✉</span>
            support@shopsphere.com
          </div>
        </div>
      </div>

      {/* Benefits */}
      <div className="footer-benefits">
        <div className="footer-benefit">
          <span>🚚</span>
          <div>
            <strong>Free Shipping</strong>
            <p>On orders above ₹999</p>
          </div>
        </div>

        <div className="footer-benefit">
          <span>🔒</span>
          <div>
            <strong>Secure Payments</strong>
            <p>Safe & secure checkout</p>
          </div>
        </div>

        <div className="footer-benefit">
          <span>↩</span>
          <div>
            <strong>Easy Returns</strong>
            <p>Simple return process</p>
          </div>
        </div>

        <div className="footer-benefit">
          <span>🎧</span>
          <div>
            <strong>Customer Support</strong>
            <p>We're here to help</p>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} ShopSphere.
          All rights reserved.
        </p>

        <div className="footer-legal">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms & Conditions</a>
          <a href="#">Refund Policy</a>
        </div>

        <div className="footer-payment">
          <span>VISA</span>
          <span>MASTER</span>
          <span>UPI</span>
          <span>COD</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
    