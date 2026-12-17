// File: src/components/ErrorBoundary.jsx
// Purpose: Implements the ErrorBoundary part of the ShopSphere storefront.

// Import { Component } from react for this file's UI or logic.
import { Component } from "react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="app-error" role="alert">
          <h1>ShopSphere ran into a problem.</h1>
          <p>
            Your saved cart and wishlist are stored in this browser. Reload the
            page to try again.
          </p>
          <button
            className="button-primary"
            onClick={() => window.location.reload()}
          >
            Reload ShopSphere
          </button>
        </main>
      );
    }
    return this.props.children;
  }
}
