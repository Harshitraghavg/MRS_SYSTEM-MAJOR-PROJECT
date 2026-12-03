
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


function Navbar() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cinematch_user"));
    } catch {
      return null;
    }
  });

  const logout = () => {
    localStorage.removeItem("cinematch_token");
    localStorage.removeItem("cinematch_user");
    setUser(null);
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
      <a href="/" className="logo">
        Cine<span>Match</span>
      </a>

      <div className="nav-links">
        <a href="/">Home</a>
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
            <a href="/login" className="login-btn">Login</a>
            <a href="/register" className="register-btn">Sign Up</a>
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
