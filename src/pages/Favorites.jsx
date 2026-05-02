import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";

const Favorites = () => {
  const [movies, setMovies] = useState([]);

  const loadFavorites = () => {
    const fav = JSON.parse(localStorage.getItem("favorites")) || [];
    setMovies(fav);
  };
  const removeMovie = (id) => {
  let fav = JSON.parse(localStorage.getItem("favorites")) || [];
  fav = fav.filter((m) => m.id !== id);
  localStorage.setItem("favorites", JSON.stringify(fav));
  setMovies(fav);
};

  useEffect(() => {
    loadFavorites();
  }, []);

  return (
    <div>
      <h1>❤️ Favorites</h1>

      {movies.length === 0 ? (
        <p>No favorites added yet</p>
      ) : (
        <div className="movie-grid">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} onRemove={removeMovie} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;