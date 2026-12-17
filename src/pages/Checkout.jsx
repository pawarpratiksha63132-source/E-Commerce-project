// File: src/pages/Checkout.jsx
// Purpose: Collects shipping and payment details, then places an order.

// Import { useState } from react for this file's UI or logic.
import { useState } from "react";
// Import { Link, useNavigate } from react-router-dom for this file's UI or logic.
import { Link, useNavigate } from "react-router-dom";
// Import { useStore } from ../context/StoreContext.jsx for this file's UI or logic.
import { useStore } from "../context/StoreContext.jsx";
// Store this value or callback for the logic that follows.
const money = (n) => `₹${n.toLocaleString("en-IN")}`;
// Store this value or callback for the logic that follows.
const states = [
  "Andhra Pradesh",
  "Delhi",
  "Goa",
  "Gujarat",
  "Karnataka",
  "Kerala",
  "Maharashtra",
  "Punjab",
  "Rajasthan",
  "Tamil Nadu",
  "Telangana",
  "Uttar Pradesh",
  "West Bengal",
];
// Import StoreImage from ../components/StoreImage.jsx for this file's UI or logic.
import StoreImage from "../components/StoreImage.jsx";
// Component or function Checkout: the implementation below handles this part of the app.
export default function Checkout() {
  // Store this value or callback for the logic that follows.
  const { cart, placeOrder } = useStore();
  // Store this value or callback for the logic that follows.
  const navigate = useNavigate();
  // Create React state for the value and its setter used below.
  const [payment, setPayment] = useState("Cash on Delivery");
  // Store this value or callback for the logic that follows.
  const subtotal = cart.reduce((s, p) => s + p.price * p.quantity, 0);
  // Store this value or callback for the logic that follows.
  const delivery = subtotal >= 999 ? 0 : 79;
  // Helper function: the code below performs this named task.
  function submit(e) {
    e.preventDefault();
    // Store this value or callback for the logic that follows.
    const data = Object.fromEntries(new FormData(e.currentTarget));
    // Store this value or callback for the logic that follows.
    const order = {
      id: `SS${Date.now().toString().slice(-8)}`,
      items: cart,
      total: subtotal + delivery,
      payment,
      customer: data.fullName,
      createdAt: new Date().toISOString(),
    };
    placeOrder(order);
    navigate("/order-confirmation");
  }
  if (!cart.length)
    return (
      <main className="page-shell empty-panel">
        <h1>Your cart is empty</h1>
        <p>Add items before starting checkout.</p>
        <Link className="button-primary" to="/products">
          Browse Products
        </Link>
      </main>
    );
  return (
    <main className="page-shell">
      <div className="breadcrumb">
        <Link to="/">Home</Link> / <Link to="/cart">Cart</Link> / Checkout
      </div>
      <span className="eyebrow">ALMOST YOURS</span>
      <h1>Checkout</h1>
      <div className="checkout-progress">
        <span className="done">1. Cart</span>
        <i />
        <span className="current">2. Delivery</span>
        <i />
        <span>3. Confirmation</span>
      </div>
      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={submit}>
          <section>
            <h2>Shipping Address</h2>
            <div className="form-grid">
              <label>
                Full Name
                <input name="fullName" autoComplete="name" required />
              </label>
              <label>
                Mobile Number
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  pattern="[0-9+() -]{8,16}"
                  required
                />
              </label>
              <label className="span-2">
                Address
                <input name="address" autoComplete="street-address" required />
              </label>
              <label>
                City
                <input name="city" autoComplete="address-level2" required />
              </label>
              <label>
                State
                <select name="state" defaultValue="" required>
                  <option value="" disabled>
                    Select state
                  </option>
                  {states.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
              <label>
                PIN Code
                <input
                  name="pin"
                  inputMode="numeric"
                  pattern="[0-9]{6}"
                  autoComplete="postal-code"
                  required
                />
              </label>
            </div>
          </section>
          <section>
            <h2>Payment Method</h2>
            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                checked={payment === "Cash on Delivery"}
                onChange={() => setPayment("Cash on Delivery")}
              />{" "}
              <span>
                <strong>Cash on Delivery</strong>
                <small>Pay when your order arrives</small>
              </span>
            </label>
            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                checked={payment === "Demo Online Payment"}
                onChange={() => setPayment("Demo Online Payment")}
              />{" "}
              <span>
                <strong>Online Payment</strong>
                <small>Demo only — no payment will be processed</small>
              </span>
            </label>
            <p className="demo-note">
              This storefront does not collect or process real payments.
            </p>
          </section>
          <button className="button-primary full-width">
            Place Order · {money(subtotal + delivery)}
          </button>
        </form>
        <aside className="order-summary checkout-summary">
          <h2>Order Summary</h2>
          {cart.map((p) => (
            <div className="checkout-item" key={p.id}>
              <StoreImage src={p.image} alt={p.name} />
              <span>
                {p.name} —— {p.quantity}
              </span>
              <strong>{money(p.price * p.quantity)}</strong>
            </div>
          ))}
          <div>
            <span>Subtotal</span>
            <strong>{money(subtotal)}</strong>
          </div>
          <div>
            <span>Delivery</span>
            <strong>{delivery ? money(delivery) : "FREE"}</strong>
          </div>
          <hr />
          <div className="summary-total">
            <strong>Total</strong>
            <strong>{money(subtotal + delivery)}</strong>
          </div>
        </aside>
      </div>
    </main>
  );
}
