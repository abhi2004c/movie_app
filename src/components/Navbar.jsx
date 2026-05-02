import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

const Navbar = ({ onSearch }) => {
  const [query, setQuery] = useState("");
  const [dark, setDark] = useState(true);

  const handleHomeClick = () => {
    setQuery("");        // clear input UI
    onSearch("");        // clear search results
  }; 

  // load theme
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "light") {
      document.body.classList.add("light");
      setDark(false);
    }
  }, []);

  

  // debounce search
  useEffect(() => {
    const delay = setTimeout(() => {
      onSearch(query);
    }, 500);

    return () => clearTimeout(delay);
  }, [query]);

  const toggleTheme = () => {
    document.body.classList.toggle("light");
    const isLight = document.body.classList.contains("light");
    localStorage.setItem("theme", isLight ? "light" : "dark");
    setDark(!isLight);
  };

  return (
    <nav className="navbar">
      <h2 className="logo">🎬 MovieHub</h2>

      {/* 🔍 Search inside navbar */}
      <input
        className="nav-search"
        type="text"
        placeholder="Search movies..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        />

      <div className="nav-links">
        <Link to="/" onClick={() => onSearch("")}>Home</Link>
        <Link to="/favorites">Favorites ❤️</Link>

        <button className="theme-btn" onClick={toggleTheme}>
          {dark ? "🌙" : "☀️"}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;