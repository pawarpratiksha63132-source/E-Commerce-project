// File: src/pages/About.jsx
// Purpose: Renders the About page with the store story, values, and benefits.

// Import { Link } from react-router-dom for this file's UI or logic.
import { Link } from "react-router-dom";
// Import LocalShippingOutlinedIcon from @mui/icons-material/LocalShippingOutlined for this file's UI or logic.
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
// Import SecurityOutlinedIcon from @mui/icons-material/SecurityOutlined for this file's UI or logic.
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
// Import ReplayOutlinedIcon from @mui/icons-material/ReplayOutlined for this file's UI or logic.
import ReplayOutlinedIcon from "@mui/icons-material/ReplayOutlined";
// Import SupportAgentOutlinedIcon from @mui/icons-material/SupportAgentOutlined for this file's UI or logic.
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
// Import StoreImage from ../components/StoreImage.jsx for this file's UI or logic.
import StoreImage from "../components/StoreImage.jsx";
// Component or function About: the implementation below handles this part of the app.
export default function About() {
  return (
    <main className="page-shell about-page">
      <div className="about-hero">
        <div>
          <span className="eyebrow">A LITTLE ABOUT US</span>
          <h1>Good shopping should feel good.</h1>
          <p>
            ShopSphere brings together everyday favourites, thoughtful details
            and prices that make discovering something new a little brighter.
          </p>
          <Link className="button-primary" to="/products">
            Explore ShopSphere
          </Link>
        </div>
        <StoreImage
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1100&q=85"
          alt="Warm, inviting ShopSphere-inspired store interior"
        />
      </div>
      <section className="about-story">
        <span className="eyebrow">OUR STORY</span>
        <h2>More than a place to shop</h2>
        <p>
          ShopSphere is a demo storefront built around a simple idea: finding
          the things you need should be clear, enjoyable and accessible. From
          useful tech to personal style and home comforts, we curate a little of
          everything for everyday life.
        </p>
      </section>
      <section className="values-grid">
        <article>
          <span>01</span>
          <h3>Our Mission</h3>
          <p>
            Make discovering useful, delightful products simple for everyone.
          </p>
        </article>
        <article>
          <span>02</span>
          <h3>Our Vision</h3>
          <p>
            Create a friendly shopping experience that puts clarity and care
            first.
          </p>
        </article>
        <article>
          <span>03</span>
          <h3>Our Values</h3>
          <p>
            Thoughtful selection, honest information and customer-first service.
          </p>
        </article>
      </section>
      <section className="about-benefits">
        <h2>A smoother shopping experience</h2>
        <div className="benefit-row">
          {[
            [<LocalShippingOutlinedIcon />, "Free Delivery"],
            [<SecurityOutlinedIcon />, "Secure Payment"],
            [<ReplayOutlinedIcon />, "Easy Returns"],
            [<SupportAgentOutlinedIcon />, "Customer Support"],
          ].map(([i, t]) => (
            <div className="benefit" key={t}>
              <span className="benefit-icon">{i}</span>
              <strong>{t}</strong>
            </div>
          ))}
        </div>
      </section>
      <section className="stats-grid">
        <div>
          <strong>12</strong>
          <span>Demo products</span>
        </div>
        <div>
          <strong>7</strong>
          <span>Categories</span>
        </div>
        <div>
          <strong>4.5★</strong>
          <span>Sample average rating</span>
        </div>
        <div>
          <strong>10k+</strong>
          <span>Illustrative shopper count</span>
        </div>
      </section>
      <p className="demo-note centered">
        All statistics shown are sample data for this frontend demonstration.
      </p>
    </main>
  );
}
