import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./db.js";
import chatRoutes from "./routes/chat.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// Connect DB
connectDB();

// Routes
app.use("/api/chat", chatRoutes);


app.get("/", (req, res) => {
  res.send("QuickGPT backend running 🚀");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));