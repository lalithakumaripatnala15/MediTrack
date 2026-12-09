import { readFile, writeFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const medicinesFilePath = path.join(
  __dirname,
  "../data/medicines.json"
);

// =========================================
// HELPER: READ MEDICINES
// =========================================

export const getAllMedicines = async () => {
  const data = await readFile(
    medicinesFilePath,
    "utf-8"
  );

  return JSON.parse(data);
};

// =========================================
// GET MEDICINE BY ID
// =========================================

export const getMedicineById = async (id) => {
  const medicines = await getAllMedicines();

  const medicine = medicines.find(
    (medicine) =>
      medicine.id === Number(id)
  );

  return medicine;
};

// =========================================
// ADD MEDICINE
// =========================================

export const addMedicine = async (
  medicineData
) => {
  const medicines =
    await getAllMedicines();

  // =====================================
  // CLEAN INPUT
  // =====================================

  const medicineName =
    medicineData.medicineName
      ?.trim();

  const category =
    medicineData.category
      ?.trim();

  const batchNumber =
    medicineData.batchNumber
      ?.trim();

  const manufacturer =
    medicineData.manufacturer
      ?.trim();

  const quantity =
    Number(medicineData.quantity);

  const price =
    Number(medicineData.price);

  const expiryDate =
    medicineData.expiryDate;

  // =====================================
  // REQUIRED FIELD VALIDATION
  // =====================================

  if (
    !medicineName ||
    !category ||
    !batchNumber ||
    !manufacturer ||
    !expiryDate
  ) {
    throw new Error(
      "All medicine fields are required"
    );
  }

  // =====================================
  // MEDICINE NAME VALIDATION
  // =====================================

  const medicineNamePattern =
    /[A-Za-z]/;

  if (
    !medicineNamePattern.test(
      medicineName
    )
  ) {
    throw new Error(
      "Medicine name must contain at least one letter"
    );
  }

  // =====================================
  // QUANTITY VALIDATION
  // =====================================

  if (
    Number.isNaN(quantity) ||
    quantity < 0
  ) {
    throw new Error(
      "Quantity cannot be negative"
    );
  }

  // =====================================
  // PRICE VALIDATION
  // =====================================

  if (
    Number.isNaN(price) ||
    price < 0
  ) {
    throw new Error(
      "Price cannot be negative"
    );
  }

  // =====================================
  // EXPIRY DATE VALIDATION
  // =====================================

  const today = new Date();

  today.setHours(
    0,
    0,
    0,
    0
  );

  const expiry =
    new Date(expiryDate);

  expiry.setHours(
    0,
    0,
    0,
    0
  );

  if (
    Number.isNaN(
      expiry.getTime()
    )
  ) {
    throw new Error(
      "Invalid expiry date"
    );
  }

  if (expiry < today) {
    throw new Error(
      "Expired medicines cannot be added to inventory"
    );
  }

  // =====================================
  // DUPLICATE VALIDATION
  // Same Medicine + Same Batch
  // =====================================

  const duplicateMedicine =
    medicines.find(
      (medicine) =>
        medicine.medicineName
          .toLowerCase()
          .trim() ===
          medicineName
            .toLowerCase()
            .trim() &&
        medicine.batchNumber
          .toLowerCase()
          .trim() ===
          batchNumber
            .toLowerCase()
            .trim()
    );

  if (duplicateMedicine) {
    throw new Error(
      "Medicine with the same batch number already exists"
    );
  }

  // =====================================
  // GENERATE UNIQUE ID
  // =====================================

  const newId =
    medicines.length > 0
      ? Math.max(
          ...medicines.map(
            (medicine) =>
              Number(medicine.id)
          )
        ) + 1
      : 1;

  // =====================================
  // CREATE NEW MEDICINE
  // =====================================

  const newMedicine = {
    id: newId,
    medicineName,
    category,
    batchNumber,
    manufacturer,
    quantity,
    price,
    expiryDate
  };

  // =====================================
  // SAVE MEDICINE
  // =====================================

  medicines.push(
    newMedicine
  );

  await writeFile(
    medicinesFilePath,
    JSON.stringify(
      medicines,
      null,
      2
    )
  );

  return newMedicine;
};

// =========================================
// UPDATE MEDICINE
// =========================================

export const updateMedicine = async (
  id,
  medicineData
) => {
  const medicines =
    await getAllMedicines();

  const medicineIndex =
    medicines.findIndex(
      (medicine) =>
        medicine.id === Number(id)
    );

  if (
    medicineIndex === -1
  ) {
    return null;
  }

  // =====================================
  // CLEAN INPUT
  // =====================================

  const medicineName =
    medicineData.medicineName
      ?.trim();

  const category =
    medicineData.category
      ?.trim();

  const batchNumber =
    medicineData.batchNumber
      ?.trim();

  const manufacturer =
    medicineData.manufacturer
      ?.trim();

  const quantity =
    Number(medicineData.quantity);

  const price =
    Number(medicineData.price);

  const expiryDate =
    medicineData.expiryDate;

  // =====================================
  // REQUIRED FIELD VALIDATION
  // =====================================

  if (
    !medicineName ||
    !category ||
    !batchNumber ||
    !manufacturer ||
    !expiryDate
  ) {
    throw new Error(
      "All medicine fields are required"
    );
  }

  // =====================================
  // MEDICINE NAME VALIDATION
  // =====================================

  if (
    !/[A-Za-z]/.test(
      medicineName
    )
  ) {
    throw new Error(
      "Medicine name must contain at least one letter"
    );
  }

  // =====================================
  // QUANTITY VALIDATION
  // =====================================

  if (
    Number.isNaN(quantity) ||
    quantity < 0
  ) {
    throw new Error(
      "Quantity cannot be negative"
    );
  }

  // =====================================
  // PRICE VALIDATION
  // =====================================

  if (
    Number.isNaN(price) ||
    price < 0
  ) {
    throw new Error(
      "Price cannot be negative"
    );
  }

  // =====================================
  // EXPIRY VALIDATION
  // =====================================

  const today = new Date();

  today.setHours(
    0,
    0,
    0,
    0
  );

  const expiry =
    new Date(expiryDate);

  expiry.setHours(
    0,
    0,
    0,
    0
  );

  if (
    Number.isNaN(
      expiry.getTime()
    )
  ) {
    throw new Error(
      "Invalid expiry date"
    );
  }

  if (expiry < today) {
    throw new Error(
      "Expired medicines cannot be added to inventory"
    );
  }

  // =====================================
  // DUPLICATE VALIDATION
  // Exclude the medicine currently editing
  // =====================================

  const duplicateMedicine =
    medicines.find(
      (medicine) =>
        medicine.id !== Number(id) &&
        medicine.medicineName
          .toLowerCase()
          .trim() ===
          medicineName
            .toLowerCase()
            .trim() &&
        medicine.batchNumber
          .toLowerCase()
          .trim() ===
          batchNumber
            .toLowerCase()
            .trim()
    );

  if (duplicateMedicine) {
    throw new Error(
      "Medicine with the same batch number already exists"
    );
  }

  // =====================================
  // UPDATE MEDICINE
  // =====================================

  const updatedMedicine = {
    ...medicines[
      medicineIndex
    ],
    medicineName,
    category,
    batchNumber,
    manufacturer,
    quantity,
    price,
    expiryDate,
    id: medicines[
      medicineIndex
    ].id
  };

  medicines[
    medicineIndex
  ] = updatedMedicine;

  // =====================================
  // SAVE UPDATED MEDICINE
  // =====================================

  await writeFile(
    medicinesFilePath,
    JSON.stringify(
      medicines,
      null,
      2
    )
  );

  return updatedMedicine;
};

// =========================================
// DELETE MEDICINE
// =========================================

export const deleteMedicine = async (
  id
) => {
  const medicines =
    await getAllMedicines();

  const medicineIndex =
    medicines.findIndex(
      (medicine) =>
        medicine.id === Number(id)
    );

  if (
    medicineIndex === -1
  ) {
    return null;
  }

  const deletedMedicine =
    medicines[
      medicineIndex
    ];

  medicines.splice(
    medicineIndex,
    1
  );

  await writeFile(
    medicinesFilePath,
    JSON.stringify(
      medicines,
      null,
      2
    )
  );

  return deletedMedicine;
};

// =========================================
// SEARCH MEDICINES
// =========================================

export const searchMedicines = async (
  name
) => {
  const medicines =
    await getAllMedicines();

  const searchTerm =
    name
      .toLowerCase()
      .trim();

  const results =
    medicines.filter(
      (medicine) =>
        medicine.medicineName
          .toLowerCase()
          .includes(
            searchTerm
          )
    );

  return results;
};

// =========================================
// MEDICINE STATISTICS
// =========================================

export const getMedicineStatistics =
  async () => {
    const medicines =
      await getAllMedicines();

    const totalMedicines =
      medicines.length;

    const totalStock =
      medicines.reduce(
        (total, medicine) =>
          total +
          Number(
            medicine.quantity || 0
          ),
        0
      );

    const lowStockMedicines =
      medicines.filter(
        (medicine) => {
          const quantity =
            Number(
              medicine.quantity || 0
            );

          return (
            quantity > 0 &&
            quantity <= 10
          );
        }
      ).length;

    const outOfStockMedicines =
      medicines.filter(
        (medicine) =>
          Number(
            medicine.quantity || 0
          ) === 0
      ).length;

    // =====================================
    // DATE CALCULATION
    // =====================================

    const today = new Date();

    today.setHours(
      0,
      0,
      0,
      0
    );

    const next30Days =
      new Date(today);

    next30Days.setDate(
      next30Days.getDate() +
        30
    );

    // =====================================
    // EXPIRED
    // =====================================

    const expiredMedicines =
      medicines.filter(
        (medicine) => {
          const expiryDate =
            new Date(
              medicine.expiryDate
            );

          expiryDate.setHours(
            0,
            0,
            0,
            0
          );

          return (
            expiryDate < today
          );
        }
      ).length;

    // =====================================
    // EXPIRING SOON
    // =====================================

    const expiringSoonMedicines =
      medicines.filter(
        (medicine) => {
          const expiryDate =
            new Date(
              medicine.expiryDate
            );

          expiryDate.setHours(
            0,
            0,
            0,
            0
          );

          return (
            expiryDate >= today &&
            expiryDate <=
              next30Days
          );
        }
      ).length;

    // =====================================
    // VALID
    // =====================================

    const validMedicines =
      medicines.filter(
        (medicine) => {
          const expiryDate =
            new Date(
              medicine.expiryDate
            );

          expiryDate.setHours(
            0,
            0,
            0,
            0
          );

          return (
            expiryDate >
            next30Days
          );
        }
      ).length;

    return {
      totalMedicines,
      totalStock,
      lowStockMedicines,
      outOfStockMedicines,
      expiredMedicines,
      expiringSoonMedicines,
      validMedicines
    };
  };