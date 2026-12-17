// File: src/pages/Deals.jsx
// Purpose: Renders discounted products and deal information.

// Import { Link } from react-router-dom for this file's UI or logic.
import { Link } from "react-router-dom";
// Import LocalOfferIcon from @mui/icons-material/LocalOffer for this file's UI or logic.
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
// Import ProductCard from ../components/ProductCard.jsx for this file's UI or logic.
import ProductCard from "../components/ProductCard.jsx";
// Import products from ../data/products.js for this file's UI or logic.
import { useStore } from "../context/StoreContext.jsx";
// Component or function Deals: the implementation below handles this part of the app.
export default function Deals() {
  const { products } = useStore();
  return (
    <main className="page-shell">
      <div className="deal-banner">
        <LocalOfferIcon />
        <span className="eyebrow">A LITTLE SOMETHING EXTRA</span>
        <h1>Great finds. Better prices.</h1>
        <p>Enjoy up to 65% off selected favourites for a limited time.</p>
        <Link className="button-primary" to="/products">
          Shop all deals
        </Link>
      </div>
      <div className="section-title-row deals-heading">
        <div>
          <span className="eyebrow">SELECTED FOR YOU</span>
          <h2>Deals worth discovering</h2>
        </div>
      </div>
      <div className="product-grid">
        {products
          .filter(
            (p) => p.oldPrice && (p.oldPrice - p.price) / p.oldPrice > 0.3,
          )
          .map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
      </div>
    </main>
  );
}
