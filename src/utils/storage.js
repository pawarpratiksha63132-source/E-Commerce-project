// File: src/utils/storage.js
// Purpose: Implements the storage part of the ShopSphere storefront.

// Helper readJson: the implementation below handles this part of the app.
export function readJson(key, fallback = null) {
  try {
    // Store this value or callback for the logic that follows.
    const value = window.localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch {
    return fallback;
  }
}

// Helper writeJson: the implementation below handles this part of the app.
export function writeJson(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
