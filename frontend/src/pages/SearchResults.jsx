
import React from "react";
import { useLocation, Link } from "react-router-dom";
import movies from "../data/movies";

function SearchResults() {
  const location = useLocation();

  const params = new URLSearchParams(location.search);
  const searchQuery = params.get("q") || "";

  const filteredMovies = movies.filter((movie) => {
    const query = searchQuery.toLowerCase().trim();

    return (
      movie.title.toLowerCase().includes(query) ||
      movie.genre.toLowerCase().includes(query) ||
      (movie.director?.toLowerCase().includes(query) ?? false) ||
      movie.description.toLowerCase().includes(query) ||
      movie.year.toString().includes(query)
    );
  });

  return (
    <div className="search-page">
      <h1>Search Results</h1>

      <p>
        Results for: <strong>{searchQuery}</strong>
      </p>

      {filteredMovies.length === 0 ? (
        <h2>No movies found. Try another search!</h2>
      ) : (
        <div className="movie-grid">
          {filteredMovies.map((movie) => (
            <div className="movie-card" key={movie.id}>
              <img src={movie.image} alt={movie.title} />

              <div className="movie-info">
                <h3>{movie.title}</h3>

                <p>{movie.genre} | {movie.year}</p>

                <p>⭐ {movie.rating}</p>

                <p>{movie.description}</p>

                <Link to={`/movie/${movie.id}`}>
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SearchResults;
