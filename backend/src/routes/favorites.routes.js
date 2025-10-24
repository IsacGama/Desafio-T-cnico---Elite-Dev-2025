import { Router } from "express";
import { FavoriteController } from "../controllers/favorite.controller.js";

const router = Router();

router.get("/", FavoriteController.list);
router.post("/", FavoriteController.add);
router.delete("/:id", FavoriteController.remove);
router.post("/share", FavoriteController.share);
router.get("/share/:token", FavoriteController.getShared);

export default router;
