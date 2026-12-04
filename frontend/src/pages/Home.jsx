import React from "react";
import { Link } from "react-router-dom";

import Hero from "../components/Hero";
import MovieCard from "../components/MovieCard";
import Footer from "../components/Footer";

import movies from "../data/movies";
import "../styles/Home.css";

function Home() {
  const genres = [
    "Action",
    "Comedy",
    "Romance",
    "Drama",
    "Thriller",
    "Sci-Fi"
  ];

  return (
    <div className="home-page">
      <Hero />

      <section className="trending-section" id="trending">
        <div className="section-heading">
          <div>
            <p className="section-tag">TRENDING NOW</p>
            <h2>Popular Movies</h2>
          </div>

          <Link to="/search">View All →</Link>
        </div>

        <div className="movie-grid">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>

      <section className="genres-section" id="genres">
        <p className="section-tag">EXPLORE YOUR TASTE</p>
        <h2>Browse By Genre</h2>

        <div className="genre-list">
          {genres.map((genre) => (
            <Link
              to={`/search?q=${encodeURIComponent(genre)}`}
              className="genre-card"
              key={genre}
            >
              {genre} →
            </Link>
          ))}
        </div>
      </section>

      <section className="recommend-section">
        <div>
          <p className="section-tag">POWERED BY MACHINE LEARNING</p>
          <h2>Movies picked just for you.</h2>
          <p>
            Our intelligent recommendation system helps
            you discover movies based on your interests.
          </p>
          <Link to="/search" className="explore-btn">
            Get Recommendations →
          </Link>
        </div>
      </section>

      <Footer />

    </div>
  );
}

export default Home;
