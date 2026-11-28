
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function Orders() {
  const orders = useSelector((state) => state.orders.orders);

  const formatPrice = (price) =>
    `₹${Number(price).toLocaleString("en-IN")}`;

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  if (orders.length === 0) {
    return (
      <main className="orders-page">
        <div className="orders-empty">
          <div className="orders-empty-icon">📦</div>

          <h1>No Orders Yet</h1>

          <p>
            You haven't placed any orders yet.
            Start shopping to see your orders here.
          </p>

          <Link to="/products" className="orders-shop-button">
            Start Shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="orders-page">
      <div className="orders-container">
        <div className="orders-heading">
          <div>
            <h1>My Orders</h1>
            <p>Track and manage your purchases.</p>
          </div>

          <span className="orders-count">
            {orders.length} {orders.length === 1 ? "Order" : "Orders"}
          </span>
        </div>

        <div className="orders-list">
          {orders.map((order) => (
            <article className="order-card" key={order.id}>
              <div className="order-card-header">
                <div>
                  <span className="order-label">Order ID</span>
                  <strong>{order.orderId || order.id}</strong>
                </div>

                <span
                  className={`order-status order-status-${order.status?.toLowerCase()}`}
                >
                  {order.status}
                </span>
              </div>

              <div className="order-card-info">
                <div>
                  <span>Order Date</span>
                  <strong>{formatDate(order.orderDate)}</strong>
                </div>

                <div>
                  <span>Total Amount</span>
                  <strong>{formatPrice(order.totalAmount)}</strong>
                </div>

                <div>
                  <span>Items</span>
                  <strong>
                    {order.products.reduce(
                      (total, product) => total + product.quantity,
                      0
                    )}
                  </strong>
                </div>
              </div>

              <div className="order-products-preview">
                {order.products.slice(0, 3).map((product) => (
                  <div key={product.id} className="order-product-preview">
                    <img src={product.image} alt={product.name} />

                    <div>
                      <strong>{product.name}</strong>
                      <span>Qty: {product.quantity}</span>
                    </div>
                  </div>
                ))}

                {order.products.length > 3 && (
                  <span className="more-products">
                    +{order.products.length - 3} more items
                  </span>
                )}
              </div>

              <div className="order-card-footer">
                <span>
                  Payment: {order.paymentMethod || "Cash on Delivery"}
                </span>

                <Link
                  to={`/orders/${order.id}`}
                  className="view-order-button"
                >
                  View Order Details →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}

export default Orders;
