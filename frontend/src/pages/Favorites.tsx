import { useEffect, useState } from "react";
import { favoriteService } from "../services/favoriteService";
import type { FavoriteMovie } from "../types/Movie";
import MovieCard from "../components/MovieCard";

export default function Favorites() {
  const [favorites, setFavorites] = useState<FavoriteMovie[]>([]);
  const [loading, setLoading] = useState(true);

  const loadFavorites = async () => {
    try {
      setLoading(true);
      const data = await favoriteService.list();
      setFavorites(data);
    } catch (error) {
      console.error("Erro ao carregar favoritos:", error);
    } finally {
      setLoading(false);
    }
  };

  const removeFavorite = async (id: number) => {
    try {
      await favoriteService.remove(id);
      setFavorites(favorites.filter(fav => fav.id !== id));
    } catch (error) {
      console.error("Erro ao remover favorito:", error);
    }
  };

  useEffect(() => {
    loadFavorites();
  }, []);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-red-500"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h2 className="text-4xl font-bold text-gray-800 mb-2">❤️ Meus Favoritos</h2>
        <p className="text-gray-600">
          {favorites.length === 0 
            ? "Você ainda não tem filmes favoritos" 
            : `Você tem ${favorites.length} ${favorites.length === 1 ? 'filme favorito' : 'filmes favoritos'}`
          }
        </p>
      </div>

      {favorites.length === 0 ? (
        <div className="text-center py-20">
          <svg className="w-24 h-24 mx-auto text-gray-300 mb-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
          </svg>
          <p className="text-gray-500 text-lg mb-2">Nenhum favorito ainda...</p>
          <p className="text-gray-400">Comece adicionando filmes à sua lista de favoritos!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {favorites.map((fav) => (
            <div key={fav.id} className="relative group">
              <MovieCard
                movie={{
                  id: fav.movieId,
                  title: fav.title,
                  poster_path: fav.posterPath,
                  vote_average: fav.rating,
                }}
                onFavorite={() => removeFavorite(fav.id)}
                isFavorite={true}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
