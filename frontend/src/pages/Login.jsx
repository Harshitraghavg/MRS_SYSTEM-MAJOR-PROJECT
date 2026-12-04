import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authRequest } from "../authApi";
import "./Auth.css";

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await authRequest("login", form);

      localStorage.setItem("cinematch_token", data.token);
      localStorage.setItem("cinematch_user", JSON.stringify(data.user));
      window.dispatchEvent(new Event("cinematch-auth-change"));
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card">
        <h1>Welcome back</h1>
        <p className="auth-subtitle">Log in to continue your movie journey.</p>
        <form className="auth-form" onSubmit={handleSubmit}>
          {error && <div className="auth-error" role="alert">{error}</div>}
          <label className="auth-field">
            Email
            <input type="email" required autoComplete="email" value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })} />
          </label>
          <label className="auth-field">
            Password
            <input type="password" required autoComplete="current-password" value={form.password}
              onChange={(event) => setForm({ ...form, password: event.target.value })} />
          </label>
          <button className="auth-submit" type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Log In"}
          </button>
        </form>
        <p className="auth-switch">New to CineMatch? <Link to="/register">Create account</Link></p>
      </section>
    </main>
  );
}

export default Login;
