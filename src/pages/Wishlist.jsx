// File: src/pages/Wishlist.jsx
// Purpose: Renders saved products and lets shoppers move them to the cart.

// Import { Link } from react-router-dom for this file's UI or logic.
import { Link } from "react-router-dom";
// Import ProductCard from ../components/ProductCard.jsx for this file's UI or logic.
import ProductCard from "../components/ProductCard.jsx";
// Import { useStore } from ../context/StoreContext.jsx for this file's UI or logic.
import { useStore } from "../context/StoreContext.jsx";
// Component or function Wishlist: the implementation below handles this part of the app.
export default function Wishlist() {
  // Store this value or callback for the logic that follows.
  const { wishlist } = useStore();
  return (
    <main className="page-shell">
      <div className="breadcrumb">
        <Link to="/">Home</Link> / Wishlist
      </div>
      <span className="eyebrow">SAVED FOR LATER</span>
      <h1>Your Wishlist</h1>
      {wishlist.length ? (
        <div className="product-grid">
          {wishlist.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="empty-panel">
          <h2>Your wishlist is waiting</h2>
          <p>Save the things you love and find them here later.</p>
          <Link className="button-primary" to="/products">
            Discover products
          </Link>
        </div>
      )}
    </main>
  );
}
