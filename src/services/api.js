import axios from "axios";

const API_KEY = "ab814564199e66682d0ef87003de6110";
const BASE_URL = "https://api.themoviedb.org/3";

export const fetchMovies = async (query) => {
  const url = query
    ? `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`
    : `${BASE_URL}/movie/popular?api_key=${API_KEY}`;

  const res = await axios.get(url);
  return res.data.results;
};
export const fetchMovieDetails = async (id) => {
  const res = await axios.get(
    `${BASE_URL}/movie/${id}?api_key=${API_KEY}`
  );
  return res.data;
};
export const fetchTrailer = async (id) => {
  const res = await axios.get(
    `${BASE_URL}/movie/${id}/videos?api_key=${API_KEY}`
  );
  return res.data.results;
};