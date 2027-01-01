import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import { API_URL } from "./api";
import "./Apifetch.css";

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

const Apifetch = () => {
  const navigate = useNavigate();

  const storedUser = localStorage.getItem("user");

  let user = null;

  if (storedUser && storedUser !== "undefined") {
    user = JSON.parse(storedUser);
  }

  const isAdmin = user?.role === "admin";

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [showProfile, setShowProfile] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loadedKey, setLoadedKey] = useState("");
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const limit = 3;

  // Selected category
  const [selectedCategory, setSelectedCategory] = useState("all");
  const requestKey = `${search}|${page}|${selectedCategory}`;
  const isLoading = loadedKey !== requestKey;

  // Log out
  const handleSignout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setShowProfile(false);
    setMenuOpen(false);
    navigate("/Loggin");
  };

  // Close overlays on Escape key
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setQuickViewProduct(null);
        setShowProfile(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // =====================================
  // FETCH PRODUCTS
  // =====================================
  useEffect(() => {
    let cancelled = false;

    let url = `${API_URL}/api/products/?search=${encodeURIComponent(search)}&page=${page}&limit=${limit}`;

    // Add category only when a category is selected
    if (selectedCategory !== "all") {
      url += `&category=${selectedCategory}`;
    }

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        if (cancelled) return;
        setProducts(data.products || []);
        setTotalPages(data.totalPages || 1);
      })
      .catch((err) => {
        if (!cancelled) {
          console.log(err);
          setProducts([]);
        }
      })
      .finally(() => {
        if (!cancelled) setLoadedKey(requestKey);
      });

    return () => {
      cancelled = true;
    };
  }, [search, page, selectedCategory, requestKey]);

  // =====================================
  // FETCH CATEGORIES
  // =====================================
  useEffect(() => {
    fetch(`${API_URL}/api/categories/`)
      .then((res) => res.json())
      .then((data) => {
        setCategories(data.categories || []);
      })
      .catch((err) => console.log(err));
  }, []);

  const hasActiveFilters = search.trim() !== "" || selectedCategory !== "all";

  const handleResetFilters = () => {
    setSearch("");
    setSelectedCategory("all");
    setPage(1);
  };

  const handlePageChange = (nextPage) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="page-shell store-page">

      {/* ================= NAVBAR ================= */}

      <nav className="store-nav">

        {/* Logo */}
        <h2
          className="store-nav-brand"
          onClick={() => {
            setMenuOpen(false);
            setShowProfile(false);
            navigate("/");
          }}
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

        <div className="store-nav-controls">

          {/* Collapsible Navbar Links */}
          <div className={`store-nav-links ${menuOpen ? "open" : ""}`}>

            <button
              type="button"
              className="store-nav-link"
              onClick={() => {
                setMenuOpen(false);
                navigate("/Apifetch");
              }}
            >
              Products
            </button>

            <button
              type="button"
              className="store-nav-link"
              onClick={() => {
                setMenuOpen(false);
                navigate("/CartDisplay");
              }}
            >
              My Cart
            </button>

            {isAdmin && (
              <button
                type="button"
                className="store-nav-btn"
                onClick={() => {
                  setMenuOpen(false);
                  navigate("/Add");
                }}
              >
                + Add Product
              </button>
            )}

          </div>

          {/* Right actions: theme toggle + profile/login + mobile menu toggle */}
          <div className="store-nav-actions">

            <ThemeToggle />

            {user ? (
              <div className="profile-wrapper">
                <button
                  type="button"
                  className="profile-btn"
                  aria-label="Account menu"
                  onClick={() => {
                    setMenuOpen(false);
                    setShowProfile(!showProfile);
                  }}
                >
                  👤
                </button>

                {showProfile && (
                  <div className="profile-dropdown">
                    <p className="profile-name">{user.name}</p>
                    <p className="profile-email">{user.email}</p>
                    <button
                      type="button"
                      className="signout-btn"
                      onClick={handleSignout}
                    >
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                type="button"
                className="store-nav-btn"
                onClick={() => {
                  setMenuOpen(false);
                  navigate("/Loggin");
                }}
              >
                login
              </button>
            )}

            <button
              type="button"
              className="store-nav-toggle"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              onClick={() => {
                setShowProfile(false);
                setMenuOpen(!menuOpen);
              }}
            >
              {menuOpen ? "✕" : "☰"}
            </button>

          </div>

        </div>

      </nav>

      {/* ================= MAIN CONTENT ================= */}

      <main className="store-main">

        {/* Hero Banner */}
        <section className="store-hero">
          <div className="store-hero-content">
            <span className="store-hero-badge">
              {isAdmin ? "Admin Panel" : "Online Store"}
            </span>
            <h1 className="store-heading">Welcome to My Store</h1>
            <p className="store-subtitle">
              {isAdmin
                ? "Browse, search, filter by category, and manage your store products."
                : "Search products, filter by category, tap any item for a quick look, and add to your cart."}
            </p>
          </div>

          <div className="store-hero-pill">
            <strong>{products.length}</strong>
            <span>{products.length === 1 ? "Item on page" : "Items on page"}</span>
          </div>
        </section>

        {/* Search & Category Filter */}
        <section className="filter-toolbar" aria-label="Search and filter products">
          <div className="search-row">
            <div className="search-input-wrap">
              <span className="search-icon" aria-hidden="true">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
              </span>
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                className="search-input"
              />
              {search && (
                <button
                  type="button"
                  className="search-clear-btn"
                  aria-label="Clear search"
                  onClick={() => {
                    setSearch("");
                    setPage(1);
                  }}
                >
                  ✕
                </button>
              )}
            </div>

            <div className="category-select-wrap">
              <select
                className="category-dropdown"
                aria-label="Select category"
                value={selectedCategory}
                onChange={(e) => {
                  setSelectedCategory(e.target.value);
                  setPage(1);
                }}
              >
                <option value="all">All Products</option>
                {categories.map((category) => (
                  <option key={category._id} value={category._id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Interactive Category Chips */}
          <div className="category-chips-row">
            <div className="category-chips" role="tablist" aria-label="Product categories">
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === "all"}
                className={`category-chip ${selectedCategory === "all" ? "active" : ""}`}
                onClick={() => {
                  setSelectedCategory("all");
                  setPage(1);
                }}
              >
                All Products
              </button>
              {categories.map((category) => (
                <button
                  key={category._id}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === category._id}
                  className={`category-chip ${selectedCategory === category._id ? "active" : ""}`}
                  onClick={() => {
                    setSelectedCategory(category._id);
                    setPage(1);
                  }}
                >
                  {category.name}
                </button>
              ))}
            </div>

            <div className="results-meta">
              <span>Page {page} of {totalPages}</span>
              {hasActiveFilters && (
                <button
                  type="button"
                  className="reset-link-btn"
                  onClick={handleResetFilters}
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="product-section" aria-live="polite">
          {isLoading ? (
            Array.from({ length: limit }).map((_, idx) => (
              <div className="skeleton-card" key={`skel-${idx}`} aria-hidden="true">
                <div className="skeleton-block skeleton-media" />
                <div className="skeleton-body">
                  <div className="skeleton-block skeleton-line short" />
                  <div className="skeleton-block skeleton-line medium" />
                  <div className="skeleton-block skeleton-line short" />
                  <div className="skeleton-block skeleton-line btn" />
                </div>
              </div>
            ))
          ) : products.length > 0 ? (
            products.map((product, index) => {
              const stockMeta = getStockMeta(product.stock);
              return (
                <article
                  className="product-card"
                  key={product._id}
                  style={{ animationDelay: `${index * 60}ms` }}
                >
                  <div
                    className="product-media"
                    role="button"
                    tabIndex={0}
                    aria-label={`Quick view ${product.title}`}
                    onClick={() => setQuickViewProduct(product)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setQuickViewProduct(product);
                      }
                    }}
                  >
                    <img
                      src={product.image}
                      alt={product.title}
                      className="product-card-img"
                    />
                    <span className={`stock-badge ${stockMeta.cls}`}>
                      {stockMeta.label}
                    </span>
                    <span className="quick-view-pill">Quick View</span>
                  </div>

                  <div className="product-body">
                    {product.category?.name && (
                      <span className="product-category-label">
                        {product.category.name}
                      </span>
                    )}

                    <h3
                      className="product-title"
                      onClick={() => setQuickViewProduct(product)}
                    >
                      {product.title}
                    </h3>

                    <div className="product-meta-row">
                      <p className="product-price">{formatPrice(product.price)}</p>
                      <p className="product-stock-text">Stock: {product.stock}</p>
                    </div>

                    <footer className="product-footer">
                      {isAdmin ? (
                        <button
                          type="button"
                          className="btn btn-edit"
                          onClick={() => navigate(`/Edit/${product._id}`)}
                        >
                          EDIT
                        </button>
                      ) : (
                        <button
                          type="button"
                          className="btn btn-cart"
                          onClick={() => navigate(`/Cart/${product._id}`)}
                        >
                          Add To Cart
                        </button>
                      )}
                    </footer>
                  </div>
                </article>
              );
            })
          ) : (
            <div className="empty-state">
              <div className="empty-state-icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
              </div>
              <h3>No products found</h3>
              <p>
                {hasActiveFilters
                  ? "Try a different search term or clear your active filters."
                  : "Products will appear here once they are available."}
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  className="clear-filters-btn"
                  onClick={handleResetFilters}
                >
                  Clear Filters
                </button>
              )}
            </div>
          )}
        </section>

        {/* Pagination */}
        <div className="pagination">
          <button
            type="button"
            className="page-btn"
            onClick={() => handlePageChange(page - 1)}
            disabled={page === 1}
          >
            Previous
          </button>

          <span className="page-number">
            Page {page} of {totalPages}
          </span>

          <button
            type="button"
            className="page-btn"
            onClick={() => handlePageChange(page + 1)}
            disabled={page === totalPages}
          >
            Next
          </button>
        </div>

      </main>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <div
          className="qv-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="qv-product-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setQuickViewProduct(null);
          }}
        >
          <div className="qv-modal">
            <button
              type="button"
              className="qv-close"
              aria-label="Close quick view"
              onClick={() => setQuickViewProduct(null)}
            >
              ✕
            </button>

            <div className="qv-media">
              <img
                src={quickViewProduct.image}
                alt={quickViewProduct.title}
              />
            </div>

            <div className="qv-body">
              <div className="qv-badges">
                {quickViewProduct.category?.name && (
                  <span className="qv-category-pill">
                    {quickViewProduct.category.name}
                  </span>
                )}
                <span className={`stock-badge ${getStockMeta(quickViewProduct.stock).cls}`}>
                  {getStockMeta(quickViewProduct.stock).label}
                </span>
              </div>

              <h2 id="qv-product-title" className="qv-title">
                {quickViewProduct.title}
              </h2>

              <p className="qv-price">{formatPrice(quickViewProduct.price)}</p>

              {quickViewProduct.description && (
                <p className="qv-desc">{quickViewProduct.description}</p>
              )}

              <p className="product-stock-text">
                Available stock: {quickViewProduct.stock}
              </p>

              <div className="qv-actions">
                {isAdmin ? (
                  <button
                    type="button"
                    className="btn btn-edit"
                    onClick={() => {
                      const id = quickViewProduct._id;
                      setQuickViewProduct(null);
                      navigate(`/Edit/${id}`);
                    }}
                  >
                    EDIT
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn"
                    onClick={() => {
                      const id = quickViewProduct._id;
                      setQuickViewProduct(null);
                      navigate(`/Cart/${id}`);
                    }}
                  >
                    Add To Cart
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Apifetch;
