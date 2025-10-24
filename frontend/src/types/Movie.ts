export interface Movie {
  id: number;
  title: string;
  poster_path: string | null;
  vote_average: number;
  overview?: string;
  release_date?: string;
}

export interface FavoriteMovie {
  id: number;
  movieId: number;
  title: string;
  posterPath: string | null; // API retorna camelCase
  rating: number;
  userId: string;
  createdAt?: string;
}
