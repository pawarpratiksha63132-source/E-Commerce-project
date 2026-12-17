// useState keeps the selected image and any validation message on this page.
import { useState } from "react";
// Link creates navigation links; useNavigate redirects after saving a product.
import { Link, useNavigate } from "react-router-dom";
// StoreImage shows a preview and provides a fallback if the image cannot load.
import StoreImage from "../components/StoreImage.jsx";
// useStore gives this page access to the shared addProduct function.
import { useStore } from "../context/StoreContext.jsx";

// Product categories offered in the add-product form.
const categories = ["Electronics", "Fashion", "Shoes", "Watches", "Home", "Beauty", "Other"];

// Form page for adding a new product to the storefront.
export default function AddProduct() {
  // Read the function that adds a product to the shared store catalog.
  const { addProduct } = useStore();
  // Redirect to the new product's details after it is saved.
  const navigate = useNavigate();
  // Keep the uploaded image as a data URL so it can be saved in localStorage.
  const [image, setImage] = useState("");
  // Display validation errors to the user.
  const [error, setError] = useState("");

  // Validate the selected file, then load it for the preview and product record.
  function handleImage(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    // Only allow image files.
    if (!file.type.startsWith("image/")) {
      setError("Please choose an image file.");
      return;
    }
    // Limit image size so browser storage is less likely to run out of space.
    if (file.size > 2 * 1024 * 1024) {
      setError("Image must be smaller than 2 MB.");
      return;
    }
    setError("");
    // Convert the image to a data URL that can be stored by the app.
    const reader = new FileReader();
    reader.onload = () => setImage(String(reader.result));
    reader.readAsDataURL(file);
  }

  // Validate and save form values when the user submits the form.
  function submit(event) {
    event.preventDefault();
    if (!image) {
      setError("Please choose a product image.");
      return;
    }
    // FormData reads the values from the named form fields.
    const data = new FormData(event.currentTarget);
    const price = Number(data.get("price"));
    const oldPrice = Number(data.get("oldPrice")) || price;
    // Create the product using the entered details and uploaded image.
    const product = addProduct({
      name: String(data.get("name")).trim(),
      category: String(data.get("category")),
      price,
      oldPrice,
      image,
      description: String(data.get("description")).trim(),
      colors: [],
    });
    // Open the details page for the product that was just created.
    navigate(`/products/${product.id}`);
  }

  // Render navigation breadcrumbs, product fields, image preview, and actions.
  return (
    <main className="page-shell">
      <div className="breadcrumb"><Link to="/">Home</Link> / <Link to="/products">Products</Link> / Add Product</div>
      <span className="eyebrow">SELL SOMETHING NEW</span>
      <h1>Add a Product</h1>
      <p>Add product details and an image. Your product will appear in the store on this browser.</p>
      <form className="add-product-form" onSubmit={submit}>
        <label>Product name<input name="name" required maxLength="100" /></label>
        <div className="form-grid">
          <label>Category<select name="category" defaultValue="" required><option value="" disabled>Select category</option>{categories.map((c) => <option key={c}>{c}</option>)}</select></label>
          <label>Price (₹)<input name="price" type="number" min="1" step="1" required /></label>
          <label>Original price (₹)<input name="oldPrice" type="number" min="1" step="1" /></label>
          <label>Product image<input type="file" accept="image/*" onChange={handleImage} required={!image} /></label>
        </div>
        {image && <div className="add-product-preview"><StoreImage src={image} alt="Product preview" /></div>}
        <label>Description<textarea name="description" rows="4" required maxLength="500" /></label>
        {error && <p role="alert" className="error-message">{error}</p>}
        <button className="button-primary" type="submit">Save Product</button>
        <Link className="button-outline" to="/products">Cancel</Link>
      </form>
    </main>
  );
}
