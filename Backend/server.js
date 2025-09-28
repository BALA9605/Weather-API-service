import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";
import { apiLimiter } from "./utils/rateLimit.js";
import weatherRoutes from "./Router/weather.js";
import locationRoutes from "./Router/locations.js";
import healthRoutes from "./Router/health.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: "http://localhost:5173" })); 
app.use(morgan("dev"));
app.use(express.json());

app.use("/weather", apiLimiter, weatherRoutes);
app.use("/locations", apiLimiter, locationRoutes);
app.use("/health", healthRoutes);

app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
