import { useDispatch, useSelector } from "react-redux";

import {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from "../features/cart/cartSlice";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 2499,
    originalPrice: 3999,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    name: "Smart Watch",
    category: "Wearables",
    price: 3499,
    originalPrice: 4999,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    name: "Nike Sneakers",
    category: "Fashion",
    price: 2999,
    originalPrice: 4499,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 4,
    name: "Digital Camera",
    category: "Electronics",
    price: 12999,
    originalPrice: 15999,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 5,
    name: "Premium Sunglasses",
    category: "Accessories",
    price: 1499,
    originalPrice: 2499,
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 6,
    name: "Bluetooth Speaker",
    category: "Electronics",
    price: 1999,
    originalPrice: 2999,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 7,
    name: "Gaming Headset",
    category: "Gaming",
    price: 2799,
    originalPrice: 3999,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1599669454699-248893623440?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 8,
    name: "Mechanical Keyboard",
    category: "Accessories",
    price: 3499,
    originalPrice: 4999,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 9,
    name: "Premium Backpack",
    category: "Fashion",
    price: 1799,
    originalPrice: 2999,
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 10,
    name: "Gaming Mouse",
    category: "Gaming",
    price: 1299,
    originalPrice: 1999,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 11,
    name: "Smartphone",
    category: "Electronics",
    price: 18999,
    originalPrice: 22999,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 12,
    name: "Laptop",
    category: "Electronics",
    price: 54999,
    originalPrice: 64999,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 13,
    name: "Running Shoes",
    category: "Fashion",
    price: 2599,
    originalPrice: 3999,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 14,
    name: "Leather Wallet",
    category: "Accessories",
    price: 999,
    originalPrice: 1499,
    rating: 4.4,
    image:
      "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 15,
    name: "Wireless Earbuds",
    category: "Electronics",
    price: 1799,
    originalPrice: 2999,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 16,
    name: "Premium Analog Watch",
    category: "Wearables",
    price: 3999,
    originalPrice: 5999,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=600&q=80",
  },
];

function Home() {
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.items);

  const categories = [
    { name: "Electronics", icon: "🎧" },
    { name: "Wearables", icon: "⌚" },
    { name: "Fashion", icon: "👟" },
    { name: "Accessories", icon: "🎒" },
  ];

  // GET PRODUCT QUANTITY FROM CART
  const getProductQuantity = (productId) => {
    const cartItem = cartItems.find(
      (item) => item.id === productId
    );

    return cartItem ? cartItem.quantity : 0;
  };

  // ADD PRODUCT TO CART
  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  // INCREASE QUANTITY
  const handleIncreaseQuantity = (productId) => {
    dispatch(increaseQuantity(productId));
  };

  // DECREASE QUANTITY
  const handleDecreaseQuantity = (productId) => {
    const quantity = getProductQuantity(productId);

    if (quantity === 1) {
      dispatch(removeFromCart(productId));
    } else {
      dispatch(decreaseQuantity(productId));
    }
  };

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-badge">
            NEW COLLECTION 2026
          </span>

          <h1>
            Upgrade Your
            <br />
            <span>Lifestyle.</span>
          </h1>

          <p>
            Discover premium products at amazing prices.
            Shop electronics, fashion and much more.
          </p>

          <button
            className="hero-button"
            onClick={() => {
              document
                .querySelector(".products-section")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Shop Now →
          </button>

          <div className="hero-stats">
            <div>
              <strong>10K+</strong>
              <span>Happy Customers</span>
            </div>

            <div>
              <strong>500+</strong>
              <span>Premium Products</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-circle">
            <img
              src={products[0].image}
              alt={products[0].name}
            />
          </div>
        </div>
      </section>

      {/* CATEGORIES SECTION */}
      <section className="categories-section">
        <div className="section-heading">
          <div>
            <span className="section-label">
              EXPLORE
            </span>

            <h2>Shop by Category</h2>
          </div>
        </div>

        <div className="categories-grid">
          {categories.map((category) => (
            <div
              className="category-card"
              key={category.name}
            >
              <span>{category.icon}</span>

              <h3>{category.name}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section className="products-section">
        <div className="section-heading">
          <div>
            <span className="section-label">
              OUR COLLECTION
            </span>

            <h2>Featured Products</h2>
          </div>
        </div>

        <div className="products-grid">
          {products.map((product) => {
            const discount = Math.round(
              ((product.originalPrice - product.price) /
                product.originalPrice) *
                100
            );

            const quantity = getProductQuantity(product.id);

            return (
              <div
                className="product-card"
                key={product.id}
              >
                {/* PRODUCT IMAGE */}
                <div className="product-image">
                  <img
                    src={product.image}
                    alt={product.name}
                  />

                  <span className="product-discount">
                    {discount}% OFF
                  </span>
                </div>

                {/* PRODUCT INFO */}
                <div className="product-info">
                  <span className="product-category">
                    {product.category}
                  </span>

                  <h3>{product.name}</h3>

                  <div className="product-rating">
                    ⭐ {product.rating}
                  </div>

                  {/* PRICE */}
                  <div className="product-price">
                    <strong>
                      ₹{product.price.toLocaleString("en-IN")}
                    </strong>

                    <span className="original-price">
                      ₹
                      {product.originalPrice.toLocaleString(
                        "en-IN"
                      )}
                    </span>
                  </div>

                  {/* QUANTITY CONTROLS */}
                  {quantity > 0 ? (
                    <div className="quantity-control">
                      <button
                        className="quantity-button"
                        onClick={() =>
                          handleDecreaseQuantity(product.id)
                        }
                        aria-label={`Decrease ${product.name} quantity`}
                      >
                        −
                      </button>

                      <span className="quantity-value">
                        {quantity}
                      </span>

                      <button
                        className="quantity-button"
                        onClick={() =>
                          handleIncreaseQuantity(product.id)
                        }
                        aria-label={`Increase ${product.name} quantity`}
                      >
                        +
                      </button>
                    </div>
                  ) : (
                    <button
                      className="add-cart-button"
                      onClick={() =>
                        handleAddToCart(product)
                      }
                    >
                      🛒 Add to Cart
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}

export default Home;