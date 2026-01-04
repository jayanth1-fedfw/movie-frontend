const MovieCard = ({ movie }) => (
  <article
    style={{
      background: "var(--bg-card)",
      borderRadius: "18px",
      padding: "1.5rem",
      border: "1px solid var(--border)",
      boxShadow: "var(--shadow)",
    }}
  >
    <h3 style={{ marginBottom: "0.5rem" }}>{movie.title}</h3>
    <p style={{ margin: "0 0 0.3rem 0", color: "var(--text-secondary)" }}>
      Genre: <span style={{ color: "var(--accent)" }}>{movie.genre}</span>
    </p>
    <p style={{ margin: 0, color: "var(--text-secondary)" }}>
      {movie.year} • Rating: {movie.rating}
    </p>
  </article>
);

export default MovieCard;
