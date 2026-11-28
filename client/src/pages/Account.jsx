
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import "./Account.css";

function Account() {
  const orders = useSelector((state) => state.orders.orders || []);

  const totalOrders = orders.length;

  const totalSpent = orders
    .filter((order) => order.status !== "Cancelled")
    .reduce((total, order) => total + Number(order.total || 0), 0);

  const pendingOrders = orders.filter(
    (order) => order.status === "Pending"
  ).length;

  const recentOrders = [...orders].slice(-5).reverse();

  return (
    <div className="account-page">
      <div className="account-container">
        {/* Welcome Section */}
        <div className="account-welcome">
          <div>
            <p className="account-welcome-label">MY ACCOUNT</p>
            <h1>Welcome Back! 👋</h1>
            <p>Manage your orders and account information.</p>
          </div>

          <Link to="/products" className="account-shop-button">
            Continue Shopping →
          </Link>
        </div>

        {/* Statistics */}
        <div className="account-stats">
          <div className="account-stat-card">
            <div className="account-stat-icon orders-icon">📦</div>
            <div>
              <p>Total Orders</p>
              <h2>{totalOrders}</h2>
            </div>
          </div>

          <div className="account-stat-card">
            <div className="account-stat-icon spending-icon">💰</div>
            <div>
              <p>Total Spending</p>
              <h2>₹{totalSpent.toLocaleString("en-IN")}</h2>
            </div>
          </div>

          <div className="account-stat-card">
            <div className="account-stat-icon pending-icon">⏳</div>
            <div>
              <p>Pending Orders</p>
              <h2>{pendingOrders}</h2>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="account-quick-links">
          <Link to="/orders" className="account-link-card">
            <span>📋</span>
            <div>
              <h3>My Orders</h3>
              <p>Track and manage your orders</p>
            </div>
            <span className="account-arrow">→</span>
          </Link>

          <Link to="/products" className="account-link-card">
            <span>🛍️</span>
            <div>
              <h3>Shop Products</h3>
              <p>Explore our latest products</p>
            </div>
            <span className="account-arrow">→</span>
          </Link>

          <Link to="/cart" className="account-link-card">
            <span>🛒</span>
            <div>
              <h3>My Cart</h3>
              <p>View products in your cart</p>
            </div>
            <span className="account-arrow">→</span>
          </Link>
        </div>

        {/* Recent Orders */}
        <div className="account-recent-orders">
          <div className="account-section-header">
            <div>
              <h2>Recent Orders</h2>
              <p>Your latest purchases</p>
            </div>

            <Link to="/orders" className="account-view-all">
              View All →
            </Link>
          </div>

          {recentOrders.length === 0 ? (
            <div className="account-empty-orders">
              <div className="account-empty-icon">📦</div>
              <h3>No orders yet</h3>
              <p>Your orders will appear here after you make a purchase.</p>

              <Link to="/products" className="account-empty-button">
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="account-orders-list">
              {recentOrders.map((order) => (
                <div className="account-order-item" key={order.id}>
                  <div className="account-order-info">
                    <h3>Order #{order.id}</h3>
                    <p>
                      {order.items?.length || 0} item(s)
                    </p>
                  </div>

                  <div className="account-order-price">
                    ₹{Number(order.total || 0).toLocaleString("en-IN")}
                  </div>

                  <span
                    className={`account-order-status ${String(
                      order.status || "Pending"
                    ).toLowerCase()}`}
                  >
                    {order.status || "Pending"}
                  </span>

                  <Link
                    to={`/orders/${order.id}`}
                    className="account-order-details"
                  >
                    Details →
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Account Information */}
        <div className="account-information">
          <h2>Account Information</h2>

          <div className="account-information-grid">
            <div className="account-information-card">
              <span>👤</span>
              <div>
                <h3>My Profile</h3>
                <p>Manage your personal information</p>
                <Link to="/login">Login / Register →</Link>
              </div>
            </div>

            <div className="account-information-card">
              <span>📦</span>
              <div>
                <h3>Order History</h3>
                <p>View all your previous purchases</p>
                <Link to="/orders">View Orders →</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Account;
