require("dotenv").config();

const express = require("express");
const cors = require("cors");

const businessRoutes = require("./routes/businessRoutes");
const chatRoutes = require("./routes/chat");

const app = express();

app.use(cors({
  origin: [
    "http://localhost:5173",
    process.env.FRONTEND_URL
  ].filter(Boolean)
}));

app.use(express.json({ limit: "16kb" }));

app.get("/", (req, res) => {
  res.send("RuralBiz AI Backend is Running!");
});

app.use("/api/business", businessRoutes);
app.use("/api/chat", chatRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});