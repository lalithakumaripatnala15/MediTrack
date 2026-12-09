import { validateMedicine } from "../middleware/medicineValidation.js";
import express from "express";
import {
  getMedicines,
  getMedicineByIdController,
  createMedicine,
  updateMedicineController,
  deleteMedicineController,
  searchMedicinesController,
  getMedicineStatisticsController
} from "../controllers/medicineController.js";

const router = express.Router();

router.get("/", getMedicines);

router.get("/search", searchMedicinesController);

router.get("/statistics", getMedicineStatisticsController);

router.get("/:id", getMedicineByIdController);

router.post("/", validateMedicine, createMedicine);

router.put("/:id", updateMedicineController);

router.delete("/:id", deleteMedicineController);

export default router;