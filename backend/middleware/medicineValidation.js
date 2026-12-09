export const validateMedicine = (req, res, next) => {
  const {
    medicineName,
    category,
    batchNumber,
    manufacturer,
    quantity,
    price,
    expiryDate
  } = req.body;

  // 1. Medicine name validation
  if (!medicineName || medicineName.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "Medicine name is required"
    });
  }

  // 2. Medicine name format validation
  const medicineNamePattern = /^[A-Za-z0-9\s-]+$/;

  if (!medicineNamePattern.test(medicineName.trim())) {
    return res.status(400).json({
      success: false,
      message:
        "Medicine name can contain only letters, numbers, spaces, and hyphens"
    });
  }

  // 3. Category validation
  if (!category || category.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "Category is required"
    });
  }

  // 4. Batch number validation
  if (!batchNumber || batchNumber.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "Batch number is required"
    });
  }

  // 5. Manufacturer validation
  if (!manufacturer || manufacturer.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "Manufacturer is required"
    });
  }

  // 6. Quantity validation
  if (
    quantity === undefined ||
    quantity === null ||
    typeof quantity !== "number" ||
    quantity < 0
  ) {
    return res.status(400).json({
      success: false,
      message: "Quantity must be a valid non-negative number"
    });
  }

  // 7. Price validation
  if (
    price === undefined ||
    price === null ||
    typeof price !== "number" ||
    price < 0
  ) {
    return res.status(400).json({
      success: false,
      message: "Price must be a valid non-negative number"
    });
  }

  // 8. Expiry date validation
  if (!expiryDate) {
    return res.status(400).json({
      success: false,
      message: "Expiry date is required"
    });
  }

  const expiry = new Date(expiryDate);
  const today = new Date();

  // 9. Check invalid expiry date
  if (isNaN(expiry.getTime())) {
    return res.status(400).json({
      success: false,
      message: "Please provide a valid expiry date"
    });
  }

  // 10. Expired medicine validation
  if (expiry <= today) {
    return res.status(400).json({
      success: false,
      message: "Expired medicines cannot be added"
    });
  }

  // All validations passed
  next();
};