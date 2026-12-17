// File: src/pages/Categories.jsx
// Purpose: Renders category links and category-filtered product browsing.

// Import { Link, useSearchParams } from react-router-dom for this file's UI or logic.
import { Link, useSearchParams } from "react-router-dom";
// Import ProductCard from ../components/ProductCard.jsx for this file's UI or logic.
import ProductCard from "../components/ProductCard.jsx";
// Import products from ../data/products.js for this file's UI or logic.
import { useStore } from "../context/StoreContext.jsx";
// Reuse the image fallback behavior for category background photos.
import StoreImage from "../components/StoreImage.jsx";
// Component or function Categories: the implementation below handles this part of the app.
export default function Categories() {
  const { products } = useStore();
  // Create React state for the value and its setter used below.
  const [params] = useSearchParams();
  // Store this value or callback for the logic that follows.
  const category = params.get("category");
  // Store this value or callback for the logic that follows.
  const cats = [...new Set(products.map((p) => p.category))];
  // Store this value or callback for the logic that follows.
  const shown = category ? products.filter((p) => p.category === category) : [];
  return (
    <main className="page-shell">
      <div className="breadcrumb">
        <Link to="/">Home</Link> / Categories
      </div>
      <span className="eyebrow">EXPLORE SHOPSPHERE</span>
      <h1>{category || "Shop by Category"}</h1>
      {category ? (
        <>
          <p className="section-subtitle">
            Browse our {category.toLowerCase()} collection.
          </p>
          <div className="product-grid">
            {shown.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </>
      ) : (
        <div className="category-page-grid">
          {cats.map((c) => (
            <Link
              key={c}
              className="category-tile"
              to={`/categories?category=${encodeURIComponent(c)}`}
            >
              {/* Use a product image from the same category as the card background. */}
              <StoreImage
                className="category-tile-image"
                src={products.find((product) => product.category === c)?.image}
                alt={`${c} collection`}
                loading="lazy"
                decoding="async"
              />
              <span className="category-tile-copy">{c}</span>
              <strong className="category-tile-link">
                Explore collection →
              </strong>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
