// File: src/pages/Products.jsx
// Purpose: Renders product search results with category, price, and sort filters.

// Import { useMemo, useState } from react for this file's UI or logic.
import { useMemo, useState } from "react";
// Import { useSearchParams, Link } from react-router-dom for this file's UI or logic.
import { useSearchParams, Link } from "react-router-dom";
// Import ProductCard from ../components/ProductCard.jsx for this file's UI or logic.
import ProductCard from "../components/ProductCard.jsx";
// Import products from ../data/products.js for this file's UI or logic.
import { useStore } from "../context/StoreContext.jsx";
// Component or function Products: the implementation below handles this part of the app.
export default function Products() {
  const { products } = useStore();
  // Create React state for the value and its setter used below.
  const [params] = useSearchParams();
  // Create React state for the value and its setter used below.
  const [category, setCategory] = useState(params.get("category") || "All");
  // Create React state for the value and its setter used below.
  const [max, setMax] = useState(10000);
  // Create React state for the value and its setter used below.
  const [sort, setSort] = useState("popular");
  // Store this value or callback for the logic that follows.
  const q = (params.get("search") || params.get("q") || "").toLowerCase();
  // Define shared data or a lookup used by this module.
  const categories = ["All", ...new Set(products.map((p) => p.category))];
  // Store this value or callback for the logic that follows.
  const shown = useMemo(() => {
    // Store this value or callback for the logic that follows.
    const list = products.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        p.price <= max &&
        (!q ||
          `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(q)),
    );
    if (sort === "popular") list.sort((a, b) => b.reviews - a.reviews);
    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);
    if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [category, max, q, sort]);
  return (
    <main className="page-shell">
      <div className="breadcrumb">
        <Link to="/">Home</Link> / Products
      </div>
      <div className="listing-heading">
        <div>
          <span className="eyebrow">THE SHOPSPHERE EDIT</span>
          <h1>All Products</h1>
          <p>{shown.length} products to explore</p>
        </div>
        <Link className="button-primary" to="/add-product">Add Product</Link>
        <label className="sort-control">
          Sort by{" "}
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="popular">Popularity</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
            <option value="rating">Top rated</option>
          </select>
        </label>
      </div>
      <div className="listing-layout">
        <aside className="filter-panel">
          <h2>Filters</h2>
          <h3>Category</h3>
          {categories.map((c) => (
            <button
              className={`category-filter ${category === c ? "active" : ""}`}
              key={c}
              onClick={() => setCategory(c)}
            >
              {c}
              <span>
                {c === "All"
                  ? products.length
                  : products.filter((p) => p.category === c).length}
              </span>
            </button>
          ))}
          <h3 className="price-filter-title">Price range</h3>
          <label className="range-label">
            Up to ₹{Number(max).toLocaleString("en-IN")}
            <input
              type="range"
              min="500"
              max="10000"
              step="500"
              value={max}
              onChange={(e) => setMax(Number(e.target.value))}
            />
          </label>
          <button
            className="clear-filter"
            onClick={() => {
              setCategory("All");
              setMax(10000);
            }}
          >
            Clear filters
          </button>
        </aside>
        <section>
          <div className="product-grid listing-grid">
            {shown.length ? (
              shown.map((p) => <ProductCard key={p.id} product={p} />)
            ) : (
              <div className="no-results">
                <h2>No products found</h2>
                <p>Try changing your search or filters.</p>
                <button
                  className="button-outline"
                  onClick={() => {
                    setCategory("All");
                    setMax(10000);
                  }}
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
