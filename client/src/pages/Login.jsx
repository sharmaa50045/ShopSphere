
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API_URL from "../services/api";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      // Save authentication token
      localStorage.setItem("token", data.token);

      // Save logged-in user information
      localStorage.setItem("user", JSON.stringify(data.user));

      // Notify Header about login
      window.dispatchEvent(new Event("userUpdated"));

      // Login successful
      navigate("/");
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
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

              {/* Error Message */}
              {error && (
                <div className="login-error-message">
                  {error}
                </div>
              )}

              {/* Email */}
              <div className="login-field">
                <label htmlFor="login-email">Email Address</label>

                <div className="login-input-wrapper">
                  <span className="login-input-icon">✉</span>

                  <input
                    id="login-email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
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
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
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
              <button
                type="submit"
                className="login-submit-button"
                disabled={loading}
              >
                {loading ? "Logging in..." : "Login to Account"}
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
