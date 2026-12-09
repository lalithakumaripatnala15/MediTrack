import {
  getAllMedicines,
  getMedicineById,
  addMedicine,
  updateMedicine,
  deleteMedicine,
  searchMedicines,
  getMedicineStatistics
} from "../services/medicineService.js";


export const getMedicines = async (req, res) => {
  try {
    const medicines = await getAllMedicines();

    res.status(200).json({
      success: true,
      count: medicines.length,
      data: medicines
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch medicines",
      error: error.message
    });
  }
};

export const getMedicineByIdController = async (req, res) => {
  try {
    const { id } = req.params;

    const medicine = await getMedicineById(id);

    if (!medicine) {
      return res.status(404).json({
        success: false,
        message: "Medicine not found"
      });
    }

    res.status(200).json({
      success: true,
      data: medicine
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch medicine",
      error: error.message
    });
  }
};

export const createMedicine = async (req, res) => {
  try {
    const medicineData = req.body;

    const newMedicine = await addMedicine(medicineData);

    res.status(201).json({
      success: true,
      message: "Medicine added successfully",
      data: newMedicine
    });
  } catch (error) {
    // Duplicate medicine error
    if (
      error.message ===
      "Medicine with the same batch number already exists"
    ) {
      return res.status(409).json({
        success: false,
        message: error.message
      });
    }

    // Other server errors
    res.status(500).json({
      success: false,
      message: "Failed to add medicine",
      error: error.message
    });
  }
};
export const updateMedicineController = async (req, res) => {
  try {
    const { id } = req.params;
    const medicineData = req.body;

    const updatedMedicine = await updateMedicine(
      id,
      medicineData
    );

    if (!updatedMedicine) {
      return res.status(404).json({
        success: false,
        message: "Medicine not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Medicine updated successfully",
      data: updatedMedicine
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update medicine",
      error: error.message
    });
  }
};
export const deleteMedicineController = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedMedicine = await deleteMedicine(id);

    if (!deletedMedicine) {
      return res.status(404).json({
        success: false,
        message: "Medicine not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Medicine deleted successfully",
      data: deletedMedicine
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete medicine",
      error: error.message
    });
  }
};
export const searchMedicinesController = async (req, res) => {
  try {
    const { name } = req.query;

    if (!name || name.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Search name is required"
      });
    }

    const medicines = await searchMedicines(name);

    res.status(200).json({
      success: true,
      count: medicines.length,
      data: medicines
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to search medicines",
      error: error.message
    });
  }
};
export const getMedicineStatisticsController = async (req, res) => {
  try {
    const statistics = await getMedicineStatistics();

    res.status(200).json({
      success: true,
      data: statistics
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch medicine statistics",
      error: error.message
    });
  }
};