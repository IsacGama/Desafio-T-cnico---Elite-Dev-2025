import { jest } from "@jest/globals";
import axios from "axios";

// Mock do axios
jest.mock("axios");

describe("TMDb Service", () => {
  let tmdbService;
  const mockApiKey = "test-api-key";

  beforeEach(async () => {
    process.env.TMDB_API_KEY = mockApiKey;

    const mockAxiosInstance = {
      get: jest.fn(),
    };

    axios.create.mockReturnValue(mockAxiosInstance);

    // Importar o serviço após configurar os mocks
    const module = await import("../src/services/tmdb.service.js");
    tmdbService = module.tmdbService;

    jest.clearAllMocks();
  });

  describe("searchMovies", () => {
    it("deve buscar filmes com sucesso", async () => {
      const mockResponse = {
        data: {
          results: [
            {
              id: 550,
              title: "Fight Club",
              overview: "A ticking-time-bomb...",
              poster_path: "/path.jpg",
              vote_average: 8.8,
            },
          ],
        },
      };

      const mockGet = jest.fn().mockResolvedValue(mockResponse);
      const mockInstance = { get: mockGet };
      axios.create.mockReturnValue(mockInstance);

      // Re-importar para usar o novo mock
      jest.resetModules();
      const { tmdbService: service } = await import(
        "../src/services/tmdb.service.js"
      );

      const results = await service.searchMovies("Fight Club");

      expect(results).toEqual(mockResponse.data.results);
    });
  });

  describe("getMovieDetails", () => {
    it("deve buscar detalhes do filme com sucesso", async () => {
      const mockResponse = {
        data: {
          id: 550,
          title: "Fight Club",
          overview: "A ticking-time-bomb...",
          poster_path: "/path.jpg",
          vote_average: 8.8,
          release_date: "1999-10-15",
        },
      };

      const mockGet = jest.fn().mockResolvedValue(mockResponse);
      const mockInstance = { get: mockGet };
      axios.create.mockReturnValue(mockInstance);

      // Re-importar para usar o novo mock
      jest.resetModules();
      const { tmdbService: service } = await import(
        "../src/services/tmdb.service.js"
      );

      const movie = await service.getMovieDetails(550);

      expect(movie).toEqual(mockResponse.data);
    });

    it("deve lançar erro se filme não for encontrado", async () => {
      const mockGet = jest.fn().mockRejectedValue(new Error("Not Found"));
      const mockInstance = { get: mockGet };
      axios.create.mockReturnValue(mockInstance);

      // Re-importar para usar o novo mock
      jest.resetModules();
      const { tmdbService: service } = await import(
        "../src/services/tmdb.service.js"
      );

      await expect(service.getMovieDetails(999999)).rejects.toThrow();
    });
  });
});
