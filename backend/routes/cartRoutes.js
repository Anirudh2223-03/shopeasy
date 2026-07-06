import express from "express";
import protect from "../middleware/authMiddleware.js";

import {
  addToCart,
  getCart,
  updateCart,
  removeCart,
} from "../controllers/cartController.js";

const router = express.Router();

router.post("/", protect, addToCart);

router.get("/", protect, getCart);

router.put("/:id", protect, updateCart);

router.delete("/:id", protect, removeCart);

export default router;