// Link navigates between the dashboard, storefront, and product pages.
import { Link } from "react-router-dom";
// Icons visually identify dashboard actions and summary metrics.
import AddBoxOutlinedIcon from "@mui/icons-material/AddBoxOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
// StoreImage renders product pictures and handles broken image URLs.  
import StoreImage from "../components/StoreImage.jsx";  
// useStore reads catalog, cart, wishlist, and order data from shared state. 
import { useStore } from "../context/StoreContext.jsx";

// Format prices with Indian digit grouping and the rupee currency symbol.
const money = (amount) => `₹${Number(amount).toLocaleString("en-IN")}`;

// Admin overview for the demo store. Data is read from the shared browser store.
export default function AdminDashboard() {
  // Get the latest store data from the shared React context.
  const { products, cart, wishlist, latestOrder } = useStore();
  // Count every unit currently present in cart lines.
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);
  // Prepare labels, values, icons, and helper text for the metric cards.
  const metrics = [
    { label: "Catalog products", value: products.length, icon: <Inventory2OutlinedIcon />, note: "Products available in store" },
    { label: "Items in carts", value: cartCount, icon: <ShoppingCartOutlinedIcon />, note: "Current browser cart" },
    { label: "Wishlist saves", value: wishlist.length, icon: <FavoriteBorderIcon />, note: "Saved in this browser" },
    { label: "Latest order", value: latestOrder ? money(latestOrder.total) : "—", icon: <TrendingUpIcon />, note: latestOrder ? `Order ${latestOrder.id}` : "No orders yet" },
  ];

  return (
    // Page-level layout separates the admin sidebar from dashboard content.
    <main className="admin-shell">
      {/* Sidebar provides section links and a visual admin profile. */}
      <aside className="admin-sidebar">
        <Link className="admin-brand" to="/">Shop<span>Sphere</span></Link>
        <span className="admin-sidebar-label">WORKSPACE</span>
        <a className="admin-side-link active" href="#overview">▦ <span>Overview</span></a>
        <a className="admin-side-link" href="#products">□ <span>Products</span></a>
        <Link className="admin-side-link" to="/products">⌕ <span>View storefront</span></Link>
        <div className="admin-sidebar-bottom">
          <span className="admin-avatar">A</span>
          <span><strong>Store Admin</strong><small>Administrator</small></span>
        </div>
      </aside>

      {/* Main dashboard section contains the page heading, overview, and catalog. */}
      <section className="admin-content" id="overview">
        {/* Header names the page and links to the add-product form. */}
        <header className="admin-topbar">
          <div><span className="admin-kicker">SHOPSPHERE / ADMIN</span><h1>Dashboard</h1></div>
          <Link className="button-primary admin-add-button" to="/add-product"><AddBoxOutlinedIcon /> Add product</Link>
        </header>

        {/* Welcome banner introduces the current store overview. */}
        <div className="admin-welcome">
          <div><span className="admin-welcome-tag">STORE OVERVIEW</span><h2>Good to see you, Admin</h2><p>Here’s what’s happening with your storefront.</p></div>
          <div className="admin-welcome-art" aria-hidden="true">✦</div>
        </div>

        {/* Map the prepared store metrics into individual summary cards. */}
        <section className="admin-metrics" aria-label="Store summary">
          {metrics.map((metric) => <article className="admin-metric-card" key={metric.label}>
            <div className="admin-metric-top"><span>{metric.label}</span><span className="admin-metric-icon">{metric.icon}</span></div>
            <strong>{metric.value}</strong><small>{metric.note}</small>
          </article>)}
        </section>

        {/* Catalog table previews products and links to their detail pages. */}
        <section className="admin-products-panel" id="products">
          <div className="admin-panel-heading"><div><h2>Products</h2><p>Manage the items in your storefront catalog.</p></div><Link className="admin-text-link" to="/products">View storefront <span>→</span></Link></div>
          <div className="admin-table-wrap"><table className="admin-table">
            {/* Table headings label the information shown for each product. */}
            <thead><tr><th>PRODUCT</th><th>CATEGORY</th><th>PRICE</th><th>STATUS</th><th></th></tr></thead>
            {/* Render at most eight catalog products in this dashboard preview. */}
            <tbody>{products.slice(0, 8).map((product) => <tr key={product.id}>
              <td><div className="admin-product-cell"><StoreImage src={product.image} alt="" /><span><strong>{product.name}</strong><small>Product #{product.id}</small></span></div></td>
              <td>{product.category}</td><td className="admin-price">{money(product.price)}</td>
              <td><span className="admin-status"><i /> Active</span></td>
              <td><Link className="admin-row-link" to={`/products/${product.id}`}>View</Link></td>
            </tr>)}</tbody>
          </table></div>
          {products.length > 8 && <p className="admin-table-foot">Showing 8 of {products.length} products</p>}
        </section>
      </section>
    </main>
  );
}
