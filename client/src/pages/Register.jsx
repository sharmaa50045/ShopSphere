import { useState } from "react";
import { Link } from "react-router-dom";
import "./Register.css";

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [agreeTerms, setAgreeTerms] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (!agreeTerms) {
      alert("Please accept Terms & Conditions.");
      return;
    }

    alert("Registration successful! Backend will be connected later.");

    console.log("Registration Data:", formData);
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
              <label htmlFor="confirmPassword">Confirm Password</label>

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
            <button type="submit" className="register-submit-btn">
              Create Account
              <span>→</span>
            </button>
          </form>

          <div className="register-login-link">
            <p>
              Already have an account?{" "}
              <Link to="/login">Login</Link>
            </p>
          </div>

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