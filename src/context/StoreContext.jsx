// File: src/context/StoreContext.jsx
// Purpose: Implements the StoreContext part of the ShopSphere storefront.

// Import { createContext, useContext, useEffect, useMemo, useState } from react for this file's UI or logic.
import { createContext, useContext, useEffect, useMemo, useState } from "react";
// Import products from ../data/products.js for this file's UI or logic.
import products from "../data/products.js";

// Define shared data or a lookup used by this module.

const StoreContext = createContext(null);
// Define shared data or a lookup used by this module.
const productStorageKey = "shopsphere-products";

// Helper readStorage: the implementation below handles this part of the app.
// Helper function: the code below performs this named task.
function readStorage(key, fallback) {
  try {
    // Store this value or callback for the logic that follows.
    const value = window.localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch {
    return fallback;
  }
}

// Helper writeStorage: the implementation below handles this part of the app.
// Helper function: the code below performs this named task.
function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // The store remains usable for this session if browser storage is unavailable.
  }
}

// Helper loadCart: the implementation below handles this part of the app.
// Helper function: the code below performs this named task.
function loadCart(catalog) {
  // Store this value or callback for the logic that follows.
  const saved = readStorage("shopsphere-cart", []);
  if (!Array.isArray(saved)) return [];
  // Store this value or callback for the logic that follows.
  const quantities = new Map();
  saved.forEach((item) => {
    // Store this value or callback for the logic that follows.
    const product = catalog.find((entry) => entry.id === Number(item?.id));
    // Store this value or callback for the logic that follows.
    const quantity = Math.floor(Number(item?.quantity));
    if (!product || !Number.isFinite(quantity) || quantity < 1) return;
    quantities.set(
      product.id,
      Math.min((quantities.get(product.id) ?? 0) + quantity, 99),
    );
  });
  return [...quantities].map(([id, quantity]) => ({
    ...catalog.find((entry) => entry.id === id),
    quantity,
  }));
}

// Helper loadWishlist: the implementation below handles this part of the app.
// Helper function: the code below performs this named task.
function loadWishlist(catalog) {
  // Store this value or callback for the logic that follows.
  const saved = readStorage("shopsphere-wishlist", []);
  if (!Array.isArray(saved)) return [];
  // Store this value or callback for the logic that follows.
  const seen = new Set();
  return saved.flatMap((item) => {
    // Store this value or callback for the logic that follows.
    const product = catalog.find((entry) => entry.id === Number(item?.id));
    if (!product || seen.has(product.id)) return [];
    seen.add(product.id);
    return [product];
  });
}

// Helper loadLatestOrder: the implementation below handles this part of the app.
// Helper function: the code below performs this named task.
function loadLatestOrder(catalog) {
  // Store this value or callback for the logic that follows.
  const order = readStorage("shopsphere-latest-order", null);
  if (
    !order ||
    typeof order.id !== "string" ||
    typeof order.customer !== "string" ||
    typeof order.payment !== "string" ||
    !Number.isFinite(Number(order.total)) ||
    !Array.isArray(order.items)
  )
    return null;
  // Store this value or callback for the logic that follows.
  const items = order.items.flatMap((item) => {
    // Store this value or callback for the logic that follows.
    const product = catalog.find((entry) => entry.id === Number(item?.id));
    // Store this value or callback for the logic that follows.
    const quantity = Math.floor(Number(item?.quantity));
    return product && Number.isFinite(quantity) && quantity > 0
      ? [{ ...product, quantity: Math.min(quantity, 99) }]
      : [];
  });
  return { ...order, total: Number(order.total), items };
}

// Component or function StoreProvider: the implementation below handles this part of the app.
export function StoreProvider({ children }) {
  const [catalog, setCatalog] = useState(() => {
    const saved = readStorage(productStorageKey, []);
    const custom = Array.isArray(saved) ? saved.filter((p) => p && Number.isInteger(p.id) && !products.some((base) => base.id === p.id)) : [];
    return [...products, ...custom];
  });
  // Create React state for the value and its setter used below.
  const [cart, setCart] = useState(() => loadCart(catalog));
  // Create React state for the value and its setter used below.
  const [wishlist, setWishlist] = useState(() => loadWishlist(catalog));
  // Create React state for the value and its setter used below.
  const [latestOrder, setLatestOrder] = useState(() => loadLatestOrder(catalog));

  useEffect(() => writeStorage(productStorageKey, catalog.filter((p) => !products.some((base) => base.id === p.id))), [catalog]);
  useEffect(() => writeStorage("shopsphere-cart", cart), [cart]);
  useEffect(() => writeStorage("shopsphere-wishlist", wishlist), [wishlist]);

  // Store this value or callback for the logic that follows.

  const value = useMemo(
    () => ({
      cart,
      wishlist,
      latestOrder,
      products: catalog,
      addProduct(product) {
        const next = { ...product, id: Math.max(0, ...catalog.map((p) => p.id)) + 1, rating: 0, reviews: 0 };
        setCatalog((items) => [...items, next]);
        return next;
      },
      addToCart(product, requestedQuantity = 1) {
        // Store this value or callback for the logic that follows.
        const catalogProduct = catalog.find((entry) => entry.id === Number(product?.id));
        // Store this value or callback for the logic that follows.
        const quantity = Math.floor(Number(requestedQuantity));
        if (!catalogProduct || !Number.isFinite(quantity) || quantity < 1)
          return;
        setCart((items) => {
          // Store this value or callback for the logic that follows.
          const existing = items.find((item) => item.id === catalogProduct.id);
          if (existing) {
            return items.map((item) =>
              item.id === catalogProduct.id
                ? { ...item, quantity: Math.min(item.quantity + quantity, 99) }
                : item,
            );
          }
          return [
            ...items,
            { ...catalogProduct, quantity: Math.min(quantity, 99) },
          ];
        });
      },
      updateQuantity(id, requestedQuantity) {
        // Store this value or callback for the logic that follows.
        const quantity = Math.floor(Number(requestedQuantity));
        if (!Number.isFinite(quantity)) return;
        setCart((items) =>
          quantity <= 0
            ? items.filter((item) => item.id !== Number(id))
            : items.map((item) =>
                item.id === Number(id)
                  ? { ...item, quantity: Math.min(quantity, 99) }
                  : item,
              ),
        );
      },
      removeFromCart(id) {
        setCart((items) => items.filter((item) => item.id !== Number(id)));
      },
      toggleWishlist(product) {
        // Store this value or callback for the logic that follows.
        const catalogProduct = catalog.find((entry) => entry.id === Number(product?.id));
        if (!catalogProduct) return;
        setWishlist((items) =>
          items.some((item) => item.id === catalogProduct.id)
            ? items.filter((item) => item.id !== catalogProduct.id)
            : [...items, catalogProduct],
        );
      },
      placeOrder(order) {
        setLatestOrder(order);
        writeStorage("shopsphere-latest-order", order);
        setCart([]);
      },
    }),
    [cart, wishlist, latestOrder, catalog],
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
// Helper useStore: the implementation below handles this part of the app.
export function useStore() {
  // Store this value or callback for the logic that follows.
  const value = useContext(StoreContext);
  if (!value) throw new Error("useStore must be used inside StoreProvider");
  return value;
}
