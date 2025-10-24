import { useQuery } from "react-query";
import { api } from "../services/api";
import type { Movie } from "../types/Movie";

export function useSearchMovies(query: string) {
  return useQuery<Movie[]>(["movies", query], async () => {
    const { data } = await api.get(`/movies/search?q=${query}`);
    return data as Movie[];
  }, {
    enabled: !!query,
  });
}
