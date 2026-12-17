// File: src/components/StoreImage.jsx
// Purpose: Implements the StoreImage part of the ShopSphere storefront.

// Store this value or callback for the logic that follows.

const FALLBACK_IMAGE = "/images/shop-placeholder.svg";

// Component or function StoreImage: the implementation below handles this part of the app.
export default function StoreImage({
  src,
  alt,
  fallbackSrc = FALLBACK_IMAGE,
  ...props
}) {
  // Helper function: the code below performs this named task.
  function handleError(event) {
    // Store this value or callback for the logic that follows.
    const image = event.currentTarget;
    if (image.dataset.fallbackApplied === "true") return;
    image.dataset.fallbackApplied = "true";
    image.src = fallbackSrc;
  }

  return <img key={src} src={src} alt={alt} onError={handleError} {...props} />;
}
