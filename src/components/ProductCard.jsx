// File: src/components/ProductCard.jsx
// Purpose: Implements the ProductCard part of the ShopSphere storefront.

// Import { Link } from react-router-dom for this file's UI or logic.
import { Link } from "react-router-dom";
// Import FavoriteBorderIcon from @mui/icons-material/FavoriteBorder for this file's UI or logic.
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
// Import FavoriteIcon from @mui/icons-material/Favorite for this file's UI or logic.
import FavoriteIcon from "@mui/icons-material/Favorite";
// Import StarIcon from @mui/icons-material/Star for this file's UI or logic.
import StarIcon from "@mui/icons-material/Star";
// Import AddShoppingCartIcon from @mui/icons-material/AddShoppingCart for this file's UI or logic.
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
// Import { useStore } from ../context/StoreContext.jsx for this file's UI or logic.
import { useStore } from "../context/StoreContext.jsx";
// Import StoreImage from ./StoreImage.jsx for this file's UI or logic.
import StoreImage from "./StoreImage.jsx";

// Store this value or callback for the logic that follows.

const price = (n) => `₹${n.toLocaleString("en-IN")}`;
// Component or function ProductCard: the implementation below handles this part of the app.
export default function ProductCard({ product }) {
  // Store this value or callback for the logic that follows.
  const { addToCart, wishlist, toggleWishlist } = useStore();
  // Store this value or callback for the logic that follows.
  const wished = wishlist.some((p) => p.id === product.id);
  // Store this value or callback for the logic that follows.
  const discount = Math.round((1 - product.price / product.oldPrice) * 100);
  return (
    <article className="product-card">
      <div className="product-photo">
        <Link to={`/products/${product.id}`}>
          <StoreImage src={product.image} alt={product.name} loading="lazy" />
        </Link>
        <span className="discount-tag">-{discount}%</span>
        <button
          className={`wish-btn ${wished ? "selected" : ""}`}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          onClick={() => toggleWishlist(product)}
        >
          {wished ? <FavoriteIcon /> : <FavoriteBorderIcon />}
        </button>
      </div>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <Link className="product-title" to={`/products/${product.id}`}>
          {product.name}
        </Link>
        <span className="rating">
          <StarIcon />
          {product.rating}
          <small>({product.reviews})</small>
        </span>
        <div className="product-price">
          <strong>{price(product.price)}</strong>
          <del>{price(product.oldPrice)}</del>
          <button
            className="add-cart-btn"
            aria-label={`Add ${product.name} to cart`}
            onClick={() => addToCart(product)}
          >
            <AddShoppingCartIcon />
          </button>
        </div>
      </div>
    </article>
  );
}
