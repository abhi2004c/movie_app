import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const MovieCard = ({ movie, onRemove }) => {
  const navigate = useNavigate();
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    const fav = JSON.parse(localStorage.getItem("favorites")) || [];
    setIsFav(fav.some((m) => m.id === movie.id));
  }, [movie.id]);

  const toggleFavorite = (e) => {
    e.stopPropagation();

    let fav = JSON.parse(localStorage.getItem("favorites")) || [];

    if (isFav) {
      fav = fav.filter((m) => m.id !== movie.id);
      setIsFav(false);
      if (onRemove) onRemove(movie.id);
    } else {
      fav.push(movie);
      setIsFav(true);
    }

    localStorage.setItem("favorites", JSON.stringify(fav));
  };

  return (
    <div
      className="movie-card"
      onClick={() => navigate(`/movie/${movie.id}`)}
    >
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
      />

      <div className="overlay">
        <h3>{movie.title}</h3>
        <p>⭐ {movie.vote_average}</p>

        <button onClick={toggleFavorite} className="fav-btn">
          {isFav ? "💔" : "❤️"}
        </button>
      </div>
    </div>
  );
};

export default MovieCard;