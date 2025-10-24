import { api } from "./api";

const USER_ID = "isacgama";

export const favoriteService = {
  async list() {
    const res = await api.get(`/favorites?userId=${USER_ID}`);
    return res.data;
  },

  async add(movie: {
    movieId: number;
    title: string;
    poster_path: string;
    rating: number;
  }) {
    const res = await api.post("/favorites", {
      userId: USER_ID,
      movieId: movie.movieId,
      title: movie.title,
      posterPath: movie.poster_path, // Mapeia snake_case para camelCase
      rating: movie.rating,
    });
    return res.data;
  },

  async remove(id: number) {
    await api.delete(`/favorites/${id}`);
  },

  async share() {
    const res = await api.post("/favorites/share", { userId: USER_ID });
    return res.data;
  },
};
