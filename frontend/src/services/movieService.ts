import { api } from "./api";

export const movieService = {
  async search(query: string) {
    const res = await api.get(`/movies/search?q=${encodeURIComponent(query)}`);
    return res.data;
  },

  async details(id: string) {
    const res = await api.get(`/movies/${id}`);
    return res.data;
  },
};
