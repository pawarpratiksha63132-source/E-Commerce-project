// File: src/App.jsx
// Purpose: Implements the App part of the ShopSphere storefront.

// Import { Link, Route, Routes, useParams } from react-router-dom for this file's UI or logic.
import { Link, Route, Routes, useParams } from "react-router-dom";
// Import Navbar from ./components/Navbar.jsx for this file's UI or logic.
import Navbar from "./components/Navbar.jsx";
// Import Footer from ./components/Footer.jsx for this file's UI or logic.
import Footer from "./components/Footer.jsx";
// Import Home from ./pages/Home.jsx for this file's UI or logic.
import Home from "./pages/Home.jsx";
// Import Products from ./pages/Products.jsx for this file's UI or logic.
import Products from "./pages/Products.jsx";
// Import ProductDetails from ./pages/ProductDetails.jsx for this file's UI or logic.
import ProductDetails from "./pages/ProductDetails.jsx";
// Import Cart from ./pages/Cart.jsx for this file's UI or logic.
import Cart from "./pages/Cart.jsx";
// Import Wishlist from ./pages/Wishlist.jsx for this file's UI or logic.
import Wishlist from "./pages/Wishlist.jsx";
// Import Login from ./pages/Login.jsx for this file's UI or logic.
import Login from "./pages/Login.jsx";
// Import Register from ./pages/Register.jsx for this file's UI or logic.
import Register from "./pages/Register.jsx";
// Import Checkout from ./pages/Checkout.jsx for this file's UI or logic.
import Checkout from "./pages/Checkout.jsx";
// Import OrderConfirmation from ./pages/OrderConfirmation.jsx for this file's UI or logic.
import OrderConfirmation from "./pages/OrderConfirmation.jsx";
// Import Categories from ./pages/Categories.jsx for this file's UI or logic.
import Categories from "./pages/Categories.jsx";
// Import Deals from ./pages/Deals.jsx for this file's UI or logic.
import Deals from "./pages/Deals.jsx";
// Import About from ./pages/About.jsx for this file's UI or logic.
import About from "./pages/About.jsx";
import AddProduct from "./pages/AddProduct.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";

// Component or function ProductDetailsRoute: the implementation below handles this part of the app.
// Helper function: the code below performs this named task.
function ProductDetailsRoute() {
  // Store this value or callback for the logic that follows.
  const { id } = useParams();
  return <ProductDetails key={id} />;
}

// Component or function App: the implementation below handles this part of the app.
export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/add-product" element={<AddProduct />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/products/:id" element={<ProductDetailsRoute />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-confirmation" element={<OrderConfirmation />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/deals" element={<Deals />} />
        <Route path="/about" element={<About />} />
        <Route
          path="*"
          element={
            <main className="not-found">
              <span className="eyebrow">404</span>
              <h1>We cannot find that page.</h1>
              <p>The page may have moved, or the link may be incorrect.</p>
              <Link className="button-primary" to="/">
                Back to Home
              </Link>
            </main>
          }
        />
      </Routes>
      <Footer />
    </>
  );
}
