import "dotenv/config";
import express from "express";
import cors from "cors";
import movieRoutes from "./routes/movies.routes.js";
import favoriteRoutes from "./routes/favorites.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/movies", movieRoutes);
app.use("/api/favorites", favoriteRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`)
);
