import type { Movie } from "../types/Movie";

interface MovieCardProps {
  movie: Movie;
  onFavorite?: (movie: Movie) => void;
  isFavorite?: boolean;
}

export default function MovieCard({ movie, onFavorite, isFavorite }: MovieCardProps) {
  return (
    <div className="bg-white shadow-lg rounded-2xl overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl">
      <div className="relative">
        {movie.poster_path ? (
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            className="w-full h-80 object-cover"
          />
        ) : (
          <div className="w-full h-80 bg-linear-to-br from-gray-300 to-gray-400 flex items-center justify-center text-gray-600">
            <div className="text-center">
              <svg className="w-16 h-16 mx-auto mb-2 opacity-50" fill="currentColor" viewBox="0 0 20 20">
                <path d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" />
              </svg>
              <p className="text-sm">Sem imagem</p>
            </div>
          </div>
        )}
        <div className="absolute top-2 left-2 bg-black bg-opacity-70 text-yellow-400 px-2 py-1 rounded-lg flex items-center gap-1 text-sm font-bold">
          ⭐ {movie.vote_average?.toFixed(1) || "N/A"}
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800 line-clamp-2 min-h-14">
          {movie.title}
        </h3>
        
        {onFavorite && (
          <button
            onClick={() => onFavorite(movie)}
            className={`mt-3 w-full px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 transform active:scale-95 ${
              isFavorite 
                ? "bg-linear-to-r from-red-500 to-pink-500 text-white hover:from-red-600 hover:to-pink-600 shadow-md" 
                : "bg-linear-to-r from-blue-500 to-purple-500 text-white hover:from-blue-600 hover:to-purple-600 shadow-md"
            }`}
          >
            {isFavorite ? "💔 Remover dos Favoritos" : "💖 Adicionar aos Favoritos"}
          </button>
        )}
      </div>
    </div>
  );
}
