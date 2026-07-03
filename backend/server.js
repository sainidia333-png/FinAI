require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const transactionRoutes = require("./routes/transactionRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const goalRoutes = require("./routes/goalRoutes");
const habitRoutes = require("./routes/habitRoutes");
const budgetRoutes = require("./routes/budgetRoutes");
console.log("Loading insight routes...");
const insightRoutes = require("./routes/insightRoutes");
console.log(insightRoutes);
const receiptRoutes = require("./routes/receiptRoutes");

const chatRoutes = require("./routes/chatRoutes");
const cors = require("cors");

const app = express();

app.use(
  cors({
        origin: [
      "http://localhost:5173",
      "https://fin-ai-gamma-nine.vercel.app",
    ],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],

  })
);

app.use(express.json());

app.use("/uploads", express.static("uploads"));

app.use("/api/auth", authRoutes);
app.use("/api/transactions", transactionRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/goals", goalRoutes);

app.use("/api/habits", habitRoutes);

console.log("Budget routes loaded");

app.use("/api/budget", budgetRoutes);
app.use("/api/insights", insightRoutes);
app.use("/api/receipts", receiptRoutes);
app.use("/api/chat", chatRoutes);
// Connect Database
connectDB();

app.get("/", (req, res) => {
  res.send("FinAI Backend Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server Running on Port ${PORT}`);
});