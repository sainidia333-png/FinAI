const express = require("express");

const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
  createGoal,
  getGoals,
} = require("../controllers/goalController");

router.post("/", protect, createGoal);

router.get("/", protect, getGoals);

module.exports = router;