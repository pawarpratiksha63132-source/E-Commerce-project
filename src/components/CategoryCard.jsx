// File: src/components/CategoryCard.jsx
// Purpose: Implements the CategoryCard part of the ShopSphere storefront.

// Import { Link } from react-router-dom for this file's UI or logic.
import { Link } from "react-router-dom";
// Import ArrowForwardIcon from @mui/icons-material/ArrowForward for this file's UI or logic.
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
// Import StoreImage from ./StoreImage.jsx for this file's UI or logic.
import StoreImage from "./StoreImage.jsx";

// Component or function CategoryCard: the implementation below handles this part of the app.
export default function CategoryCard({ name, icon, image }) {
  return (
    <Link
      to={`/categories?category=${encodeURIComponent(name)}`}
      className="category-card"
      aria-label={`Explore ${name} products`}
    >
      <StoreImage
        className="category-image"
        src={image}
        alt={`${name} products collection`}
        loading="lazy"
        decoding="async"
      />
      <span className="category-shade" aria-hidden="true" />
      <span className="category-icon" aria-hidden="true">
        {icon}
      </span>
      <span className="category-copy">
        <strong>{name}</strong>
        <span>Explore collection</span>
      </span>
      <span className="category-arrow" aria-hidden="true">
        <ArrowForwardIcon />
      </span>
    </Link>
  );
}
