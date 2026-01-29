import express from "express";
import {
  createEvent,
  getEvents,
  updateEvent,
  deleteEvent,
  saveEvent,
  deleteCompletedEvents,
} from "../controllers/eventController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/", getEvents);
router.post("/", protect, createEvent);
router.put("/:id", protect, updateEvent);
router.delete("/:id", protect, authorize("admin"), deleteEvent);
router.post("/save/:id", protect, saveEvent);
router.delete(
  "/completed/delete",
  protect,
  authorize("admin"),
  deleteCompletedEvents
);

export default router;
