import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  vote_average: number;
  release_date: string;
}

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState<Movie | null>(null);

  useEffect(() => {
    const fetchMovie = async () => {
      const res = await fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=YOUR_TMDB_API_KEY&language=pt-BR`);
      const data = await res.json();
      setMovie(data);
    };
    fetchMovie();
  }, [id]);

  if (!movie) return <p>Carregando...</p>;

  return (
    <div className="flex flex-col md:flex-row gap-6">
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
        className="w-64 rounded shadow-lg"
      />
      <div>
        <h2 className="text-3xl font-bold mb-2">{movie.title}</h2>
        <p className="text-gray-500 mb-2">⭐ {movie.vote_average} | 📅 {movie.release_date}</p>
        <p>{movie.overview}</p>
      </div>
    </div>
  );
}
