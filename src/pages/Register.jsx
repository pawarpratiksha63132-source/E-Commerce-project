// File: src/pages/Register.jsx
// Purpose: Renders the account registration form and its validation.

// Import { useState } from react for this file's UI or logic.
import { useState } from "react";
// Import { Link, useNavigate } from react-router-dom for this file's UI or logic.
import { Link, useNavigate } from "react-router-dom";
// Import { useStore } from ../context/StoreContext.jsx for this file's UI or logic.
import { useStore } from "../context/StoreContext.jsx";
// Import StoreImage from ../components/StoreImage.jsx for this file's UI or logic.
import StoreImage from "../components/StoreImage.jsx";
// Import { writeJson } from ../utils/storage.js for this file's UI or logic.
import { writeJson } from "../utils/storage.js";
// Component or function Register: the implementation below handles this part of the app.
export default function Register() {
  // Create React state for the value and its setter used below.
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
    terms: false,
  });
  // Create React state for the value and its setter used below.
  const [error, setError] = useState("");
  // Store this value or callback for the logic that follows.
  const navigate = useNavigate();
  // Store this value or callback for the logic that follows.
  const { cart } = useStore();
  // Store this value or callback for the logic that follows.
  const update = (e) =>
    setForm({
      ...form,
      [e.target.name]:
        e.target.type === "checkbox" ? e.target.checked : e.target.value,
    });
  // Helper function: the code below performs this named task.
  function submit(e) {
    e.preventDefault();
    if (!form.name.trim()) {
      setError("Enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Enter a valid email address.");
      return;
    }
    if (form.password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (form.password !== form.confirm) {
      setError("Passwords do not match.");
      return;
    }
    if (!form.terms) {
      setError("Please accept the terms to continue.");
      return;
    }
    // Store this value or callback for the logic that follows.
    const userSaved = writeJson("shopsphere-user", {
      name: form.name.trim(),
      email: form.email.toLowerCase(),
      password: form.password,
    });
    if (!userSaved) {
      setError("Browser storage is unavailable. Enable it and try again.");
      return;
    }
    writeJson("shopsphere-session", {
      name: form.name.trim(),
      email: form.email.toLowerCase(),
    });
    navigate(cart.length ? "/checkout" : "/");
  }
  return (
    <main className="auth-page register-page">
      <section className="auth-card">
        <span className="eyebrow">JOIN OUR COMMUNITY</span>
        <h1>Create Account</h1>
        <p className="auth-subtitle">
          Set up your account and find your next favourite.
        </p>
        <form onSubmit={submit} noValidate>
          <label>
            Full Name
            <input
              name="name"
              autoComplete="name"
              value={form.name}
              onChange={update}
              placeholder="Your name"
              required
            />
          </label>
          <label>
            Email Address
            <input
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={update}
              placeholder="you@example.com"
              required
            />
          </label>
          <label>
            Password
            <input
              name="password"
              type="password"
              autoComplete="new-password"
              value={form.password}
              onChange={update}
              placeholder="At least 8 characters"
              required
            />
          </label>
          <label>
            Confirm Password
            <input
              name="confirm"
              type="password"
              autoComplete="new-password"
              value={form.confirm}
              onChange={update}
              placeholder="Enter password again"
              required
            />
          </label>
          <label className="check-label terms">
            <input
              name="terms"
              type="checkbox"
              checked={form.terms}
              onChange={update}
            />
            I agree to the demo terms and conditions.
          </label>
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          <button className="button-primary full-width">Create Account</button>
        </form>
        <p className="demo-note">
          Demo only: account data stays in this browser. Production
          authentication requires a secure backend.
        </p>
        <p className="auth-switch">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </section>
      <aside className="auth-art">
        <StoreImage
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=85"
          alt="A welcoming shop interior"
        />
        <div>
          <strong>Style made simple.</strong>
          <span>Join ShopSphere today.</span>
        </div>
      </aside>
    </main>
  );
}
