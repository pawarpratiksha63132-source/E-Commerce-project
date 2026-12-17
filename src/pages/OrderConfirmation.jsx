// File: src/pages/OrderConfirmation.jsx
// Purpose: Renders the result and summary of the latest placed order.

// Import { Link } from react-router-dom for this file's UI or logic.
import { Link } from "react-router-dom";
// Import CheckCircleOutlineIcon from @mui/icons-material/CheckCircleOutlined for this file's UI or logic.
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlined";
// Import { useStore } from ../context/StoreContext.jsx for this file's UI or logic.
import { useStore } from "../context/StoreContext.jsx";
// Component or function OrderConfirmation: the implementation below handles this part of the app.
export default function OrderConfirmation() {
  // Store this value or callback for the logic that follows.
  const { latestOrder } = useStore();
  if (!latestOrder)
    return (
      <main className="page-shell empty-panel">
        <h1>No recent order found</h1>
        <p>Once you place a demo order, its details will appear here.</p>
        <Link className="button-primary" to="/products">
          Continue Shopping
        </Link>
      </main>
    );
  return (
    <main className="confirmation-page">
      <CheckCircleOutlineIcon className="confirmation-icon" />
      <span className="eyebrow">ORDER CONFIRMED</span>
      <h1>Order Placed Successfully!</h1>
      <p>
        Thank you, {latestOrder.customer}. Your order is in our demo order
        queue.
      </p>
      <div className="confirmation-card">
        <div>
          <span>Demo order ID</span>
          <strong>{latestOrder.id}</strong>
        </div>
        <div>
          <span>Order total</span>
          <strong>₹{latestOrder.total.toLocaleString("en-IN")}</strong>
        </div>
        <div>
          <span>Payment method</span>
          <strong>{latestOrder.payment}</strong>
        </div>
        <div>
          <span>Items</span>
          <strong>
            {latestOrder.items.reduce((n, p) => n + p.quantity, 0)}
          </strong>
        </div>
      </div>
      <p className="demo-note">
        This is a frontend demo. No real order or payment has been submitted.
      </p>
      <Link className="button-primary" to="/products">
        Continue Shopping
      </Link>
    </main>
  );
}
