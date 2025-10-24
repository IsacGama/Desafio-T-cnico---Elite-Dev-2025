import { jest } from "@jest/globals";
import { MovieController } from "../src/controllers/movie.controller.js";

// Mock do tmdbService
const mockTmdbService = {
  searchMovies: jest.fn(),
  getMovieDetails: jest.fn(),
};

jest.unstable_mockModule("../src/services/tmdb.service.js", () => ({
  tmdbService: mockTmdbService,
}));

describe("MovieController", () => {
  let req, res;

  beforeEach(() => {
    req = {
      query: {},
      params: {},
    };
    res = {
      json: jest.fn().mockReturnThis(),
      status: jest.fn().mockReturnThis(),
    };
    jest.clearAllMocks();
  });

  describe("search", () => {
    it("deve retornar erro 400 se query não for fornecida", async () => {
      await MovieController.search(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({ error: "Query não informada" });
    });

    it("deve retornar lista de filmes quando query for fornecida", async () => {
      const mockMovies = [
        {
          id: 550,
          title: "Fight Club",
          overview: "A ticking-time-bomb...",
          poster_path: "/path.jpg",
          vote_average: 8.8,
        },
      ];

      req.query.q = "Fight Club";
      mockTmdbService.searchMovies.mockResolvedValue(mockMovies);

      await MovieController.search(req, res);

      expect(mockTmdbService.searchMovies).toHaveBeenCalledWith("Fight Club");
      expect(res.json).toHaveBeenCalledWith(mockMovies);
    });

    it("deve retornar erro 500 em caso de falha na API do TMDb", async () => {
      req.query.q = "test";
      mockTmdbService.searchMovies.mockRejectedValue(new Error("API Error"));

      await MovieController.search(req, res);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({ error: "Erro ao buscar filmes" });
    });
  });

  describe("details", () => {
    it("deve retornar detalhes do filme", async () => {
      const mockMovie = {
        id: 550,
        title: "Fight Club",
        overview: "A ticking-time-bomb...",
        poster_path: "/path.jpg",
        vote_average: 8.8,
        release_date: "1999-10-15",
      };

      req.params.id = "550";
      mockTmdbService.getMovieDetails.mockResolvedValue(mockMovie);

      await MovieController.details(req, res);

      expect(mockTmdbService.getMovieDetails).toHaveBeenCalledWith("550");
      expect(res.json).toHaveBeenCalledWith(mockMovie);
    });

    it("deve retornar erro 404 se filme não for encontrado", async () => {
      req.params.id = "999999";
      mockTmdbService.getMovieDetails.mockRejectedValue(new Error("Not Found"));

      await MovieController.details(req, res);

      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({ error: "Filme não encontrado" });
    });
  });
});
