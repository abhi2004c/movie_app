import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchMovieDetails, fetchTrailer } from "../services/api";

const MovieDetails = () => {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [trailer, setTrailer] = useState(null);

  // 🎬 Fetch movie details
  useEffect(() => {
    const loadDetails = async () => {
      const data = await fetchMovieDetails(id);
      setMovie(data);
    };
    loadDetails();
  }, [id]);

  // 🎥 Fetch trailer
  useEffect(() => {
    const loadTrailer = async () => {
      const vids = await fetchTrailer(id);
      const yt = vids.find((v) => v.type === "Trailer");
      setTrailer(yt);
    };
    loadTrailer();
  }, [id]);

  if (!movie) return <h2>Loading...</h2>;

  return (
    <div className="details">
      <h1>{movie.title}</h1>

      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
      />

      <p>{movie.overview}</p>
      <p>⭐ Rating: {movie.vote_average}</p>
      <p>📅 Release: {movie.release_date}</p>

      {/* 🎥 Trailer */}
      {trailer && (
        <iframe
          width="100%"
          height="400"
          src={`https://www.youtube.com/embed/${trailer.key}`}
          title="Trailer"
          allowFullScreen
        ></iframe>
      )}
    </div>
  );
};

export default MovieDetails;