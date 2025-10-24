import { Router } from "express";
import { MovieController } from "../controllers/movie.controller.js";

const router = Router();

router.get("/search", MovieController.search);
router.get("/:id", MovieController.details);

export default router;
