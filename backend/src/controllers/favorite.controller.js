import { prisma } from "../prisma/client.js";
import { randomUUID } from "crypto";

export class FavoriteController {
  static async list(req, res) {
    const { userId } = req.query;
    if (!userId) return res.status(400).json({ error: "userId obrigatório" });

    const favorites = await prisma.favorite.findMany({
      where: { userId: String(userId) },
    });
    res.json(favorites);
  }

  static async add(req, res) {
    const { userId, movieId, title, posterPath, rating } = req.body;

    if (!userId || !movieId)
      return res.status(400).json({ error: "Campos obrigatórios faltando" });

    const fav = await prisma.favorite.create({
      data: { userId, movieId, title, posterPath, rating },
    });

    res.json(fav);
  }

  static async remove(req, res) {
    const { id } = req.params;
    await prisma.favorite.delete({ where: { id: Number(id) } });
    res.json({ message: "Removido com sucesso" });
  }

  static async share(req, res) {
    const { userId } = req.body;
    const favorites = await prisma.favorite.findMany({ where: { userId } });
    const token = randomUUID();

    await prisma.share.create({
      data: { userId, token, movieIds: favorites.map((f) => f.movieId) },
    });

    res.json({ link: `/share/${token}` });
  }

  static async getShared(req, res) {
    const { token } = req.params;
    const share = await prisma.share.findUnique({ where: { token } });
    if (!share) return res.status(404).json({ error: "Link inválido" });
    res.json(share);
  }
}
