// File: src/components/Navbar.jsx
// Purpose: Implements the Navbar part of the ShopSphere storefront.

// Import { useState } from react for this file's UI or logic.
import { useState } from "react";
// Import { Link, NavLink } from react-router-dom for this file's UI or logic.
import { Link, NavLink } from "react-router-dom";
// Import ShoppingBagOutlinedIcon from @mui/icons-material/ShoppingBagOutlined for this file's UI or logic.
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
// Import FavoriteBorderIcon from @mui/icons-material/FavoriteBorder for this file's UI or logic.
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
// Import ShoppingCartOutlinedIcon from @mui/icons-material/ShoppingCartOutlined for this file's UI or logic.
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
// Import PersonOutlineIcon from @mui/icons-material/PersonOutlineOutlined for this file's UI or logic.
import PersonOutlineIcon from "@mui/icons-material/PersonOutlineOutlined";
// Import MenuIcon from @mui/icons-material/Menu for this file's UI or logic.
import MenuIcon from "@mui/icons-material/Menu";
// Import CloseIcon from @mui/icons-material/Close for this file's UI or logic.
import CloseIcon from "@mui/icons-material/Close";
// Import SearchBar from ./SearchBar.jsx for this file's UI or logic.
import SearchBar from "./SearchBar.jsx";
// Import { useStore } from ../context/StoreContext.jsx for this file's UI or logic.
import { useStore } from "../context/StoreContext.jsx";
// Component or function Navbar: the implementation below handles this part of the app.
export default function Navbar() {
  // Create React state for the value and its setter used below.
  const [open, setOpen] = useState(false);
  // Store this value or callback for the logic that follows.
  const { cart, wishlist } = useStore();
  // Store this value or callback for the logic that follows.
  const count = cart.reduce((n, p) => n + p.quantity, 0);
  // Store this value or callback for the logic that follows.
  const close = () => setOpen(false);
  return (
    <header className="site-header">
      <div className="navbar">
        <Link className="brand" to="/" onClick={close}>
          <ShoppingBagOutlinedIcon />
          <span>
            Shop<span>Sphere</span>
          </span>
        </Link>
        <SearchBar />
        <nav className={`main-nav ${open ? "is-open" : ""}`}>
          <NavLink to="/" onClick={close}>
            Home
          </NavLink>
          <NavLink to="/products" onClick={close}>
            Products
          </NavLink>
          <NavLink to="/categories" onClick={close}>
            Categories
          </NavLink>
          <NavLink to="/deals" onClick={close}>
            Deals
          </NavLink>
          <NavLink to="/admin" onClick={close}>
            Admin
          </NavLink>
        </nav>
        <div className="nav-actions">
          <Link to="/wishlist" aria-label="Wishlist" className="nav-action">
            <FavoriteBorderIcon />
            <span className="count-badge">{wishlist.length}</span>
          </Link>
          <Link to="/cart" aria-label="Cart" className="nav-action">
            <ShoppingCartOutlinedIcon />
            <span className="count-badge">{count}</span>
          </Link>
          <Link to="/login" aria-label="Login" className="nav-action">
            <PersonOutlineIcon />
          </Link>
        </div>
        <button
          className="menu-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>
    </header>
  );
}
