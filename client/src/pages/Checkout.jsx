import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { clearCart } from "../features/cart/cartSlice";
import { addOrder } from "../features/orders/ordersSlice";

import "./Checkout.css";

const paymentMethods = [
  {
    id: "cod",
    name: "Cash on Delivery",
    description: "Pay when your order arrives",
    logos: [],
  },
  {
    id: "upi",
    name: "UPI",
    description: "Pay using any UPI app",
    logos: ["https://cdn.simpleicons.org/upi"],
  },
  {
    id: "googlepay",
    name: "Google Pay",
    description: "Fast and secure payment",
    logos: ["https://cdn.simpleicons.org/googlepay"],
  },
  {
    id: "phonepe",
    name: "PhonePe",
    description: "Pay securely with PhonePe",
    logos: ["https://cdn.simpleicons.org/phonepe"],
  },
  {
    id: "paytm",
    name: "Paytm",
    description: "Pay with Paytm wallet or UPI",
    logos: ["https://cdn.simpleicons.org/paytm"],
  },
  {
    id: "card",
    name: "Debit / Credit Card",
    description: "Visa, Mastercard and other cards",
    logos: [
      "https://cdn.simpleicons.org/visa",
      "https://cdn.simpleicons.org/mastercard",
    ],
  },
  {
    id: "netbanking",
    name: "Net Banking",
    description: "Pay directly from your bank",
    logos: [],
  },
];

const Checkout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.items || []);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    paymentMethod: "cod",
  });

  const [errors, setErrors] = useState({});
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shipping = subtotal >= 999 ? 0 : 99;
  const totalAmount = subtotal + shipping;

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = "Enter a valid 10-digit Indian mobile number";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
    }

    if (!formData.city.trim()) {
      newErrors.city = "City is required";
    }

    if (!formData.state.trim()) {
      newErrors.state = "State is required";
    }

    if (!formData.pincode.trim()) {
      newErrors.pincode = "PIN code is required";
    } else if (!/^\d{6}$/.test(formData.pincode)) {
      newErrors.pincode = "Enter a valid 6-digit PIN code";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    if (cartItems.length === 0) {
      return;
    }

    const orderId = `SS${Date.now().toString().slice(-8)}`;

    const order = {
      id: orderId,
      orderId,
      customer: { ...formData },
      products: cartItems.map((item) => ({ ...item })),
      subtotal,
      shipping,
      totalAmount,
      status: "Pending",
      paymentMethod: formData.paymentMethod,
      date: new Date().toISOString(),
    };

    dispatch(addOrder(order));

    setOrderDetails({
      orderId,
      orderAmount: totalAmount,
      paymentMethod: formData.paymentMethod,
    });

    setOrderSuccess(true);
    dispatch(clearCart());
  };

  const getPaymentName = (id) => {
    return paymentMethods.find((method) => method.id === id)?.name || id;
  };

  if (orderSuccess) {
    return (
      <div className="checkout-success-page">
        <div className="checkout-success-card">
          <div className="success-icon">
            <svg
              viewBox="0 0 24 24"
              width="48"
              height="48"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path d="M20 6L9 17l-5-5" />
            </svg>
          </div>

          <h1>Order Placed Successfully!</h1>

          <p className="success-message">
            Thank you for shopping with ShopSphere.
          </p>

          <div className="success-order-details">
            <div>
              <span>Order ID</span>
              <strong>{orderDetails?.orderId}</strong>
            </div>

            <div>
              <span>Order Amount</span>
              <strong>₹{orderDetails?.orderAmount.toLocaleString("en-IN")}</strong>
            </div>

            <div>
              <span>Payment Method</span>
              <strong>{getPaymentName(orderDetails?.paymentMethod)}</strong>
            </div>
          </div>

          <p className="success-note">
            Your order has been saved successfully.
          </p>

          <div className="success-buttons">
            <button
              className="continue-shopping-btn"
              onClick={() => navigate("/products")}
            >
              Continue Shopping
            </button>

            <button
              className="home-btn"
              onClick={() => navigate("/")}
            >
              Go to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="checkout-empty">
        <div className="empty-cart-icon">🛒</div>
        <h2>Your cart is empty</h2>
        <p>Add products to your cart before checkout.</p>

        <button onClick={() => navigate("/products")}>
          Explore Products
        </button>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="checkout-container">

        <div className="checkout-heading">
          <h1>Checkout</h1>
          <p>Complete your order securely</p>
        </div>

        <form onSubmit={handlePlaceOrder}>
          <div className="checkout-layout">

            {/* LEFT SECTION */}
            <div className="checkout-left">

              {/* DELIVERY INFORMATION */}
              <section className="checkout-card">
                <div className="checkout-section-heading">
                  <div className="section-number">01</div>
                  <div>
                    <h2>Delivery Information</h2>
                    <p>Enter your shipping details</p>
                  </div>
                </div>

                <div className="checkout-form-grid">

                  <div className="form-group full-width">
                    <label>Full Name *</label>
                    <input
                      type="text"
                      name="fullName"
                      placeholder="Enter your full name"
                      value={formData.fullName}
                      onChange={handleChange}
                    />
                    {errors.fullName && (
                      <span className="form-error">{errors.fullName}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label>Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="example@email.com"
                      value={formData.email}
                      onChange={handleChange}
                    />
                    {errors.email && (
                      <span className="form-error">{errors.email}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label>Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="10-digit mobile number"
                      maxLength="10"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                    {errors.phone && (
                      <span className="form-error">{errors.phone}</span>
                    )}
                  </div>

                  <div className="form-group full-width">
                    <label>Full Address *</label>
                    <textarea
                      name="address"
                      placeholder="House number, street, area, landmark"
                      rows="3"
                      value={formData.address}
                      onChange={handleChange}
                    />
                    {errors.address && (
                      <span className="form-error">{errors.address}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label>City *</label>
                    <input
                      type="text"
                      name="city"
                      placeholder="Your city"
                      value={formData.city}
                      onChange={handleChange}
                    />
                    {errors.city && (
                      <span className="form-error">{errors.city}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label>State *</label>
                    <input
                      type="text"
                      name="state"
                      placeholder="Your state"
                      value={formData.state}
                      onChange={handleChange}
                    />
                    {errors.state && (
                      <span className="form-error">{errors.state}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label>PIN Code *</label>
                    <input
                      type="text"
                      name="pincode"
                      placeholder="6-digit PIN code"
                      maxLength="6"
                      value={formData.pincode}
                      onChange={handleChange}
                    />
                    {errors.pincode && (
                      <span className="form-error">{errors.pincode}</span>
                    )}
                  </div>

                </div>
              </section>

              {/* PAYMENT METHODS */}
              <section className="checkout-card">
                <div className="checkout-section-heading">
                  <div className="section-number">02</div>
                  <div>
                    <h2>Payment Method</h2>
                    <p>Select your preferred payment method</p>
                  </div>
                </div>

                <div className="payment-methods">

                  {paymentMethods.map((method) => (
                    <label
                      key={method.id}
                      className={`payment-option ${
                        formData.paymentMethod === method.id
                          ? "payment-selected"
                          : ""
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method.id}
                        checked={formData.paymentMethod === method.id}
                        onChange={handleChange}
                      />

                      <div className="payment-logo-container">

                        {method.logos.length > 0 ? (
                          <div className="payment-logos">
                            {method.logos.map((logo, index) => (
                              <img
                                key={index}
                                src={logo}
                                alt={`${method.name} logo`}
                                className="payment-logo"
                              />
                            ))}
                          </div>
                        ) : (
                          <div className="payment-fallback-logo">
                            {method.id === "cod" ? (
                              <svg
                                viewBox="0 0 48 48"
                                width="36"
                                height="36"
                                fill="none"
                              >
                                <rect
                                  x="6"
                                  y="11"
                                  width="36"
                                  height="26"
                                  rx="5"
                                  stroke="currentColor"
                                  strokeWidth="2.5"
                                />
                                <path
                                  d="M6 19h36M16 29h8"
                                  stroke="currentColor"
                                  strokeWidth="2.5"
                                  strokeLinecap="round"
                                />
                                <circle
                                  cx="33"
                                  cy="29"
                                  r="4"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                />
                              </svg>
                            ) : (
                              <svg
                                viewBox="0 0 48 48"
                                width="36"
                                height="36"
                                fill="none"
                              >
                                <rect
                                  x="5"
                                  y="9"
                                  width="38"
                                  height="30"
                                  rx="5"
                                  stroke="currentColor"
                                  strokeWidth="2.5"
                                />
                                <path
                                  d="M5 18h38M12 29h10"
                                  stroke="currentColor"
                                  strokeWidth="2.5"
                                  strokeLinecap="round"
                                />
                              </svg>
                            )}
                          </div>
                        )}

                      </div>

                      <div className="payment-info">
                        <strong>{method.name}</strong>
                        <p>{method.description}</p>
                      </div>

                      <div className="payment-radio-indicator">
                        {formData.paymentMethod === method.id && (
                          <span>✓</span>
                        )}
                      </div>
                    </label>
                  ))}

                </div>

                <div className="payment-security-note">
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <rect x="4" y="11" width="16" height="10" rx="2" />
                    <path d="M8 11V7a4 4 0 018 0v4" />
                  </svg>

                  <span>Your payment information is protected.</span>
                </div>

              </section>
            </div>

            {/* RIGHT SECTION */}
            <aside className="checkout-right">

              <section className="order-summary-card">
                <h2>Order Summary</h2>
                <p className="summary-subtitle">
                  {totalItems} item(s) in your cart
                </p>

                <div className="checkout-products">

                  {cartItems.map((item) => (
                    <div className="checkout-product" key={item.id}>
                      <div className="checkout-product-image">
                        <img
                          src={item.image}
                          alt={item.name}
                        />

                        <span className="checkout-product-quantity">
                          {item.quantity}
                        </span>
                      </div>

                      <div className="checkout-product-info">
                        <h3>{item.name}</h3>
                        <p>Qty: {item.quantity}</p>
                      </div>

                      <strong>
                        ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                      </strong>
                    </div>
                  ))}

                </div>

                <div className="summary-divider" />

                <div className="summary-row">
                  <span>Subtotal</span>
                  <strong>₹{subtotal.toLocaleString("en-IN")}</strong>
                </div>

                <div className="summary-row">
                  <span>Shipping</span>
                  <strong>
                    {shipping === 0 ? (
                      <span className="free-shipping">FREE</span>
                    ) : (
                      `₹${shipping}`
                    )}
                  </strong>
                </div>

                {shipping > 0 && (
                  <div className="free-shipping-message">
                    Add ₹{(999 - subtotal).toLocaleString("en-IN")} more for free
                    shipping
                  </div>
                )}

                <div className="summary-divider" />

                <div className="summary-total">
                  <span>Total Amount</span>
                  <strong>₹{totalAmount.toLocaleString("en-IN")}</strong>
                </div>

                <button
                  type="submit"
                  className="place-order-btn"
                >
                  Place Order
                  <span>→</span>
                </button>

                <div className="checkout-trust">
                  <div>🔒 Secure Checkout</div>
                  <div>✓ Quality Products</div>
                </div>

              </section>

            </aside>

          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
