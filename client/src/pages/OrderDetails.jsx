
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { cancelOrder } from "../features/orders/ordersSlice";

function OrderDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const orders = useSelector((state) => state.orders.orders);

  const order = orders.find(
    (item) => String(item.id) === String(id)
  );

  const formatPrice = (price) =>
    `₹${Number(price || 0).toLocaleString("en-IN")}`;

  const formatDate = (date) =>
    new Date(date).toLocaleString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  const handleCancelOrder = () => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this order?"
    );

    if (confirmCancel) {
      dispatch(cancelOrder(order.id));
    }
  };

  // ORDER NOT FOUND
  if (!order) {
    return (
      <main className="order-details-page">
        <div className="order-not-found">
          <div className="order-not-found-icon">📦</div>

          <h1>Order Not Found</h1>

          <p>
            We couldn't find this order. Please check your order ID.
          </p>

          <Link to="/orders" className="order-back-button">
            ← Back to My Orders
          </Link>
        </div>
      </main>
    );
  }

  const orderStatus = order.status || "Pending";

  const steps = [
    "Pending",
    "Processing",
    "Shipped",
    "Delivered",
  ];

  const currentStep = steps.indexOf(orderStatus);

  const totalItems = order.products.reduce(
    (total, product) => total + Number(product.quantity || 1),
    0
  );

  return (
    <main className="order-details-page">
      <div className="order-details-container">

        {/* BREADCRUMB */}
        <div className="order-breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/orders">My Orders</Link>
          <span>/</span>
          <span>Order Details</span>
        </div>

        {/* PAGE HEADER */}
        <div className="order-details-heading">
          <div>
            <h1>Order Details</h1>
            <p>Track and manage your order.</p>
          </div>

          <Link to="/orders" className="order-back-link">
            ← Back to Orders
          </Link>
        </div>

        {/* ORDER SUMMARY */}
        <section className="order-details-card">
          <div className="order-details-header">
            <div>
              <span className="order-details-label">
                ORDER NUMBER
              </span>

              <h2>{order.orderId || order.id}</h2>
            </div>

            <span
              className={`order-status order-status-${orderStatus.toLowerCase()}`}
            >
              {orderStatus}
            </span>
          </div>

          <div className="order-summary-grid">
            <div>
              <span>Order Date</span>
              <strong>{formatDate(order.orderDate)}</strong>
            </div>

            <div>
              <span>Total Items</span>
              <strong>{totalItems} Items</strong>
            </div>

            <div>
              <span>Payment Method</span>
              <strong>
                {order.paymentMethod || "Cash on Delivery"}
              </strong>
            </div>

            <div>
              <span>Total Amount</span>
              <strong className="order-total-highlight">
                {formatPrice(order.totalAmount)}
              </strong>
            </div>
          </div>
        </section>

        {/* ORDER TRACKING */}
        {orderStatus !== "Cancelled" && (
          <section className="order-details-card">
            <div className="order-section-heading">
              <h2>Order Tracking</h2>
              <p>Track your order progress.</p>
            </div>

            <div className="order-tracking">
              {steps.map((step, index) => {
                const completed =
                  currentStep >= index && currentStep !== -1;

                return (
                  <div
                    className={`tracking-step ${
                      completed ? "tracking-step-completed" : ""
                    }`}
                    key={step}
                  >
                    <div className="tracking-step-icon">
                      {completed ? "✓" : index + 1}
                    </div>

                    <span>{step}</span>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* CANCELLED MESSAGE */}
        {orderStatus === "Cancelled" && (
          <section className="order-cancelled-message">
            <span>❌</span>
            <div>
              <h3>Order Cancelled</h3>
              <p>
                This order has been cancelled successfully.
              </p>
            </div>
          </section>
        )}

        {/* ORDERED PRODUCTS */}
        <section className="order-details-card">
          <div className="order-section-heading">
            <h2>Ordered Products</h2>
            <p>{totalItems} items in this order</p>
          </div>

          <div className="order-details-products">
            {order.products.map((product, index) => (
              <div
                className="order-details-product"
                key={`${product.id}-${index}`}
              >
                <div className="order-details-product-image">
                  <img
                    src={product.image}
                    alt={product.name}
                  />
                </div>

                <div className="order-details-product-info">
                  <h3>{product.name}</h3>

                  <span className="order-details-product-category">
                    {product.category || "Product"}
                  </span>

                  <p>Quantity: {product.quantity || 1}</p>
                </div>

                <div className="order-details-product-price">
                  <strong>
                    {formatPrice(
                      product.price * (product.quantity || 1)
                    )}
                  </strong>

                  <span>
                    {formatPrice(product.price)} / item
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CUSTOMER DETAILS */}
        <section className="order-details-card">
          <div className="order-section-heading">
            <h2>Delivery Information</h2>
          </div>

          <div className="delivery-information">
            <div className="delivery-info-icon">👤</div>

            <div className="delivery-info-content">
              <h3>{order.customer?.name || "Customer"}</h3>

              <p>
                📱 {order.customer?.phone || "Phone not available"}
              </p>

              <p>
                📍{" "}
                {order.customer?.address || "Address not available"}
              </p>

              {order.customer?.city && (
                <p>
                  {order.customer.city}
                  {order.customer.state
                    ? `, ${order.customer.state}`
                    : ""}
                </p>
              )}

              {order.customer?.pincode && (
                <p>PIN Code: {order.customer.pincode}</p>
              )}
            </div>
          </div>
        </section>

        {/* PRICE SUMMARY */}
        <section className="order-details-card">
          <div className="order-section-heading">
            <h2>Price Summary</h2>
          </div>

          <div className="order-price-summary">
            <div>
              <span>Subtotal</span>
              <strong>{formatPrice(order.totalAmount)}</strong>
            </div>

            <div>
              <span>Delivery Charges</span>
              <strong className="free-delivery">FREE</strong>
            </div>

            <div className="order-price-total">
              <span>Total Amount</span>
              <strong>{formatPrice(order.totalAmount)}</strong>
            </div>
          </div>
        </section>

        {/* CANCEL ORDER */}
        {orderStatus === "Pending" && (
          <div className="order-details-actions">
            <button
              className="cancel-order-button"
              onClick={handleCancelOrder}
            >
              Cancel Order
            </button>
          </div>
        )}

        {/* FOOTER ACTION */}
        <div className="order-details-footer">
          <Link to="/products" className="continue-shopping-button">
            Continue Shopping →
          </Link>
        </div>

      </div>
    </main>
  );
}

export default OrderDetails;
