import { useEffect, useState } from "react";
import { fetchMovies } from "../services/api";
import MovieCard from "../components/MovieCard";

const Home = ({ query }) => {
  const [movies, setMovies] = useState([]);

  const loadMovies = async (query = "") => {
    const data = await fetchMovies(query);
    setMovies(data);
  };

  useEffect(() => {
    loadMovies(query);
  }, [query]);

  return (
    <div className="container">
      {/* HERO SECTION */}
      <div className="hero">
        <h1>🎬 Discover Movies</h1>
        <p>Search, explore, and save your favorites</p>
      </div>

      {/* MOVIE GRID */}
      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default Home;