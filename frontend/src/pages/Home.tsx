import { useEffect, useState } from "react";
import MovieList from "../components/MovieList";
import { movieService } from "../services/movieService";
import { favoriteService } from "../services/favoriteService";
import type { Movie, FavoriteMovie } from "../types/Movie";

export default function Home() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState<Movie[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadFavorites = async () => {
    try {
      const data: FavoriteMovie[] = await favoriteService.list();
      setFavorites(data.map((fav) => fav.movieId || fav.id));
    } catch (err) {
      console.error("Erro ao carregar favoritos:", err);
    }
  };

  const handleSearch = async () => {
    if (!query.trim()) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const data = await movieService.search(query);
      setMovies(Array.isArray(data) ? data : []);
    } catch (err) {
      setError("Erro ao buscar filmes. Tente novamente.");
      console.error("Erro na busca:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleFavorite = async (movie: Movie) => {
    try {
      if (favorites.includes(movie.id)) {
        const favList: FavoriteMovie[] = await favoriteService.list();
        const fav = favList.find((f) => (f.movieId || f.id) === movie.id);
        if (fav) {
          await favoriteService.remove(fav.id);
        }
      } else {
        await favoriteService.add({
          movieId: movie.id,
          title: movie.title,
          poster_path: movie.poster_path ?? "",
          rating: movie.vote_average,
        });
      }
      await loadFavorites();
    } catch (err) {
      console.error("Erro ao gerenciar favorito:", err);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  useEffect(() => {
    loadFavorites();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">🎬 Buscar Filmes</h1>
        <p className="text-gray-600">Encontre seus filmes favoritos e salve-os para assistir depois!</p>
      </div>

      <div className="flex gap-3 mb-8">
        <div className="flex-1 relative">
          <input
            type="text"
            placeholder="Digite o nome do filme..."
            className="w-full border-2 border-gray-300 p-4 rounded-xl focus:outline-none focus:border-blue-500 transition-colors shadow-sm"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={loading}
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          )}
        </div>
        <button
          onClick={handleSearch}
          disabled={loading || !query.trim()}
          className="bg-linear-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg transform hover:scale-105 active:scale-95"
        >
          {loading ? "🔍 Buscando..." : "🔍 Buscar"}
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500"></div>
        </div>
      ) : (
        <MovieList
          movies={movies}
          favorites={favorites}
          onFavorite={handleFavorite}
        />
      )}
    </div>
  );
}
