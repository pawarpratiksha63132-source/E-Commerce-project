// File: src/pages/Login.jsx
// Purpose: Renders the sign-in form and its validation and visibility controls.

// Import { useState } from react for this file's UI or logic.
import { useState } from "react";
// Import { Link, useNavigate } from react-router-dom for this file's UI or logic.
import { Link, useNavigate } from "react-router-dom";
// Import VisibilityIcon from @mui/icons-material/Visibility for this file's UI or logic.
import VisibilityIcon from "@mui/icons-material/Visibility";
// Import VisibilityOffIcon from @mui/icons-material/VisibilityOff for this file's UI or logic.
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
// Import { useStore } from ../context/StoreContext.jsx for this file's UI or logic.
import { useStore } from "../context/StoreContext.jsx";
// Import StoreImage from ../components/StoreImage.jsx for this file's UI or logic.
import StoreImage from "../components/StoreImage.jsx";
// Import { readJson, writeJson } from ../utils/storage.js for this file's UI or logic.
import { readJson, writeJson } from "../utils/storage.js";
// Component or function Login: the implementation below handles this part of the app.
export default function Login() {
  // Create React state for the value and its setter used below.
  const [email, setEmail] = useState("");
  // Create React state for the value and its setter used below.
  const [password, setPassword] = useState("");
  // Create React state for the value and its setter used below.
  const [visible, setVisible] = useState(false);
  // Create React state for the value and its setter used below.
  const [error, setError] = useState("");
  // Create React state for the value and its setter used below.
  const [remember, setRemember] = useState(true);
  // Store this value or callback for the logic that follows.
  const navigate = useNavigate();
  // Store this value or callback for the logic that follows.
  const { cart } = useStore();
  // Helper function: the code below performs this named task.
  function submit(e) {
    e.preventDefault();
    // Store this value or callback for the logic that follows.
    const user = readJson("shopsphere-user", null);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter a valid email address.");
      return;
    }
    if (!password) {
      setError("Enter your password.");
      return;
    }
    if (
      !user ||
      typeof user.email !== "string" ||
      typeof user.password !== "string" ||
      user.email.toLowerCase() !== email.trim().toLowerCase() ||
      user.password !== password
    ) {
      setError(
        "We couldn’t find a matching demo account. Register to create one.",
      );
      return;
    }
    setError("");
    writeJson("shopsphere-session", {
      name: user.name,
      email: user.email,
      remember,
    });
    navigate(cart.length ? "/checkout" : "/");
  }
  return (
    <main className="auth-page">
      <section className="auth-card">
        <span className="eyebrow">WELCOME BACK</span>
        <h1>Login to your account</h1>
        <p className="auth-subtitle">
          Good to see you again. Let’s get shopping.
        </p>
        <form onSubmit={submit} noValidate>
          <label>
            Email Address
            <input
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </label>
          <label>
            Password
            <div className="password-field">
              <input
                type={visible ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
              <button
                type="button"
                aria-label={visible ? "Hide password" : "Show password"}
                onClick={() => setVisible(!visible)}
              >
                {visible ? <VisibilityOffIcon /> : <VisibilityIcon />}
              </button>
            </div>
          </label>
          <div className="remember-row">
            <label className="check-label">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              Remember me
            </label>
            <Link to="/register">Create an account</Link>
          </div>
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          <button className="button-primary full-width">Login</button>
        </form>
        <p className="demo-note">
          Demo only: credentials are stored in this browser. This is not secure
          authentication.
        </p>
        <p className="auth-switch">
          New to ShopSphere? <Link to="/register">Create an account</Link>
        </p>
      </section>
      <aside className="auth-art">
        <StoreImage
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=85"
          alt="Bright, welcoming fashion shop"
        />
        <div>
          <strong>
            Your next favourite
            <br />
            thing is waiting.
          </strong>
          <span>Discover more at ShopSphere.</span>
        </div>
      </aside>
    </main>
  );
}
