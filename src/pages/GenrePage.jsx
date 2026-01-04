import { useState } from "react";
import MovieCard from "../components/MovieCard";

const GenrePage = ({ movies }) => {
  const [selectedGenre, setSelectedGenre] = useState("Action");
  const filteredMovies = movies.filter((movie) => movie.genre === selectedGenre);
  const genres = ["Action", "Sci-Fi", "Thriller", "Biography"];

  return (
    <main className="page-content">
      <div className="page-heading">
        <h1>🎭 Explore Genres</h1>
        <p>{filteredMovies.length} movies found</p>
      </div>

      <div className="filters">
        {genres.map((genre) => (
          <button
            key={genre}
            className={`nav-link ${selectedGenre === genre ? "active" : ""}`}
            onClick={() => setSelectedGenre(genre)}
          >
            {genre}
          </button>
        ))}
      </div>

      <section className="movie-grid">
        {filteredMovies.length > 0 ? (
          filteredMovies.map((movie) => <MovieCard key={movie.id} movie={movie} />)
        ) : (
          <div style={{ gridColumn: "1 / -1", textAlign: "center", padding: "4rem 2rem", color: "var(--text-secondary)" }}>
            <h3>No movies in {selectedGenre} 😔</h3>
            <p>Try another genre</p>
          </div>
        )}
      </section>
    </main>
  );
};

export default GenrePage;
