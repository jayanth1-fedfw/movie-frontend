import { useState } from "react";
import HomePage from "./pages/HomePage";
import GenrePage from "./pages/GenrePage";
import ReleasePage from "./pages/ReleasePage";
import LoginPage from "./pages/LoginPage";
import MovieCard from "./components/MovieCard";
import "./index.css";

function App() {
  const [theme, setTheme] = useState("dark");
  const [activePage, setActivePage] = useState("home");

  const handleThemeToggle = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  // Movies data shared across pages
  const movies = [
    { id: 1, title: "Inception", year: 2010, rating: 8.8, genre: "Sci-Fi" },
    { id: 2, title: "Interstellar", year: 2014, rating: 8.6, genre: "Sci-Fi" },
    { id: 3, title: "The Dark Knight", year: 2008, rating: 9.0, genre: "Action" },
    { id: 4, title: "Tenet", year: 2020, rating: 7.4, genre: "Thriller" },
    { id: 5, title: "Parasite", year: 2019, rating: 8.5, genre: "Thriller" },
    { id: 6, title: "Oppenheimer", year: 2023, rating: 8.4, genre: "Biography" },
    { id: 7, title: "John Wick 4", year: 2023, rating: 7.7, genre: "Action" },
    { id: 8, title: "Dune", year: 2021, rating: 8.0, genre: "Sci-Fi" },
    { id: 9, title: "Seethamma Vakitlo Sirimalle Chettu", year: 2013, rating: 7.5, genre: "Biography" },
  ];

  return (
    <div className={`app-container ${theme}-theme`}>
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="navbar-brand">Movie Explorer</div>

        <div className="nav-links">
          <button className={`nav-link ${activePage === "home" ? "active" : ""}`} onClick={() => setActivePage("home")}>Home</button>
          <button className={`nav-link ${activePage === "login" ? "active" : ""}`} onClick={() => setActivePage("login")}>Login</button>
        </div>

        {/* GENRE BUTTONS */}
        <div style={{ marginTop: "1rem", paddingTop: "1rem", borderTop: "1px solid var(--border)" }}>
          <h4 style={{ color: "var(--text-primary)", margin: "0 0 0.5rem 0", fontSize: "0.9rem" }}>Genres</h4>
          <div className="nav-links" style={{ gap: "0.4rem" }}>
            <button className="nav-link" style={{ padding: "0.4rem 0.6rem", fontSize: "0.85rem" }} onClick={() => setActivePage("genre")}>Action</button>
            <button className="nav-link" style={{ padding: "0.4rem 0.6rem", fontSize: "0.85rem" }} onClick={() => setActivePage("genre")}>Sci-Fi</button>
            <button className="nav-link" style={{ padding: "0.4rem 0.6rem", fontSize: "0.85rem" }} onClick={() => setActivePage("genre")}>Thriller</button>
            <button className="nav-link" style={{ padding: "0.4rem 0.6rem", fontSize: "0.85rem" }} onClick={() => setActivePage("genre")}>Biography</button>
          </div>
        </div>

        {/* RELEASE DATE BUTTONS */}
        <div style={{ marginTop: "0.5rem", paddingTop: "0.5rem", borderTop: "1px solid var(--border)" }}>
          <h4 style={{ color: "var(--text-primary)", margin: "0 0 0.5rem 0", fontSize: "0.9rem" }}>Years</h4>
          <div className="nav-links" style={{ gap: "0.4rem" }}>
            <button className="nav-link" style={{ padding: "0.4rem 0.6rem", fontSize: "0.85rem" }} onClick={() => setActivePage("release")}>2023</button>
            <button className="nav-link" style={{ padding: "0.4rem 0.6rem", fontSize: "0.85rem" }} onClick={() => setActivePage("release")}>2021</button>
            <button className="nav-link" style={{ padding: "0.4rem 0.6rem", fontSize: "0.85rem" }} onClick={() => setActivePage("release")}>2020</button>
            <button className="nav-link" style={{ padding: "0.4rem 0.6rem", fontSize: "0.85rem" }} onClick={() => setActivePage("release")}>2008</button>
          </div>
        </div>

        <button className="theme-toggle" onClick={handleThemeToggle}>
          {theme === "dark" ? "🌙" : "☀️"}
        </button>
      </nav>

      {/* ROUTE TO PAGES */}
      {activePage === "home" && <HomePage movies={movies} />}
      {activePage === "genre" && <GenrePage movies={movies} />}
      {activePage === "release" && <ReleasePage movies={movies} />}
      {activePage === "login" && <LoginPage />}
    </div>
  );
}

export default App;
