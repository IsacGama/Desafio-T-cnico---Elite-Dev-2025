import { jest } from "@jest/globals";
import { FavoriteController } from "../src/controllers/favorite.controller.js";

// Mock do Prisma
const mockPrisma = {
  favorite: {
    findMany: jest.fn(),
    create: jest.fn(),
    delete: jest.fn(),
  },
  share: {
    create: jest.fn(),
    findUnique: jest.fn(),
  },
};

// Mock do módulo prisma/client
jest.unstable_mockModule("../src/prisma/client.js", () => ({
  prisma: mockPrisma,
}));

describe("FavoriteController", () => {
  let req, res;

  beforeEach(() => {
    req = {
      query: {},
      body: {},
      params: {},
    };
    res = {
      json: jest.fn().mockReturnThis(),
      status: jest.fn().mockReturnThis(),
    };
    jest.clearAllMocks();
  });

  describe("list", () => {
    it("deve retornar erro 400 se userId não for fornecido", async () => {
      await FavoriteController.list(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({ error: "userId obrigatório" });
    });

    it("deve retornar lista de favoritos quando userId for fornecido", async () => {
      const mockFavorites = [
        { id: 1, userId: "123", movieId: 550, title: "Fight Club" },
        { id: 2, userId: "123", movieId: 680, title: "Pulp Fiction" },
      ];

      req.query.userId = "123";
      mockPrisma.favorite.findMany.mockResolvedValue(mockFavorites);

      await FavoriteController.list(req, res);

      expect(mockPrisma.favorite.findMany).toHaveBeenCalledWith({
        where: { userId: "123" },
      });
      expect(res.json).toHaveBeenCalledWith(mockFavorites);
    });
  });

  describe("add", () => {
    it("deve retornar erro 400 se campos obrigatórios não forem fornecidos", async () => {
      req.body = { userId: "123" };

      await FavoriteController.add(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        error: "Campos obrigatórios faltando",
      });
    });

    it("deve adicionar um favorito com sucesso", async () => {
      const favoriteData = {
        userId: "123",
        movieId: 550,
        title: "Fight Club",
        posterPath: "/path.jpg",
        rating: 8.8,
      };

      const mockCreatedFavorite = { id: 1, ...favoriteData };

      req.body = favoriteData;
      mockPrisma.favorite.create.mockResolvedValue(mockCreatedFavorite);

      await FavoriteController.add(req, res);

      expect(mockPrisma.favorite.create).toHaveBeenCalledWith({
        data: favoriteData,
      });
      expect(res.json).toHaveBeenCalledWith(mockCreatedFavorite);
    });
  });

  describe("remove", () => {
    it("deve remover um favorito com sucesso", async () => {
      req.params.id = "1";
      mockPrisma.favorite.delete.mockResolvedValue({});

      await FavoriteController.remove(req, res);

      expect(mockPrisma.favorite.delete).toHaveBeenCalledWith({
        where: { id: 1 },
      });
      expect(res.json).toHaveBeenCalledWith({
        message: "Removido com sucesso",
      });
    });
  });

  describe("share", () => {
    it("deve criar um link de compartilhamento", async () => {
      const mockFavorites = [
        { id: 1, userId: "123", movieId: 550 },
        { id: 2, userId: "123", movieId: 680 },
      ];

      req.body.userId = "123";
      mockPrisma.favorite.findMany.mockResolvedValue(mockFavorites);
      mockPrisma.share.create.mockResolvedValue({
        id: 1,
        userId: "123",
        token: "mock-token",
        movieIds: [550, 680],
      });

      await FavoriteController.share(req, res);

      expect(mockPrisma.favorite.findMany).toHaveBeenCalledWith({
        where: { userId: "123" },
      });
      expect(mockPrisma.share.create).toHaveBeenCalled();
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          link: expect.stringContaining("/share/"),
        })
      );
    });
  });

  describe("getShared", () => {
    it("deve retornar erro 404 se token não for encontrado", async () => {
      req.params.token = "invalid-token";
      mockPrisma.share.findUnique.mockResolvedValue(null);

      await FavoriteController.getShared(req, res);

      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({ error: "Link inválido" });
    });

    it("deve retornar dados compartilhados se token for válido", async () => {
      const mockShare = {
        id: 1,
        userId: "123",
        token: "valid-token",
        movieIds: [550, 680],
      };

      req.params.token = "valid-token";
      mockPrisma.share.findUnique.mockResolvedValue(mockShare);

      await FavoriteController.getShared(req, res);

      expect(mockPrisma.share.findUnique).toHaveBeenCalledWith({
        where: { token: "valid-token" },
      });
      expect(res.json).toHaveBeenCalledWith(mockShare);
    });
  });
});
