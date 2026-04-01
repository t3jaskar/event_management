const express = require("express");
const router = express.Router();

const {
  createEvent,
  getEvents,
  updateEvent,
  deleteEvent,
  searchEvents,
} = require("../controllers/event_controller");

const authMiddleware = require("../middlewares/auth_middlewares");

// Protected routes
router.post("/create", authMiddleware, createEvent);
router.get("/", authMiddleware, getEvents);
router.put("/:id", authMiddleware, updateEvent);
router.delete("/:id", authMiddleware, deleteEvent);
router.get("/search", searchEvents);

module.exports = router;