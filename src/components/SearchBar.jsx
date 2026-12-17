// File: src/components/SearchBar.jsx
// Purpose: Implements the SearchBar part of the ShopSphere storefront.

// Import { useState } from react for this file's UI or logic.
import { useState } from "react";
// Import { useNavigate } from react-router-dom for this file's UI or logic.
import { useNavigate } from "react-router-dom";
// Import SearchIcon from @mui/icons-material/Search for this file's UI or logic.
import SearchIcon from "@mui/icons-material/Search";
// Component or function SearchBar: the implementation below handles this part of the app.
export default function SearchBar() {
  // Create React state for the value and its setter used below.
  const [value, setValue] = useState("");
  // Store this value or callback for the logic that follows.
  const navigate = useNavigate();
  return (
    <form
      className="search-bar"
      onSubmit={(e) => {
        e.preventDefault();
        navigate(
          `/products${value.trim() ? `?search=${encodeURIComponent(value.trim())}` : ""}`,
        );
      }}
    >
      <input
        aria-label="Search products"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search for products..."
      />
      <button aria-label="Search">
        <SearchIcon />
      </button>
    </form>
  );
}
