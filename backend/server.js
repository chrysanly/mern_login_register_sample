import express from "express";
import env from "dotenv";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/auth.js";
env.config();

const PORT = process.env.PORT || 5000;
const app = express();

app.use(express.json());

app.use("/api", authRoutes);

connectDB();

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
