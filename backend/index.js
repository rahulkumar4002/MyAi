import cors from "cors";

import express from "express";

import dotenv from "dotenv";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import userRoutes from "./routes/user.route.js";
import promtRoutes from "./routes/Promt.route.js";  

dotenv.config();


const app = express();



// ✅ fallback port
const port = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);


//middlewares 
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
// ✅ Safety check
if (!MONGO_URI) {
  console.error("❌ MONGO_URI is missing in .env file");
  process.exit(1);
}
// ✅ DB CONNECTION
mongoose.connect(MONGO_URI)
  .then(() => {
    console.log("✅ Connected to MongoDB");
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
  });



//routes
app.use("/api/v1/user", userRoutes);
app.use("/api/v1/MyAi", promtRoutes);

app.listen(port, () => {
  console.log(`🚀 Server is running at http://localhost:${port}`);
});
