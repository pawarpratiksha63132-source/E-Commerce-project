// File: src/pages/Cart.jsx
// Purpose: Renders cart items, quantity controls, and the order summary.

// Import { Link, useNavigate } from react-router-dom for this file's UI or logic.
import { Link, useNavigate } from "react-router-dom";
// Import DeleteOutlineIcon from @mui/icons-material/DeleteOutlineOutlined for this file's UI or logic.
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlineOutlined";
// Import AddIcon from @mui/icons-material/Add for this file's UI or logic.
import AddIcon from "@mui/icons-material/Add";
// Import RemoveIcon from @mui/icons-material/Remove for this file's UI or logic.
import RemoveIcon from "@mui/icons-material/Remove";
// Import { useStore } from ../context/StoreContext.jsx for this file's UI or logic.
import { useStore } from "../context/StoreContext.jsx";
// Store this value or callback for the logic that follows.
const money = (n) => `₹${n.toLocaleString("en-IN")}`;
// Import StoreImage from ../components/StoreImage.jsx for this file's UI or logic.
import StoreImage from "../components/StoreImage.jsx";
// Component or function Cart: the implementation below handles this part of the app.
export default function Cart() {
  // Store this value or callback for the logic that follows.
  const { cart, updateQuantity, removeFromCart } = useStore();
  // Store this value or callback for the logic that follows.
  const navigate = useNavigate();
  // Store this value or callback for the logic that follows.
  const subtotal = cart.reduce((s, p) => s + p.price * p.quantity, 0);
  // Store this value or callback for the logic that follows.
  const delivery = subtotal === 0 || subtotal >= 999 ? 0 : 79;
  // Store this value or callback for the logic that follows.
  const discount = cart.reduce(
    (s, p) => s + (p.oldPrice - p.price) * p.quantity,
    0,
  );
  return (
    <main className="page-shell">
      <div className="breadcrumb">
        <Link to="/">Home</Link> / Cart
      </div>
      <span className="eyebrow">YOUR SHOPPING BAG</span>
      <h1>
        Shopping Cart{" "}
        <small className="item-count">
          ({cart.reduce((s, p) => s + p.quantity, 0)} items)
        </small>
      </h1>
      {cart.length === 0 ? (
        <div className="empty-panel">
          <h2>Your cart is empty</h2>
          <p>Let’s find something you’ll love.</p>
          <Link className="button-primary" to="/products">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <section className="cart-list">
            {cart.map((p) => (
              <article className="cart-line" key={p.id}>
                <Link to={`/products/${p.id}`} className="cart-product-img">
                  <StoreImage src={p.image} alt={p.name} />
                </Link>
                <div className="cart-product-info">
                  <Link className="cart-product-name" to={`/products/${p.id}`}>
                    {p.name}
                  </Link>
                  <span>{p.category}</span>
                  <strong>{money(p.price)}</strong>
                  <div className="quantity-control">
                    <button
                      aria-label="Decrease quantity"
                      onClick={() => updateQuantity(p.id, p.quantity - 1)}
                    >
                      <RemoveIcon />
                    </button>
                    <span>{p.quantity}</span>
                    <button
                      aria-label="Increase quantity"
                      onClick={() => updateQuantity(p.id, p.quantity + 1)}
                    >
                      <AddIcon />
                    </button>
                  </div>
                </div>
                <div className="cart-line-end">
                  <strong>{money(p.price * p.quantity)}</strong>
                  <button
                    className="delete-button"
                    aria-label={`Remove ${p.name}`}
                    onClick={() => removeFromCart(p.id)}
                  >
                    <DeleteOutlineIcon /> Remove
                  </button>
                </div>
              </article>
            ))}
            <Link className="inline-link" to="/products">
              ← Continue Shopping
            </Link>
          </section>
          <aside className="order-summary">
            <h2>Order Summary</h2>
            <div>
              <span>Subtotal</span>
              <strong>{money(subtotal)}</strong>
            </div>
            <div>
              <span>Delivery</span>
              <strong>{delivery ? money(delivery) : "FREE"}</strong>
            </div>
            <div>
              <span>Product savings</span>
              <strong className="success-text">−{money(discount)}</strong>
            </div>
            <hr />
            <div className="summary-total">
              <strong>Total</strong>
              <strong>{money(subtotal + delivery)}</strong>
            </div>
            <button
              className="button-primary full-width"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout
            </button>
            <p className="secure-note">Secure checkout · Demo storefront</p>
          </aside>
        </div>
      )}
    </main>
  );
}
