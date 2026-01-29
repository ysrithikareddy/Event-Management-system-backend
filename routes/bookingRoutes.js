import express from "express";
import {
  bookEvent,
  getMyBookings,
  getAllBookings,
} from "../controllers/bookingController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";

const router = express.Router();

// User routes
router.post("/:eventId", protect, bookEvent);
router.get("/my", protect, getMyBookings);

// Admin route
router.get("/", protect, authorize("admin"), getAllBookings);

export default router;
