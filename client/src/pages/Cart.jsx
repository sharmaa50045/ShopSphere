
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} from "../features/cart/cartSlice";

function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.items);

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shipping = 0;
  const tax = 0;
  const totalPrice = subtotal + shipping + tax;

  // Quantity decrease
  const handleDecrease = (item) => {
    if (item.quantity <= 1) {
      dispatch(removeFromCart(item.id));
    } else {
      dispatch(decreaseQuantity(item.id));
    }
  };

  // Empty Cart
  if (cartItems.length === 0) {
    return (
      <main className="cart-page">
        <div className="empty-cart">
          <div className="empty-cart-icon">🛒</div>

          <h1>Your Cart is Empty</h1>

          <p>
            Your shopping cart is waiting for some amazing products.
          </p>

          <button
            className="continue-shopping-btn"
            onClick={() => navigate("/products")}
          >
            Continue Shopping
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="cart-page">
      <div className="cart-container">

        {/* Header */}
        <div className="cart-header">
          <div>
            <h1>Shopping Cart</h1>
            <p>{totalItems} items in your cart</p>
          </div>

          <button
            className="clear-cart-btn"
            onClick={() => dispatch(clearCart())}
          >
            Clear Cart
          </button>
        </div>

        {/* Main Layout */}
        <div className="cart-layout">

          {/* Cart Products */}
          <section className="cart-items">

            {cartItems.map((item) => (
              <article className="cart-item" key={item.id}>

                {/* Product Image */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-item-image"
                />

                {/* Product Details */}
                <div className="cart-item-details">
                  <h3>{item.name}</h3>

                  <p className="cart-item-price">
                    ₹{item.price.toLocaleString("en-IN")}
                  </p>

                  <p className="cart-item-stock">
                    ✓ In Stock
                  </p>

                  {/* Quantity */}
                  <div className="cart-quantity">
                    <button
                      type="button"
                      onClick={() => handleDecrease(item)}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      type="button"
                      onClick={() =>
                        dispatch(increaseQuantity(item.id))
                      }
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Item Total + Remove */}
                <div className="cart-item-actions">
                  <p className="cart-item-total">
                    ₹
                    {(item.price * item.quantity).toLocaleString(
                      "en-IN"
                    )}
                  </p>

                  <button
                    type="button"
                    className="remove-cart-item"
                    onClick={() =>
                      dispatch(removeFromCart(item.id))
                    }
                  >
                    🗑 Remove
                  </button>
                </div>
              </article>
            ))}

            {/* Continue Shopping */}
            <button
              className="continue-shopping-btn"
              onClick={() => navigate("/products")}
            >
              ← Continue Shopping
            </button>
          </section>

          {/* Order Summary */}
          <aside className="cart-summary">

            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Subtotal ({totalItems} items)</span>
              <span>
                ₹{subtotal.toLocaleString("en-IN")}
              </span>
            </div>

            <div className="summary-row">
              <span>Shipping</span>
              <span className="free-shipping">FREE</span>
            </div>

            <div className="summary-row">
              <span>Tax</span>
              <span>Included</span>
            </div>

            <div className="summary-row">
              <span>Discount</span>
              <span>₹0</span>
            </div>

            <hr />

            <div className="summary-total">
              <span>Total Amount</span>

              <span>
                ₹{totalPrice.toLocaleString("en-IN")}
              </span>
            </div>

            {/* Checkout */}
            <button
              type="button"
              className="checkout-btn"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout →
            </button>

            <div className="cart-security">
              <p>🔒 Secure Checkout</p>
              <p>🚚 Free Shipping</p>
              <p>↩️ Easy Returns</p>
            </div>

          </aside>
        </div>
      </div>
    </main>
  );
}

export default Cart;
