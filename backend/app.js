import express from "express";
import cors from "cors";

import medicineRoutes from "./routes/medicineRoutes.js";
import authRoutes from "./routes/authRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to MediTrack API"
  });
});

app.use("/api/medicines", medicineRoutes);

app.use("/api/auth", authRoutes);

export default app;