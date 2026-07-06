import express from "express";
import protect from "../middleware/authMiddleware.js";
import admin from "../middleware/adminMiddleware.js";

import {
  placeOrder,
  getOrders,
  getAllOrders,
  updateOrderStatus,
} from "../controllers/orderController.js";

const router = express.Router();

// User
router.post("/", protect, placeOrder);
router.get("/", protect, getOrders);

// Admin
router.get("/all", protect, admin, getAllOrders);
router.put("/:id", protect, admin, updateOrderStatus);

export default router;