// File: src/pages/Home.jsx
// Purpose: Renders the home page hero, featured categories, products, and benefits.

// Link navigates between pages without reloading the React application.
// Import { Link } from react-router-dom for this file's UI or logic.
import { Link } from "react-router-dom";
// This icon represents the fashion category.
// Import CheckroomIcon from @mui/icons-material/Checkroom for this file's UI or logic.
import CheckroomIcon from "@mui/icons-material/Checkroom";
// This icon represents the electronics category.
// Import SmartphoneIcon from @mui/icons-material/Smartphone for this file's UI or logic.
import SmartphoneIcon from "@mui/icons-material/Smartphone";
// This icon represents the shoes category.
// Import DirectionsRunIcon from @mui/icons-material/DirectionsRun for this file's UI or logic.
import DirectionsRunIcon from "@mui/icons-material/DirectionsRun";
// This icon represents the bags category.
// Import ShoppingBagOutlinedIcon from @mui/icons-material/ShoppingBagOutlined for this file's UI or logic.
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
// This icon represents the watches category.
// Import WatchIcon from @mui/icons-material/Watch for this file's UI or logic.
import WatchIcon from "@mui/icons-material/Watch";
// This icon represents the beauty category.
// Import FaceRetouchingNaturalIcon from @mui/icons-material/FaceRetouchingNatural for this file's UI or logic.
import FaceRetouchingNaturalIcon from "@mui/icons-material/FaceRetouchingNatural";
// This icon represents the home and living category.
// Import ChairOutlinedIcon from @mui/icons-material/ChairOutlined for this file's UI or logic.
import ChairOutlinedIcon from "@mui/icons-material/ChairOutlined";
// These icons illustrate the store's customer benefits.
// Import LocalShippingOutlinedIcon from @mui/icons-material/LocalShippingOutlined for this file's UI or logic.
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
// Import SecurityOutlinedIcon from @mui/icons-material/SecurityOutlined for this file's UI or logic.
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
// Import ReplayOutlinedIcon from @mui/icons-material/ReplayOutlined for this file's UI or logic.
import ReplayOutlinedIcon from "@mui/icons-material/ReplayOutlined";
// Import SupportAgentOutlinedIcon from @mui/icons-material/SupportAgentOutlined for this file's UI or logic.
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
// Reusable card component for each shop-by-category tile.
// Import CategoryCard from ../components/CategoryCard.jsx for this file's UI or logic.
import CategoryCard from "../components/CategoryCard.jsx";
// Reusable card component for each featured product.
// Import ProductCard from ../components/ProductCard.jsx for this file's UI or logic.
import ProductCard from "../components/ProductCard.jsx";
// Image component that shows a fallback if the requested image fails.
// Import StoreImage from ../components/StoreImage.jsx for this file's UI or logic.
import StoreImage from "../components/StoreImage.jsx";
// Shared catalog data used to display featured products.
// Import products from ../data/products.js for this file's UI or logic.
import { useStore } from "../context/StoreContext.jsx";

// Home page category data: each entry supplies a name, icon, and image to CategoryCard.
// Define shared data or a lookup used by this module.
const categories = [
  {
    // Category name is shown on its card and used to build its destination link.
    name: "Fashion",
    // Icon visually identifies this category.
    icon: <CheckroomIcon />,
    // Image is displayed as the category card background.
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=500&q=80",
  },
  {
    // Electronics category card content.
    name: "Electronics",
    icon: <SmartphoneIcon />,
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=500&q=80",
  },
  {
    // Shoes category card content.
    name: "Shoes",
    icon: <DirectionsRunIcon />,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80",
  },
  {
    // Bags category card content.
    name: "Bags",
    icon: <ShoppingBagOutlinedIcon />,
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=500&q=80",
  },
  {
    // Watches category card content.
    name: "Watches",
    icon: <WatchIcon />,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80",
  },
  {
    // Beauty category card content.
    name: "Beauty",
    icon: <FaceRetouchingNaturalIcon />,
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=500&q=80",
  },
  {
    // Home and living category card content.
    name: "Home & Living",
    icon: <ChairOutlinedIcon />,
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=500&q=80",
  },
];
// Component or function Home: the implementation below handles this part of the app.
export default function Home() {
  const { products } = useStore();
  // Return the full home page, built from reusable sections and shared components.
  return (
    <>
      {/* Hero introduces the store and links shoppers to all products. */}
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">THE NEW SEASON IS HERE</span>
          <h1>
            Discover Your Style.
            <br />
            <em>Shop Smarter.</em>
          </h1>
          <p>
            Find the things you love, at prices that make you smile. Thoughtful
            finds for every part of your day.
          </p>
          <Link className="button-primary" to="/products">
            Shop Now <span>→</span>
          </Link>
          <div className="hero-trust">
            <span>Trusted by 10,000+ happy shoppers</span>
            <span>4.8 average customer rating</span>
          </div>
        </div>
        <div className="hero-visual">
          <StoreImage
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=90"
            alt="Friends exploring a colourful fashion collection"
          />
          <div className="hero-note">
            <strong>Fresh finds</strong>
            <span>Made for your everyday</span>
          </div>
        </div>
      </section>
      {/* Category section maps category data into reusable CategoryCard components. */}
      <section className="section-wrap">
        <div className="section-title-row">
          <div>
            <span className="eyebrow">FIND YOUR FAVOURITES</span>
            <h2>Shop by Category</h2>
          </div>
          <Link className="inline-link" to="/categories">
            Explore all categories →
          </Link>
        </div>
        <div className="category-grid">
          {/* Create one category card for every entry in the categories array. */}
          {categories.map((c) => (
            <CategoryCard key={c.name} {...c} />
          ))}
        </div>
      </section>
      {/* Featured section shows the first six products from the shared catalog. */}
      <section className="section-wrap lavender-section">
        <div className="section-title-row">
          <div>
            <span className="eyebrow">HANDPICKED FOR YOU</span>
            <h2>Featured Products</h2>
            <p className="section-subtitle">
              Good things our customers can’t stop talking about.
            </p>
          </div>
          <Link className="inline-link" to="/products">
            View All Products →
          </Link>
        </div>
        <div className="product-grid">
          {/* Create a product card for each of the first six catalog products. */}
          {products.slice(0, 6).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
      {/* Benefits section maps each icon, title, and description to a benefit item. */}
      <section className="benefit-row">
        {/* Each row contains the benefit icon, heading, and short explanation. */}
        {[
          [
            <LocalShippingOutlinedIcon />,
            "Free Delivery",
            "On orders over ₹999",
          ],
          [
            <SecurityOutlinedIcon />,
            "Secure Payment",
            "Safe and easy checkout",
          ],
          [<ReplayOutlinedIcon />, "Easy Returns", "7-day return window"],
          [
            <SupportAgentOutlinedIcon />,
            "Always Here",
            "Friendly customer support",
          ],
        ].map(([icon, title, desc]) => (
          <div className="benefit" key={title}>
            <span className="benefit-icon">{icon}</span>
            <div>
              <strong>{title}</strong>
              <span>{desc}</span>
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
