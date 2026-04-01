const express = require("express");
const router = express.Router();

const { registerEvent, getMyRegistrations } = require("../controllers/registration_controller");
const authMiddleware = require("../middlewares/auth_middlewares");

router.post("/", authMiddleware, registerEvent);
router.get("/my", authMiddleware, getMyRegistrations);

module.exports = router;