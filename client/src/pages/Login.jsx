
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Login.css";

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Login functionality will be connected soon!");
  };

  return (
    <div className="login-page">
      <div className="login-container">

        {/* Left Side */}
        <div className="login-visual">
          <div className="login-brand">
            <div className="login-brand-icon">S</div>
            <span>
              Shop<span>Sphere</span>
            </span>
          </div>

          <div className="login-visual-content">
            <span className="login-badge">WELCOME BACK</span>

            <h1>
              Everything you love,
              <br />
              <span>all in one place.</span>
            </h1>

            <p>
              Discover amazing products, exclusive deals and
              a shopping experience designed just for you.
            </p>

            <div className="login-feature-list">
              <div>
                <span>✓</span>
                Premium products
              </div>

              <div>
                <span>✓</span>
                Secure shopping experience
              </div>

              <div>
                <span>✓</span>
                Exclusive offers & deals
              </div>
            </div>
          </div>

          <div className="login-visual-footer">
            <div className="login-trust-stars">★★★★★</div>
            <p>Trusted shopping experience</p>
          </div>

          <div className="login-decoration login-decoration-one"></div>
          <div className="login-decoration login-decoration-two"></div>
        </div>

        {/* Right Side */}
        <div className="login-form-section">
          <div className="login-form-wrapper">

            <div className="login-mobile-brand">
              <div className="login-brand-icon">S</div>
              <span>
                Shop<span>Sphere</span>
              </span>
            </div>

            <div className="login-heading">
              <h2>Welcome back 👋</h2>
              <p>Login to your account to continue shopping.</p>
            </div>

            <form onSubmit={handleSubmit} className="login-form">

              {/* Email */}
              <div className="login-field">
                <label htmlFor="login-email">Email Address</label>

                <div className="login-input-wrapper">
                  <span className="login-input-icon">✉</span>

                  <input
                    id="login-email"
                    type="email"
                    placeholder="you@example.com"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div className="login-field">
                <div className="login-label-row">
                  <label htmlFor="login-password">Password</label>

                  <Link to="/forgot-password">
                    Forgot password?
                  </Link>
                </div>

                <div className="login-input-wrapper">
                  <span className="login-input-icon">🔒</span>

                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    required
                  />

                  <button
                    type="button"
                    className="login-password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* Remember Me */}
              <label className="login-remember">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>

              {/* Login Button */}
              <button type="submit" className="login-submit-button">
                Login to Account
                <span>→</span>
              </button>

              {/* Divider */}
              <div className="login-divider">
                <span>OR CONTINUE WITH</span>
              </div>

              {/* Google Button */}
              <button
                type="button"
                className="login-google-button"
                onClick={() =>
                  alert("Google login will be connected soon!")
                }
              >
                <span className="google-icon">G</span>
                Continue with Google
              </button>

            </form>

            {/* Register */}
            <div className="login-register-text">
              Don't have an account?{" "}
              <Link to="/register">Create account</Link>
            </div>

            {/* Footer */}
            <div className="login-security-note">
              <span>🔐</span>
              Your information is protected and secure.
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
