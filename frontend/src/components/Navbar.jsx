import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";


function Navbar() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const readUser = () => {
    try {
      return JSON.parse(localStorage.getItem("cinematch_user"));
    } catch {
      return null;
    }
  };
  const [user, setUser] = useState(readUser);

  useEffect(() => {
    const refreshUser = () => setUser(readUser());
    window.addEventListener("cinematch-auth-change", refreshUser);
    return () => window.removeEventListener("cinematch-auth-change", refreshUser);
  }, []);

  const logout = () => {
    localStorage.removeItem("cinematch_token");
    localStorage.removeItem("cinematch_user");
    setUser(null);
    window.dispatchEvent(new Event("cinematch-auth-change"));
    navigate("/");
  };

  const handleSearch = (e) => {
    e.preventDefault();

    const query = search.trim();

    if (query) {
      navigate(`/search?q=${encodeURIComponent(query)}`);
      setSearch("");
    }
  };
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        Cine<span>Match</span>
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <a href="#trending">Movies</a>
        <a href="#genres">Genres</a>
        <a href="#about">About</a>
      </div>

      <div className="nav-buttons">
        {user ? (
          <>
            <span className="nav-user">Hi, {user.name}</span>
            <button type="button" className="logout-btn" onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="login-btn">Login</Link>
            <Link to="/register" className="register-btn">Sign Up</Link>
          </>
        )}
      </div>

      <form className="search-form" onSubmit={handleSearch}>
        <input
          type="search"
          placeholder="Search movies, actors, genres..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button type="submit">
          Search
        </button>
      </form>
    </nav>
  );
}

export default Navbar;
