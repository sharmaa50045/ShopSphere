
import { useDispatch, useSelector } from "react-redux";
import {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from "../features/cart/cartSlice";
import { useState } from "react";

const products = [
  {
    id: 1,
    name: "boAt Rockerz 550 Wireless Headphones",
    category: "Electronics",
    brand: "boAt",
    price: 2499,
    oldPrice: 3999,
    rating: 4.5,
    reviews: 8420,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    name: "Fire-Boltt Smart Watch Bluetooth Calling",
    category: "Wearables",
    brand: "Fire-Boltt",
    price: 3499,
    oldPrice: 4999,
    rating: 4.4,
    reviews: 5210,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    name: "Nike Air Max Running Shoes",
    category: "Fashion",
    brand: "Nike",
    price: 2999,
    oldPrice: 4499,
    rating: 4.6,
    reviews: 3982,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 4,
    name: "Canon EOS 200D DSLR Camera",
    category: "Electronics",
    brand: "Canon",
    price: 12999,
    oldPrice: 15999,
    rating: 4.7,
    reviews: 2326,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 5,
    name: "Apple AirPods Pro",
    category: "Electronics",
    brand: "Apple",
    price: 8999,
    oldPrice: 11999,
    rating: 4.8,
    reviews: 1240,
    image: "https://images.unsplash.com/photo-1603351154351-5e2d7b3b3f9d?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 6,
    name: "Premium Running Sneakers",
    category: "Fashion",
    brand: "Nike",
    price: 3499,
    oldPrice: 4999,
    rating: 4.5,
    reviews: 1980,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 7,
    name: "Apple MacBook Laptop",
    category: "Laptops",
    brand: "Apple",
    price: 54999,
    oldPrice: 64999,
    rating: 4.8,
    reviews: 980,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 8,
    name: "Samsung Premium Smartphone",
    category: "Mobiles",
    brand: "Samsung",
    price: 24999,
    oldPrice: 29999,
    rating: 4.6,
    reviews: 3200,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 9,
    name: "boAt Stone Bluetooth Speaker",
    category: "Electronics",
    brand: "boAt",
    price: 2499,
    oldPrice: 2999,
    rating: 4.6,
    reviews: 3200,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 10,
    name: "HP OmniBook 3 Laptop",
    category: "Laptops",
    brand: "HP",
    price: 62999,
    oldPrice: 69999,
    rating: 4.6,
    reviews: 3200,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 11,
    name: "Apple iPhone 15",
    category: "Mobiles",
    brand: "Apple",
    price: 59999,
    oldPrice: 69999,
    rating: 4.8,
    reviews: 6500,
    image: "https://images.unsplash.com/photo-1592921870789-04563d55041c?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 12,
    name: "Samsung Galaxy Smartphone",
    category: "Mobiles",
    brand: "Samsung",
    price: 32999,
    oldPrice: 39999,
    rating: 4.7,
    reviews: 4200,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 13,
    name: "Wireless Gaming Mouse",
    category: "Accessories",
    brand: "Logitech",
    price: 1499,
    oldPrice: 2499,
    rating: 4.5,
    reviews: 2100,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 14,
    name: "Mechanical Gaming Keyboard",
    category: "Accessories",
    brand: "Redragon",
    price: 2999,
    oldPrice: 3999,
    rating: 4.6,
    reviews: 1850,
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 15,
    name: "Premium Bluetooth Headphones",
    category: "Electronics",
    brand: "Sony",
    price: 4999,
    oldPrice: 6999,
    rating: 4.7,
    reviews: 3500,
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 16,
    name: "Classic Leather Watch",
    category: "Wearables",
    brand: "Fossil",
    price: 3999,
    oldPrice: 5999,
    rating: 4.5,
    reviews: 1200,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 17,
    name: "Adidas Casual Sneakers",
    category: "Fashion",
    brand: "Adidas",
    price: 2799,
    oldPrice: 3999,
    rating: 4.6,
    reviews: 2450,
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 18,
    name: "Premium Leather Backpack",
    category: "Accessories",
    brand: "American Tourister",
    price: 1999,
    oldPrice: 2999,
    rating: 4.5,
    reviews: 1800,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 19,
    name: "Wireless Charging Pad",
    category: "Accessories",
    brand: "Samsung",
    price: 999,
    oldPrice: 1499,
    rating: 4.4,
    reviews: 980,
    image: "https://images.unsplash.com/photo-1591290619765-8c6f7a4d3b9f?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 20,
    name: "Portable Power Bank 20000mAh",
    category: "Accessories",
    brand: "Anker",
    price: 1999,
    oldPrice: 2999,
    rating: 4.6,
    reviews: 3100,
    image: "https://images.unsplash.com/photo-1609592424854-9e5e4f7b2c3e?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 21,
    name: "Premium Tablet",
    category: "Electronics",
    brand: "Samsung",
    price: 24999,
    oldPrice: 29999,
    rating: 4.7,
    reviews: 1400,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 22,
    name: "Gaming Laptop",
    category: "Laptops",
    brand: "ASUS",
    price: 79999,
    oldPrice: 89999,
    rating: 4.8,
    reviews: 2100,
    image: "https://images.unsplash.com/photo-1603302576835-7e7e2a8e7b6d?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 23,
    name: "Smart LED Monitor",
    category: "Electronics",
    brand: "Samsung",
    price: 12999,
    oldPrice: 15999,
    rating: 4.6,
    reviews: 1700,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 24,
    name: "Premium Camera Lens",
    category: "Electronics",
    brand: "Canon",
    price: 18999,
    oldPrice: 22999,
    rating: 4.8,
    reviews: 890,
    image: "https://images.unsplash.com/photo-1617005082133-1f8c7b5b5e9d?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 25,
    name: "Smart Fitness Band",
    category: "Wearables",
    brand: "Xiaomi",
    price: 1999,
    oldPrice: 2999,
    rating: 4.4,
    reviews: 2800,
    image: "https://images.unsplash.com/photo-1576243345690-4e4b79b9e1a5?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 26,
    name: "Premium Sunglasses",
    category: "Fashion",
    brand: "Ray-Ban",
    price: 2499,
    oldPrice: 3999,
    rating: 4.6,
    reviews: 1300,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 27,
    name: "Men's Casual Jacket",
    category: "Fashion",
    brand: "Puma",
    price: 2999,
    oldPrice: 4999,
    rating: 4.5,
    reviews: 1100,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 28,
    name: "Premium Smart Speaker",
    category: "Electronics",
    brand: "Amazon",
    price: 3499,
    oldPrice: 4999,
    rating: 4.7,
    reviews: 2600,
    image: "https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 29,
    name: "USB-C Fast Charging Cable",
    category: "Accessories",
    brand: "Anker",
    price: 499,
    oldPrice: 999,
    rating: 4.5,
    reviews: 4200,
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 30,
    name: "Premium Office Chair",
    category: "Accessories",
    brand: "Ergo",
    price: 8999,
    oldPrice: 11999,
    rating: 4.7,
    reviews: 850,
    image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&w=600&q=80",
  },
];

function Products() {
  const dispatch = useDispatch();

  // Redux Cart Data
  const cartItems = useSelector((state) => state.cart.items);

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Products");
  const [sort, setSort] = useState("Popularity");
  const [maxPrice, setMaxPrice] = useState(100000);
  const [wishlist, setWishlist] = useState([]);

  const categories = [
    "All Products",
    "Electronics",
    "Mobiles",
    "Laptops",
    "Accessories",
    "Wearables",
    "Fashion",
  ];

  // Get product quantity from Redux Cart
  const getProductQuantity = (productId) => {
    const cartItem = cartItems.find(
      (item) => item.id === productId
    );

    return cartItem ? cartItem.quantity : 0;
  };

  // Add Product to Cart
  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  // Increase Quantity
  const handleIncreaseQuantity = (productId) => {
    dispatch(increaseQuantity(productId));
  };

  // Decrease Quantity
  const handleDecreaseQuantity = (productId) => {
    const quantity = getProductQuantity(productId);

    if (quantity <= 1) {
      dispatch(removeFromCart(productId));
    } else {
      dispatch(decreaseQuantity(productId));
    }
  };

  // Filter Products
  const filteredProducts = products
    .filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === "All Products" ||
        product.category === selectedCategory;

      const matchesPrice = product.price <= maxPrice;

      return matchesSearch && matchesCategory && matchesPrice;
    })
    .sort((a, b) => {
      switch (sort) {
        case "Price: Low to High":
          return a.price - b.price;

        case "Price: High to Low":
          return b.price - a.price;

        case "Rating":
          return b.rating - a.rating;

        case "Popularity":
          return b.reviews - a.reviews;

        default:
          return 0;
      }
    });

  // Wishlist Function
  const toggleWishlist = (id) => {
    setWishlist((previousWishlist) =>
      previousWishlist.includes(id)
        ? previousWishlist.filter((item) => item !== id)
        : [...previousWishlist, id]
    );
  };

  return (
    <main className="shop-products-page">

      {/* Breadcrumb */}
      <div className="shop-breadcrumb">
        <a href="/">Home</a>
        <span>›</span>
        <span>Products</span>
      </div>

      {/* Banner */}
      <section className="shop-products-banner">
        <div className="shop-banner-content">
          <span>OUR COLLECTION</span>
          <h1>Explore Our Products</h1>

          <p>
            Discover premium products at amazing prices
            with the best quality and latest trends.
          </p>
        </div>
      </section>

      {/* Products Layout */}
      <div className="shop-products-layout">

        {/* Sidebar */}
        <aside className="shop-filter-sidebar">
          <h2>Filters</h2>

          {/* Categories */}
          <div className="filter-group">
            <h3>Categories</h3>

            {categories.map((category) => (
              <label
                className="filter-option"
                key={category}
              >
                <input
                  type="radio"
                  name="category"
                  checked={selectedCategory === category}
                  onChange={() => setSelectedCategory(category)}
                />

                <span>{category}</span>
              </label>
            ))}
          </div>

          {/* Price Filter */}
          <div className="filter-group">
            <h3>Price Range</h3>

            <input
              type="range"
              min="0"
              max="100000"
              step="500"
              value={maxPrice}
              onChange={(event) =>
                setMaxPrice(Number(event.target.value))
              }
            />

            <p>
              ₹0 – ₹{maxPrice.toLocaleString("en-IN")}
            </p>
          </div>

          {/* Brands */}
          <div className="filter-group">
            <h3>Popular Brands</h3>

            <p className="brand-filter-text">
              Apple · Samsung · boAt · Nike · Canon · HP
            </p>
          </div>
        </aside>

        {/* Products Content */}
        <section className="shop-products-content">

          {/* Toolbar */}
          <div className="shop-products-toolbar">
            <input
              type="search"
              placeholder="Search products..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
            >
              <option value="Popularity">Popularity</option>
              <option value="Price: Low to High">
                Price: Low to High
              </option>
              <option value="Price: High to Low">
                Price: High to Low
              </option>
              <option value="Rating">Rating</option>
            </select>
          </div>

          {/* Product Count */}
          <p className="shop-products-count">
            Showing {filteredProducts.length} Products
          </p>

          {/* Product Grid */}
          <div className="shop-product-grid">
            {filteredProducts.map((product) => {
              const discount =
                product.oldPrice > product.price
                  ? Math.round(
                      ((product.oldPrice - product.price) /
                        product.oldPrice) *
                        100
                    )
                  : 0;

              const isWishlisted = wishlist.includes(product.id);
              const quantity = getProductQuantity(product.id);

              return (
                <article
                  className="shop-product-card"
                  key={product.id}
                >

                  {/* Product Image */}
                  <div className="shop-product-image">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                    />

                    {discount > 0 && (
                      <span className="shop-discount-badge">
                        -{discount}%
                      </span>
                    )}

                    {/* Wishlist Button */}
                    <button
                      type="button"
                      className={`shop-wishlist-button ${
                        isWishlisted ? "active" : ""
                      }`}
                      onClick={() => toggleWishlist(product.id)}
                      aria-label={
                        isWishlisted
                          ? "Remove from wishlist"
                          : "Add to wishlist"
                      }
                    >
                      {isWishlisted ? "♥" : "♡"}
                    </button>
                  </div>

                  {/* Product Details */}
                  <div className="shop-product-details">
                    <h3>{product.name}</h3>

                    <div className="shop-product-rating">
                      <span>⭐ {product.rating}</span>

                      <span>
                        ({product.reviews.toLocaleString("en-IN")})
                      </span>
                    </div>

                    {/* Prices */}
                    <div className="shop-product-prices">
                      <strong>
                        ₹{product.price.toLocaleString("en-IN")}
                      </strong>

                      <del>
                        ₹{product.oldPrice.toLocaleString("en-IN")}
                      </del>
                    </div>

                    {/* Quantity Control / Add To Cart */}
                    {quantity > 0 ? (
                      <div className="quantity-control">
                        <button
                          type="button"
                          className="quantity-button"
                          onClick={() =>
                            handleDecreaseQuantity(product.id)
                          }
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>

                        <span className="quantity-value">
                          {quantity}
                        </span>

                        <button
                          type="button"
                          className="quantity-button"
                          onClick={() =>
                            handleIncreaseQuantity(product.id)
                          }
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        className="shop-add-cart-button"
                        onClick={() => handleAddToCart(product)}
                      >
                        🛒 Add to Cart
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Empty State */}
          {filteredProducts.length === 0 && (
            <div className="shop-empty-results">
              <h2>No products found</h2>

              <p>
                Try changing your search or filters.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setSelectedCategory("All Products");
                  setMaxPrice(100000);
                }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default Products;
