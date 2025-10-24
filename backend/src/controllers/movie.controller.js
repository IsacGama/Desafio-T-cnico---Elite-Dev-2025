import { tmdbService } from "../services/tmdb.service.js";

export class MovieController {
  static async search(req, res) {
    const { q } = req.query;
    if (!q) return res.status(400).json({ error: "Query não informada" });

    try {
      const movies = await tmdbService.searchMovies(q);
      res.json(movies);
    } catch (error) {
      res.status(500).json({ error: "Erro ao buscar filmes" });
    }
  }

  static async details(req, res) {
    const { id } = req.params;
    try {
      const movie = await tmdbService.getMovieDetails(id);
      res.json(movie);
    } catch {
      res.status(404).json({ error: "Filme não encontrado" });
    }
  }
}
