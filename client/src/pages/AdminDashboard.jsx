import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const orders = useSelector((state) => state.orders?.orders || []);

  // Logout
 const handleLogout = () => {
  localStorage.removeItem("adminToken");
  localStorage.removeItem("adminUser");
  localStorage.removeItem("adminAuth");

  navigate("/admin", { replace: true });
};

  const totalOrders = orders.length;

  const pendingOrders = orders.filter(
    (order) => order.status === "Pending"
  ).length;

  const processingOrders = orders.filter(
    (order) => order.status === "Processing"
  ).length;

  const shippedOrders = orders.filter(
    (order) => order.status === "Shipped"
  ).length;

  const deliveredOrders = orders.filter(
    (order) => order.status === "Delivered"
  ).length;

  const cancelledOrders = orders.filter(
    (order) => order.status === "Cancelled"
  ).length;

  const totalRevenue = orders
    .filter((order) => order.status !== "Cancelled")
    .reduce((total, order) => {
      return total + Number(order.totalAmount || 0);
    }, 0);

  const recentOrders = [...orders].reverse().slice(0, 5);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const stats = [
    {
      title: "Total Orders",
      value: totalOrders,
      icon: "📦",
      color: "blue",
    },
    {
      title: "Pending Orders",
      value: pendingOrders,
      icon: "⏳",
      color: "orange",
    },
    {
      title: "Processing",
      value: processingOrders,
      icon: "⚙️",
      color: "purple",
    },
    {
      title: "Delivered",
      value: deliveredOrders,
      icon: "✅",
      color: "green",
    },
  ];

  return (
    <div className="admin-dashboard">

      {/* Dashboard Header */}
      <div className="admin-dashboard-header">
        <div>
          <h1>Admin Dashboard</h1>

          <p>
            Welcome to your ShopSphere administration panel.
          </p>
        </div>

        <div className="admin-dashboard-header-actions">

          <Link
            to="/admin/orders"
            className="admin-dashboard-action"
          >
            Manage Orders →
          </Link>

          <button
            onClick={handleLogout}
            className="admin-logout-button"
          >
            Logout 🚪
          </button>

        </div>
      </div>

      {/* Statistics */}
      <div className="admin-dashboard-stats">
        {stats.map((stat) => (
          <div
            className={`admin-dashboard-stat-card ${stat.color}`}
            key={stat.title}
          >
            <div className="admin-dashboard-stat-icon">
              {stat.icon}
            </div>

            <div>
              <p>{stat.title}</p>
              <h2>{stat.value}</h2>
            </div>
          </div>
        ))}
      </div>

      {/* Revenue */}
      <div className="admin-dashboard-revenue-card">
        <div>
          <p>Total Revenue</p>

          <h2>{formatCurrency(totalRevenue)}</h2>

          <span>
            Revenue from non-cancelled orders
          </span>
        </div>

        <div className="admin-dashboard-revenue-icon">
          💰
        </div>
      </div>

      {/* Dashboard Content */}
      <div className="admin-dashboard-content">

        {/* Order Overview */}
        <div className="admin-dashboard-section">
          <div className="admin-dashboard-section-header">
            <h2>Order Overview</h2>

            <Link to="/admin/orders">
              View All →
            </Link>
          </div>

          <div className="admin-dashboard-order-status">

            <div className="status-row">
              <span>Pending</span>
              <strong>{pendingOrders}</strong>
            </div>

            <div className="status-row">
              <span>Processing</span>
              <strong>{processingOrders}</strong>
            </div>

            <div className="status-row">
              <span>Shipped</span>
              <strong>{shippedOrders}</strong>
            </div>

            <div className="status-row">
              <span>Delivered</span>
              <strong>{deliveredOrders}</strong>
            </div>

            <div className="status-row">
              <span>Cancelled</span>
              <strong>{cancelledOrders}</strong>
            </div>

          </div>
        </div>

        {/* Recent Orders */}
        <div className="admin-dashboard-section">

          <div className="admin-dashboard-section-header">
            <h2>Recent Orders</h2>

            <Link to="/admin/orders">
              View All →
            </Link>
          </div>

          {recentOrders.length === 0 ? (
            <div className="admin-dashboard-empty">
              <span>📦</span>
              <p>No orders available yet.</p>
            </div>
          ) : (
            <div className="admin-dashboard-recent-orders">

              {recentOrders.map((order, index) => (
                <div
                  className="admin-dashboard-recent-order"
                  key={order.id || order._id || index}
                >
                  <div>
                    <h4>
                      #{order.orderId || order.id || order._id}
                    </h4>

                    <p>
                      {order.customer?.name || "Customer"}
                    </p>
                  </div>

                  <div className="admin-dashboard-order-info">

                    <strong>
                      {formatCurrency(
                        Number(order.totalAmount || 0)
                      )}
                    </strong>

                    <span
                      className={`order-status-badge ${String(
                        order.status || "Pending"
                      ).toLowerCase()}`}
                    >
                      {order.status || "Pending"}
                    </span>

                  </div>
                </div>
              ))}

            </div>
          )}

        </div>
      </div>

      {/* Quick Actions */}
      <div className="admin-dashboard-quick-actions">

        <h2>Quick Actions</h2>

        <div className="admin-dashboard-action-grid">

          <Link
            to="/admin/orders"
            className="quick-action-card"
          >
            <span>📦</span>

            <div>
              <h3>Manage Orders</h3>
              <p>View and update customer orders</p>
            </div>
          </Link>

          <Link
            to="/admin/products"
            className="quick-action-card"
          >
            <span>🛍️</span>

            <div>
              <h3>Manage Products</h3>
              <p>Add, edit and delete products</p>
            </div>
          </Link>

          <Link
            to="/products"
            className="quick-action-card"
          >
            <span>🌐</span>

            <div>
              <h3>View Store</h3>
              <p>Visit your customer storefront</p>
            </div>
          </Link>

        </div>
      </div>

    </div>
  );
};

export default AdminDashboard;