import { useState } from "react";
import MovieCard from "../components/MovieCard";

const ReleasePage = ({ movies }) => {
  const [selectedYear, setSelectedYear] = useState("2023");
  const filteredMovies = movies.filter((movie) => movie.year === parseInt(selectedYear));
  const years = [2023, 2021, 2020, 2019, 2014, 2010, 2008];

  return (
    <main className="page-content">
      <div className="page-heading">
        <h1>📅 By Release Date</h1>
        <p>{filteredMovies.length} movies found</p>
      </div>

      <div className="filters">
        {years.map((year) => (
          <button
            key={year}
            className={`nav-link ${selectedYear === year ? "active" : ""}`}
            onClick={() => setSelectedYear(year)}
          >
            {year}
          </button>
        ))}
      </div>

      <section className="movie-grid">
        {filteredMovies.length > 0 ? (
          filteredMovies.map((movie) => <MovieCard key={movie.id} movie={movie} />)
        ) : (
          <div style={{ gridColumn: "1 / -1", textAlign: "center", padding: "4rem 2rem", color: "var(--text-secondary)" }}>
            <h3>No movies from {selectedYear} 😔</h3>
            <p>Try another year</p>
          </div>
        )}
      </section>
    </main>
  );
};

export default ReleasePage;
