require("dotenv").config();

const express = require("express");
const cors = require("cors");

// DB connection
require("./config/db");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
const userRoutes = require("./routes/user_routes");
const eventRoutes = require("./routes/event_routes");
const registrationRoutes = require("./routes/registration_routes");

app.use("/api/users", userRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/registrations", registrationRoutes);

// Health check
app.get("/health", (req, res) => {
  res.send("OK");
});

// Protected test route
const authMiddleware = require("./middlewares/auth_middlewares");

app.get("/protected", authMiddleware, (req, res) => {
  res.json({
    message: "Protected route accessed",
    user: req.user,
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});