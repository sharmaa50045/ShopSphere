import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API_URL from "../services/api";
import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [agreeTerms, setAgreeTerms] = useState(false);

  // Handle Input Changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  // Handle Registration
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    // Password validation
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    // Terms validation
    if (!agreeTerms) {
      setError("Please accept Terms & Conditions.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/api/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed!");
      }

      setSuccess("Account created successfully! Redirecting to login...");

      // Redirect to Login page
      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      {/* Left Side */}
      <div className="register-left">
        <div className="register-brand">
          <div className="register-logo">S</div>
          <span>ShopSphere</span>
        </div>

        <div className="register-left-content">
          <span className="register-badge">JOIN OUR COMMUNITY</span>

          <h1>
            Start your
            <br />
            shopping journey
            <br />
            <span>today.</span>
          </h1>

          <p>
            Create your account and discover amazing products,
            exclusive deals and a better shopping experience.
          </p>

          <div className="register-benefits">
            <div className="register-benefit">
              <span>✓</span>
              <p>Exclusive member offers</p>
            </div>

            <div className="register-benefit">
              <span>✓</span>
              <p>Fast and easy checkout</p>
            </div>

            <div className="register-benefit">
              <span>✓</span>
              <p>Track your orders anytime</p>
            </div>
          </div>
        </div>

        <div className="register-left-footer">
          <span>★★★★★</span>
          <p>Join thousands of happy shoppers</p>
        </div>

        <div className="register-circle circle-one"></div>
        <div className="register-circle circle-two"></div>
      </div>

      {/* Right Side */}
      <div className="register-right">
        <div className="register-form-container">
          <div className="register-heading">
            <h2>Create Account</h2>
            <p>Fill in your details to get started.</p>
          </div>

          <form onSubmit={handleSubmit} className="register-form">
            {/* Error Message */}
            {error && (
              <div className="register-error-message">
                {error}
              </div>
            )}

            {/* Success Message */}
            {success && (
              <div className="register-success-message">
                {success}
              </div>
            )}

            {/* Full Name */}
            <div className="register-input-group">
              <label htmlFor="name">Full Name</label>

              <input
                id="name"
                name="name"
                type="text"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            {/* Email */}
            <div className="register-input-group">
              <label htmlFor="email">Email Address</label>

              <input
                id="email"
                name="email"
                type="email"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            {/* Phone */}
            <div className="register-input-group">
              <label htmlFor="phone">Phone Number</label>

              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            {/* Password */}
            <div className="register-input-group">
              <label htmlFor="password">Password</label>

              <div className="register-password-wrapper">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength="6"
                />

                <button
                  type="button"
                  className="register-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="register-input-group">
              <label htmlFor="confirmPassword">
                Confirm Password
              </label>

              <div className="register-password-wrapper">
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  minLength="6"
                />

                <button
                  type="button"
                  className="register-password-toggle"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                >
                  {showConfirmPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Terms */}
            <div className="register-terms">
              <input
                type="checkbox"
                id="terms"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
              />

              <label htmlFor="terms">
                I agree to the{" "}
                <a href="#terms">Terms & Conditions</a> and{" "}
                <a href="#privacy">Privacy Policy</a>
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="register-submit-btn"
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Create Account"}
              {!loading && <span>→</span>}
            </button>
          </form>

          {/* Login Link */}
          <div className="register-login-link">
            <p>
              Already have an account?{" "}
              <Link to="/login">Login</Link>
            </p>
          </div>

          {/* Security */}
          <div className="register-security">
            <span>🔒</span>
            <p>Your information is protected and secure.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;