import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API_URL from "../services/api";

const AdminLogin = () => {
  const navigate = useNavigate();

  const [adminId, setAdminId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/admin/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          adminId,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Invalid Admin ID or Password");
      }

      // Save Admin JWT Token
      localStorage.setItem("adminToken", data.token);

      // Save Admin Information
      localStorage.setItem("adminUser", JSON.stringify(data.admin));

      // Remove old authentication system
      localStorage.removeItem("adminAuth");

      // Redirect to Dashboard
      navigate("/admin/dashboard", { replace: true });
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">

        {/* Logo */}
        <div className="admin-login-logo">
          🛡️
        </div>

        <h1>Admin Login</h1>

        <p>Welcome to ShopSphere Admin Panel</p>

        <form onSubmit={handleLogin}>

          {/* Admin ID */}
          <div className="admin-login-field">
            <label htmlFor="adminId">Admin ID</label>

            <input
              id="adminId"
              type="text"
              placeholder="Enter Admin ID"
              value={adminId}
              onChange={(e) => setAdminId(e.target.value)}
              autoComplete="username"
              required
            />
          </div>

          {/* Password */}
          <div className="admin-login-field">
            <label htmlFor="adminPassword">Password</label>

            <div className="admin-password-input">
              <input
                id="adminPassword"
                type={showPassword ? "text" : "password"}
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="admin-login-error">
              {error}
            </div>
          )}

          {/* Login Button */}
          <button
            type="submit"
            className="admin-login-button"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login to Dashboard"}
          </button>

        </form>

        {/* Footer */}
        <div className="admin-login-footer">
          🔒 Secure Admin Access
        </div>

      </div>
    </div>
  );
};

export default AdminLogin;