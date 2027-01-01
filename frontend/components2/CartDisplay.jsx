import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import "./Apifetch.css";
import "./Cart.css";

const createOrderId = () => `ORD-${Date.now().toString().slice(-6)}`;

const formatPrice = (value) => {
  const num = Number(value);
  return Number.isFinite(num) ? `₹${num.toLocaleString("en-IN")}` : `₹${value}`;
};

const getStockMeta = (stock) => {
  const count = Number(stock);
  if (count <= 0) return { label: "Out of Stock", cls: "out-stock" };
  if (count <= 3) return { label: `Low Stock (${count})`, cls: "low-stock" };
  return { label: "In Stock", cls: "in-stock" };
};

const CartNavbar = ({ navigate }) => (
  <nav className="store-nav">
    <h2
      className="store-nav-brand"
      onClick={() => navigate("/")}
    >
      <span className="store-nav-logo" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
          <path d="M3 6h18" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
      </span>
      <span>My Store</span>
    </h2>

    <div className="store-nav-static-links">
      <button
        type="button"
        className="store-nav-link"
        onClick={() => navigate("/Apifetch")}
      >
        Products
      </button>
      <ThemeToggle />
    </div>
  </nav>
);

const CartDisplay = () => {
  const [cart, setCart] = useState(null);
  const [orderConfirmation, setOrderConfirmation] = useState(null);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const navigate = useNavigate();

  // Close confirmation modal on Escape
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setShowOrderModal(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const getCart = async () => {
      try {
        const storedUser = localStorage.getItem("user");

        if (!storedUser || storedUser === "undefined") {
          alert("Please login first");
          navigate("/Loggin");
          return;
        }

        const user = JSON.parse(storedUser);

        const response = await fetch(
          `http://localhost:5001/api/cart/${user.id}`
        );

        const data = await response.json();

        console.log("Cart response:", data);

        if (response.ok) {
          setCart(data);
        } else {
          alert(data.message || "Failed to get cart");
        }
      } catch (error) {
        console.error("Get cart error:", error);
      }
    };

    getCart();
  }, [navigate]);

  // Delete cart item
  const handleDelete = async (productId) => {
    try {
      const storedUser = localStorage.getItem("user");

      if (!storedUser || storedUser === "undefined") {
        alert("Please login first");
        navigate("/Loggin");
        return;
      }

      const user = JSON.parse(storedUser);

      const response = await fetch(
        "http://localhost:5001/api/cart/remove",
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            userId: user.id,
            productId: productId,
          }),
        }
      );

      const data = await response.json();

      console.log("Delete response:", data);

      if (response.ok) {
        alert("Item removed from cart");
        setCart(data.cart);
      } else {
        alert(data.message || "Failed to remove item");
      }
    } catch (error) {
      console.error("Delete cart item error:", error);
      alert("Something went wrong");
    }
  };

  // Update quantity
  const handleUpdateQuantity = async (productId, newQuantity) => {
    try {
      const storedUser = localStorage.getItem("user");

      if (!storedUser || storedUser === "undefined") {
        alert("Please login first");
        navigate("/Loggin");
        return;
      }

      const user = JSON.parse(storedUser);
      if (newQuantity < 1) {
        alert("Quantity cannot be less than 1");
        return;
      }

      const response = await fetch(
        "http://localhost:5001/api/cart/update",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            userId: user.id,
            productId: productId,
            quantity: newQuantity,
          }),
        }
      );

      const data = await response.json();
      if (response.ok) {
        setCart(data.cart);
      } else {
        alert(data.message || "Failed to update quantity");
      }
    } catch (error) {
      console.error("Quantity update error:", error);
    }
  };

  if (!cart) {
    return (
      <div className="page-shell cart-page">
        <CartNavbar navigate={navigate} />
        <main className="cart-container">
          <div className="cart-header">
            <h1 className="cart-title">My Cart</h1>
          </div>
          <div className="cart-products" aria-label="Loading cart">
            {[0, 1].map((idx) => (
              <div className="cart-skeleton-card" key={idx} aria-hidden="true">
                <div className="skeleton-block cart-skeleton-media" />
                <div className="skeleton-body">
                  <div className="skeleton-block skeleton-line short" />
                  <div className="skeleton-block skeleton-line medium" />
                  <div className="skeleton-block skeleton-line short" />
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    );
  }

  const items = cart.items || [];
  const totalUnits = items.reduce((sum, item) => sum + item.quantity, 0);
  const grandTotal = items.reduce(
    (sum, item) => sum + item.productId.price * item.quantity,
    0
  );

  // Place order (client-side confirmation)
  const handlePlaceOrder = () => {
    if (items.length === 0) return;

    const orderId = createOrderId();
    setOrderConfirmation({
      orderId,
      uniqueItems: items.length,
      totalUnits,
      totalAmount: grandTotal,
    });
    setShowOrderModal(true);
  };

  return (
    <div className="page-shell cart-page">
      <CartNavbar navigate={navigate} />

      <main className="cart-container">
        <div className="cart-header">
          <div className="cart-header-left">
            <h1 className="cart-title">My Cart</h1>
            <span className="cart-count-pill">
              {totalUnits} {totalUnits === 1 ? "item" : "items"}
            </span>
          </div>

          <button
            type="button"
            className="cart-back-btn"
            onClick={() => navigate("/Apifetch")}
          >
            ← Continue Shopping
          </button>
        </div>

        {orderConfirmation && !showOrderModal && (
          <div className="order-banner" role="status" aria-live="polite">
            <div className="order-banner-main">
              <span className="order-banner-icon" aria-hidden="true">✓</span>
              <div>
                <strong>Order confirmed!</strong>{" "}
                <span>
                  Order <code>{orderConfirmation.orderId}</code> ({orderConfirmation.totalUnits}{" "}
                  {orderConfirmation.totalUnits === 1 ? "item" : "items"},{" "}
                  {formatPrice(orderConfirmation.totalAmount)}) has been placed.
                </span>
              </div>
            </div>
            <button
              type="button"
              className="order-banner-close"
              aria-label="Dismiss order confirmation"
              onClick={() => setOrderConfirmation(null)}
            >
              ✕
            </button>
          </div>
        )}

        {items.length > 0 ? (
          <div className="cart-layout">
            {/* Cart items list */}
            <section className="cart-products" aria-label="Cart items">
              {items.map((item, idx) => {
                const product = item.productId;
                const stockMeta = getStockMeta(product.stock);
                const lineTotal = product.price * item.quantity;

                return (
                  <article
                    className="cart-item-card"
                    key={item._id}
                    style={{ animationDelay: `${idx * 50}ms` }}
                  >
                    <div className="cart-item-media">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="product-image"
                      />
                    </div>

                    <div className="cart-item-info">
                      <div className="cart-item-badges">
                        {product.category?.name && (
                          <span className="cart-category-pill">
                            {product.category.name}
                          </span>
                        )}
                        <span className={`stock-badge ${stockMeta.cls}`}>
                          {stockMeta.label}
                        </span>
                      </div>

                      <h3 className="cart-item-title">{product.title}</h3>

                      {product.description && (
                        <p className="cart-item-desc">{product.description}</p>
                      )}

                      <div className="cart-item-meta">
                        <span className="cart-unit-price">
                          {formatPrice(product.price)} each
                        </span>
                        <span>Stock: {product.stock}</span>
                      </div>
                    </div>

                    <div className="cart-item-actions">
                      <p className="cart-line-total">{formatPrice(lineTotal)}</p>

                      <div className="cart-qty-controls" role="group" aria-label={`Quantity for ${product.title}`}>
                        <button
                          type="button"
                          className="cart-qty-btn"
                          aria-label="Decrease quantity"
                          onClick={() =>
                            handleUpdateQuantity(item.productId._id, item.quantity - 1)
                          }
                        >
                          −
                        </button>
                        <span className="cart-qty-value">{item.quantity}</span>
                        <button
                          type="button"
                          className="cart-qty-btn"
                          aria-label="Increase quantity"
                          onClick={() =>
                            handleUpdateQuantity(item.productId._id, item.quantity + 1)
                          }
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        className="cart-delete-btn"
                        onClick={() => handleDelete(item.productId._id)}
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M3 6h18" />
                          <path d="M8 6V4h8v2" />
                          <path d="M19 6l-1 14H6L5 6" />
                        </svg>
                        <span>Delete</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </section>

            {/* Sticky Order Summary */}
            <aside className="cart-summary" aria-label="Cart summary">
              <h3>Cart Summary</h3>
              <div className="cart-summary-rows">
                <div className="cart-summary-row">
                  <span>Unique Products</span>
                  <strong>{items.length}</strong>
                </div>
                <div className="cart-summary-row">
                  <span>Total Quantity</span>
                  <strong>{totalUnits}</strong>
                </div>
              </div>
              <div className="cart-summary-total">
                <span>Total</span>
                <strong>{formatPrice(grandTotal)}</strong>
              </div>
              <button
                type="button"
                className="cart-order-btn"
                onClick={handlePlaceOrder}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <span>Place Order</span>
              </button>
              <button
                type="button"
                className="cart-browse-btn"
                onClick={() => navigate("/Apifetch")}
              >
                Browse More Products
              </button>
            </aside>
          </div>
        ) : (
          <div className="cart-empty">
            <div className="cart-empty-icon" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="8" cy="21" r="1" />
                <circle cx="19" cy="21" r="1" />
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
              </svg>
            </div>
            <h3>Your cart is empty</h3>
            <p>Add products from the store to see them here.</p>
            <button
              type="button"
              className="clear-filters-btn"
              onClick={() => navigate("/Apifetch")}
            >
              Browse Products
            </button>
          </div>
        )}
      </main>

      {/* Order Confirmation Modal */}
      {showOrderModal && orderConfirmation && (
        <div
          className="order-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="order-confirm-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowOrderModal(false);
          }}
        >
          <div className="order-modal">
            <button
              type="button"
              className="order-modal-close"
              aria-label="Close confirmation"
              onClick={() => setShowOrderModal(false)}
            >
              ✕
            </button>

            <div className="order-success-badge" aria-hidden="true">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </div>

            <h2 id="order-confirm-title" className="order-modal-title">
              Order Confirmed!
            </h2>
            <p className="order-modal-text">
              Thank you for shopping with My Store. Your order has been placed successfully.
            </p>

            <div className="order-modal-details">
              <div className="order-modal-row">
                <span>Order ID</span>
                <strong>{orderConfirmation.orderId}</strong>
              </div>
              <div className="order-modal-row">
                <span>Items</span>
                <strong>
                  {orderConfirmation.totalUnits}{" "}
                  {orderConfirmation.totalUnits === 1 ? "item" : "items"}
                </strong>
              </div>
              <div className="order-modal-row order-modal-total">
                <span>Total Amount</span>
                <strong>{formatPrice(orderConfirmation.totalAmount)}</strong>
              </div>
            </div>

            <div className="order-modal-actions">
              <button
                type="button"
                className="cart-order-btn"
                onClick={() => {
                  setShowOrderModal(false);
                  navigate("/Apifetch");
                }}
              >
                Continue Shopping
              </button>
              <button
                type="button"
                className="cart-browse-btn"
                onClick={() => setShowOrderModal(false)}
              >
                Back to Cart
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartDisplay;
