// File: src/main.jsx
// Purpose: Implements the main part of the ShopSphere storefront.

// Import React from react for this file's UI or logic.
import React from "react";
// Import ReactDOM from react-dom/client for this file's UI or logic.
import ReactDOM from "react-dom/client";
// Import { BrowserRouter } from react-router-dom for this file's UI or logic.
import { BrowserRouter } from "react-router-dom";
// Import App from ./App.jsx for this file's UI or logic.
import App from "./App.jsx";
// Import { StoreProvider } from ./context/StoreContext.jsx for this file's UI or logic.
import { StoreProvider } from "./context/StoreContext.jsx";
// Import ErrorBoundary from ./components/ErrorBoundary.jsx for this file's UI or logic.
import ErrorBoundary from "./components/ErrorBoundary.jsx";
// Load this module so the file can use the dependency below.
import "./styles/global.css";
// Load this module so the file can use the dependency below.
import "./styles/navbar.css";
// Load this module so the file can use the dependency below.
import "./styles/home.css";
// Load this module so the file can use the dependency below.
import "./styles/categories.css";
// Load this module so the file can use the dependency below.
import "./styles/products.css";
// Load this module so the file can use the dependency below.
import "./styles/pages.css";
// Load this module so the file can use the dependency below.
import "./styles/error.css";
import "./styles/admin.css";
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <StoreProvider>
          <App />
        </StoreProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </React.StrictMode>,
);
