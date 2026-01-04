import { NavLink } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

const Navbar = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="navbar">
      <div className="navbar-brand">🎬 MovieHub</div>
      
      <div className="nav-links">
        <NavLink to="/" className="nav-link">All Movies</NavLink>
        <NavLink to="/genres" className="nav-link">Genres</NavLink>
        <NavLink to="/release-dates" className="nav-link">Release Dates</NavLink>
        <button onClick={toggleTheme} className="theme-toggle" title="Toggle Theme">
          {isDark ? '☀️' : '🌙'}
        </button>
      </div>
    </div>
  );
};
// In the nav-links section, add:
<NavLink to="/login" className="nav-link">
  🔐 Login
</NavLink>


export default Navbar;
