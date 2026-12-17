 // File: src/pages/ProductDetails.jsx
// Purpose: Renders one product detail page with gallery, quantity, and purchase actions.

// Import { useState } from react for this file's UI or logic.
import { useState } from "react";
// Import { Link, useNavigate, useParams } from react-router-dom for this file's UI or logic.
import { Link, useNavigate, useParams } from "react-router-dom";
// Import StarIcon from @mui/icons-material/Star for this file's UI or logic.
import StarIcon from "@mui/icons-material/Star";
// Import FavoriteBorderIcon from @mui/icons-material/FavoriteBorder for this file's UI or logic.
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
// Import FavoriteIcon from @mui/icons-material/Favorite for this file's UI or logic.
import FavoriteIcon from "@mui/icons-material/Favorite";
// Import LocalShippingOutlinedIcon from @mui/icons-material/LocalShippingOutlined for this file's UI or logic.
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
// Import ReplayOutlinedIcon from @mui/icons-material/ReplayOutlined for this file's UI or logic.
import ReplayOutlinedIcon from "@mui/icons-material/ReplayOutlined";
// Import SecurityOutlinedIcon from @mui/icons-material/SecurityOutlined for this file's UI or logic.
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
// Import { useStore } from ../context/StoreContext.jsx for this file's UI or logic.
import { useStore } from "../context/StoreContext.jsx";
// Import StoreImage from ../components/StoreImage.jsx for this file's UI or logic.
import StoreImage from "../components/StoreImage.jsx";
// Import products from ../data/products.js for this file's UI or logic.

// Format a number as Indian rupees with digit grouping for prices.
const money = (value) => `₹${value.toLocaleString("en-IN")}`;

// Component or function ProductDetails: the implementation below handles this part of the app.
export default function ProductDetails() {
  // Read the product ID from the current URL, such as /products/3.
  const { id } = useParams();
  // Find the matching catalog item so the page can display its details.
  const product = products.find((item) => item.id === Number(id));
  // Track how many units the shopper wants to buy; start with one.
  const [quantity, setQuantity] = useState(1);
  // Track which product color is selected.
  const [colorIndex, setColorIndex] = useState(0);
  // Track which product image is selected in the gallery.
  const [imageIndex, setImageIndex] = useState(0);
  // Get shared store actions and wishlist data from the app context.
  const { addToCart, toggleWishlist, wishlist, products } = useStore();
  // Get navigation so Buy Now can continue to checkout.
  const navigate = useNavigate();
  // Build the image gallery from the product image when a product exists.
  const gallery = product
    ? [
        product.image,
        `${product.image}&crop=entropy`,
        `${product.image}&crop=faces`,
      ]
    : [];
  // Show a helpful fallback if the URL contains an unknown product ID.
  if (!product)
    return (
      <main className="page-shell">
        <h1>Product not found</h1>
        <Link to="/products">Back to Products</Link>
      </main>
    );
  // Add the selected quantity to the cart, then open the checkout page.
  const buyNow = () => {
    addToCart(product, quantity);
    navigate("/checkout");
  };
  // Check whether this product is already saved in the wishlist.
  const isWished = wishlist.some((item) => item.id === product.id);

  // Return the product detail page and its interactive controls.
  return (
    <main className="page-shell">
      {/* Breadcrumb links let shoppers return to Home or the product listing. */}
      <div className="breadcrumb">
        <Link to="/">Home</Link> / <Link to="/products">Products</Link> /{" "}
        {product.name}
      </div>
      {/* Two-column wrapper holds the image gallery and product information. */}
      <div className="detail-layout">
        {/* Gallery column contains selectable thumbnails and the large image. */}
        <div className="detail-gallery">
          {/* Thumbnail list changes the large image when a button is selected. */}
          <div className="thumbnail-list">
            {/* Render one selectable thumbnail button for each gallery image. */}
            {gallery.map((image, index) => (
              <button
                key={`${product.id}-${index}`}
                className={
                  imageIndex === index ? "thumbnail active" : "thumbnail"
                }
                aria-label={`Show product image ${index + 1}`}
                onClick={() => setImageIndex(index)}
              >
                <StoreImage
                  src={image}
                  alt={`${product.name}, view ${index + 1}`}
                />
              </button>
            ))}
          </div>
          {/* Show the currently selected product image at full size. */}
          <div className="detail-image">
            <StoreImage src={gallery[imageIndex]} alt={product.name} />
          </div>
        </div>
        {/* Product information column contains price, options, and actions. */}
        <div className="detail-copy">
          <span className="eyebrow">{product.category}</span>
          <h1>{product.name}</h1>
          {/* Show rating and review count from the product catalog. */}
          <div className="rating detail-rating">
            <StarIcon />
            {product.rating}
            <span>({product.reviews} customer reviews)</span>
          </div>
          {/* Show current price, original price, and calculated discount. */}
          <div className="detail-price">
            <strong>{money(product.price)}</strong>
            <del>{money(product.oldPrice)}</del>
            <span>
              {Math.round((1 - product.price / product.oldPrice) * 100)}% OFF
            </span>
          </div>
          <p>{product.description}</p>
          {/* Show color choices only when the product has colors configured. */}
          {product.colors && (
            <div className="color-select">
              <strong>Colour</strong>
              <div>
                {product.colors.map((color, index) => (
                  <button
                    key={color}
                    aria-label={`Select colour ${index + 1}`}
                    className={
                      colorIndex === index
                        ? "color-swatch active"
                        : "color-swatch"
                    }
                    style={{ backgroundColor: color }}
                    onClick={() => setColorIndex(index)}
                  />
                ))}
              </div>
            </div>
          )}
          {/* Map available colors into buttons that update the selected color. */}
          <div className="detail-actions">
            {/* Quantity controls prevent the shopper from selecting below one. */}
            <div className="quantity-control">
              <button
                aria-label="Decrease quantity"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                −
              </button>
              <span>{quantity}</span>
              <button
                aria-label="Increase quantity"
                onClick={() => setQuantity(quantity + 1)}
              >
                +
              </button>
            </div>
            {/* Add the selected product and quantity to the shared cart. */}
            <button
              className="button-primary"
              onClick={() => addToCart(product, quantity)}
            >
              Add to Cart
            </button>
            {/* Add the item and go directly to checkout. */}
            <button className="button-outline" onClick={buyNow}>
              Buy Now
            </button>
            {/* Toggle this product in or out of the shopper's wishlist. */}
            <button
              className="detail-wishlist"
              aria-label={isWished ? "Remove from wishlist" : "Add to wishlist"}
              onClick={() => toggleWishlist(product)}
            >
              {isWished ? <FavoriteIcon /> : <FavoriteBorderIcon />}
            </button>
          </div>
          {/* List delivery, returns, and payment assurances for this product. */}
          <div className="detail-promises">
            <span>
              <LocalShippingOutlinedIcon /> Free Delivery over ₹999
            </span>
            <span>
              <ReplayOutlinedIcon /> Easy 7-day Returns
            </span>
            <span>
              <SecurityOutlinedIcon /> Secure checkout
            </span>
          </div>
          {/* Display the description and key specifications in a grouped panel. */}
          <div className="product-tabs">
            <h2>Product Description</h2>
            <p>
              {product.description} Designed with everyday use in mind, this is
              a dependable addition to your collection.
            </p>
            <h2>Specifications</h2>
            <dl>
              <div>
                <dt>Category</dt>
                <dd>{product.category}</dd>
              </div>
              <div>
                <dt>Availability</dt>
                <dd>In stock</dd>
              </div>
              <div>
                <dt>Customer rating</dt>
                <dd>{product.rating} / 5</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </main>
  );
}
