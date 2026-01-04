import { useState } from "react";
import MovieCard from "../components/MovieCard";

const HomePage = ({ movies }) => {
  const [query, setQuery] = useState("");
  const filteredMovies = movies.filter((m) =>
    m.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <main className="page-content">
      <div className="page-heading">
        <h1>Discover Movies</h1>
        <p>Search and explore your favorite films.</p>
      </div>

      <div className="search-container">
        <input
          type="text"
          placeholder="Search movies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{
            width: "100%",
            padding: "0.8rem 1rem",
            borderRadius: "12px",
            border: "1px solid var(--border)",
            background: "var(--bg-card)",
            color: "var(--text-primary)",
            outline: "none",
          }}
        />
      </div>

      <section className="movie-grid">
        {filteredMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </section>
    </main>
  );
};

export default HomePage;
