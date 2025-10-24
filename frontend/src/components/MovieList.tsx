import type { Movie } from "../types/Movie";
import MovieCard from "./MovieCard";

interface MovieListProps {
  movies: Movie[];
  favorites: number[];
  onFavorite: (movie: Movie) => void;
}

export default function MovieList({ movies, favorites, onFavorite }: MovieListProps) {
  if (movies.length === 0) {
    return (
      <div className="text-center py-20">
        <svg className="w-24 h-24 mx-auto text-gray-300 mb-4" fill="currentColor" viewBox="0 0 20 20">
          <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
        </svg>
        <p className="text-gray-500 text-lg">Busque por filmes para começar!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {movies.map((movie) => {
        const isFavorite = favorites.includes(movie.id);
        return (
          <div key={movie.id} className="relative group">
            <MovieCard 
              movie={movie} 
              onFavorite={onFavorite}
              isFavorite={isFavorite}
            />
            <button
              onClick={() => onFavorite(movie)}
              className={`absolute top-4 right-4 p-2 rounded-full shadow-lg backdrop-blur-sm transition-all duration-200 transform hover:scale-110 active:scale-95 ${
                isFavorite 
                  ? "bg-red-500 bg-opacity-90 text-white" 
                  : "bg-white bg-opacity-90 text-gray-600 hover:bg-gray-100"
              }`}
              title={isFavorite ? "Remover dos favoritos" : "Adicionar aos favoritos"}
            >
              <span className="text-2xl">{isFavorite ? "❤️" : "🤍"}</span>
            </button>
          </div>
        );
      })}
    </div>
  );
}
