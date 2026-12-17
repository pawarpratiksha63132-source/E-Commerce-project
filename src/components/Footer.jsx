// File: src/components/Footer.jsx
// Purpose: Implements the Footer part of the ShopSphere storefront.

// Import { Link } from react-router-dom for this file's UI or logic.
import { Link } from "react-router-dom";
// Import ShoppingBagOutlinedIcon from @mui/icons-material/ShoppingBagOutlined for this file's UI or logic.
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
// Import InstagramIcon from @mui/icons-material/Instagram for this file's UI or logic.
import InstagramIcon from "@mui/icons-material/Instagram";
// Import FacebookIcon from @mui/icons-material/Facebook for this file's UI or logic.
import FacebookIcon from "@mui/icons-material/Facebook";
// Import XIcon from @mui/icons-material/X for this file's UI or logic.
import XIcon from "@mui/icons-material/X";
// Component or function Footer: the implementation below handles this part of the app.
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-about">
          <Link className="footer-brand" to="/">
            <ShoppingBagOutlinedIcon />
            ShopSphere
          </Link>
          <p>
            Your style, your essentials, your way. Discover good finds for every
            day.
          </p>
          <div className="social-links">
            <a href="https://instagram.com" aria-label="Instagram">
              <InstagramIcon />
            </a>
            <a href="https://facebook.com" aria-label="Facebook">
              <FacebookIcon />
            </a>
            <a href="https://x.com" aria-label="X">
              <XIcon />
            </a>
          </div>
        </div>
        <div>
          <h3>Quick Links</h3>
          <Link to="/products">All Products</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/deals">Deals</Link>
          <Link to="/about">About Us</Link>
        </div>
        <div>
          <h3>Customer Service</h3>
          <Link to="/about">Help & Support</Link>
          <Link to="/about">Shipping & Returns</Link>
          <Link to="/about">Privacy Policy</Link>
          <Link to="/about">Terms of Service</Link>
        </div>
        <div>
          <h3>Contact</h3>
          <span>Demo contact details</span>
          <span>hello@shopsphere.example</span>
          <span>+91 90000 00000</span>
          <span>Mon–Sat, 9am–6pm IST</span>
        </div>
      </div>
      <div className="copyright">
        © {new Date().getFullYear()} ShopSphere. Demo storefront for
        illustration purposes.
      </div>
    </footer>
  );
}
