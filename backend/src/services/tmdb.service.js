import axios from "axios";

const api = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  params: { api_key: process.env.TMDB_API_KEY, language: "pt-BR" },
});

export const tmdbService = {
  async searchMovies(query) {
    const { data } = await api.get("/search/movie", { params: { query } });
    return data.results;
  },

  async getMovieDetails(id) {
    const { data } = await api.get(`/movie/${id}`);
    return data;
  },
};
