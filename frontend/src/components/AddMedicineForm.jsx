import { useState } from "react";

const initialFormData = {
  medicineName: "",
  category: "",
  batchNumber: "",
  manufacturer: "",
  quantity: "",
  price: "",
  manufacturingDate: "",
  expiryDate: ""
};

const AddMedicineForm = ({
  onMedicineAdded,
  onCancel
}) => {
  const [formData, setFormData] =
    useState(initialFormData);

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  // =========================================
  // HANDLE INPUT CHANGE
  // =========================================

  const handleChange = (e) => {
    const {
      name,
      value
    } = e.target;

    setFormData(
      (previousData) => ({
        ...previousData,
        [name]: value
      })
    );

    // Clear previous messages
    setError("");
    setSuccess("");
  };

  // =========================================
  // VALIDATE FORM
  // =========================================

  const validateForm = () => {

    const medicineName =
      formData.medicineName.trim();

    const category =
      formData.category.trim();

    const batchNumber =
      formData.batchNumber.trim();

    const manufacturer =
      formData.manufacturer.trim();

    const quantity =
      Number(formData.quantity);

    const price =
      Number(formData.price);

    const manufacturingDate =
      formData.manufacturingDate;

    const expiryDate =
      formData.expiryDate;


    // =======================================
    // MEDICINE NAME VALIDATION
    // =======================================

    if (!medicineName) {
      return "Medicine name is required.";
    }

    if (
      !/[a-zA-Z]/.test(
        medicineName
      )
    ) {
      return (
        "Medicine name must contain at least one letter."
      );
    }

    // Allow letters, numbers, spaces,
    // hyphen, slash and parentheses
    if (
      !/^[a-zA-Z0-9\s\-\/().]+$/.test(
        medicineName
      )
    ) {
      return (
        "Medicine name contains invalid characters."
      );
    }


    // =======================================
    // CATEGORY VALIDATION
    // =======================================

    if (!category) {
      return "Category is required.";
    }

    if (
      !/^[a-zA-Z\s]+$/.test(
        category
      )
    ) {
      return (
        "Category should contain only letters."
      );
    }


    // =======================================
    // BATCH NUMBER VALIDATION
    // =======================================

    if (!batchNumber) {
      return "Batch number is required.";
    }

    if (
      !/^[a-zA-Z0-9-]+$/.test(
        batchNumber
      )
    ) {
      return (
        "Batch number can contain only letters, numbers, and hyphens."
      );
    }


    // =======================================
    // MANUFACTURER VALIDATION
    // =======================================

    if (!manufacturer) {
      return "Manufacturer is required.";
    }

    if (
      !/[a-zA-Z]/.test(
        manufacturer
      )
    ) {
      return (
        "Manufacturer name must contain letters."
      );
    }


    // =======================================
    // QUANTITY VALIDATION
    // =======================================

    if (
      formData.quantity === ""
    ) {
      return "Quantity is required.";
    }

    if (
      !Number.isInteger(quantity)
    ) {
      return (
        "Quantity must be a whole number."
      );
    }

    if (quantity <= 0) {
      return (
        "Quantity must be greater than 0."
      );
    }


    // =======================================
    // PRICE VALIDATION
    // =======================================

    if (
      formData.price === ""
    ) {
      return "Price is required.";
    }

    if (price <= 0) {
      return (
        "Price must be greater than 0."
      );
    }


    // =======================================
    // MANUFACTURING DATE
    // =======================================

    if (!manufacturingDate) {
      return (
        "Manufacturing date is required."
      );
    }


    // =======================================
    // EXPIRY DATE
    // =======================================

    if (!expiryDate) {
      return (
        "Expiry date is required."
      );
    }


    // =======================================
    // DATE COMPARISON
    // =======================================

    const today = new Date();

    today.setHours(
      0,
      0,
      0,
      0
    );

    const manufacturing =
      new Date(
        manufacturingDate
      );

    const expiry =
      new Date(
        expiryDate
      );

    manufacturing.setHours(
      0,
      0,
      0,
      0
    );

    expiry.setHours(
      0,
      0,
      0,
      0
    );


    // Manufacturing date
    // cannot be future
    if (
      manufacturing > today
    ) {
      return (
        "Manufacturing date cannot be in the future."
      );
    }


    // Expiry date must be
    // after manufacturing date
    if (
      expiry <= manufacturing
    ) {
      return (
        "Expiry date must be after the manufacturing date."
      );
    }


    // Expired medicine
    // cannot be added
    if (
      expiry < today
    ) {
      return (
        "Expired medicines cannot be added to inventory."
      );
    }


    return null;
  };


  // =========================================
  // SUBMIT FORM
  // =========================================

  const handleSubmit = async (e) => {

    e.preventDefault();

    setError("");
    setSuccess("");


    // Validate form
    const validationError =
      validateForm();

    if (validationError) {
      setError(
        validationError
      );

      return;
    }


    try {

      setLoading(true);


      // =====================================
      // PREPARE MEDICINE DATA
      // =====================================

      const medicineData = {

        medicineName:
          formData.medicineName.trim(),

        category:
          formData.category.trim(),

        batchNumber:
          formData.batchNumber.trim(),

        manufacturer:
          formData.manufacturer.trim(),

        quantity:
          Number(
            formData.quantity
          ),

        price:
          Number(
            formData.price
          ),

        manufacturingDate:
          formData.manufacturingDate,

        expiryDate:
          formData.expiryDate

      };


      // =====================================
      // SEND REQUEST TO BACKEND
      // =====================================

      const response =
        await fetch(
          "http://localhost:5000/api/medicines",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json"
            },

            body:
              JSON.stringify(
                medicineData
              )
          }
        );


      const result =
        await response.json();


      // =====================================
      // HANDLE BACKEND ERROR
      // =====================================

      if (!response.ok) {

        throw new Error(
          result.message ||
          result.error ||
          "Failed to add medicine."
        );

      }


      // =====================================
      // SUCCESS
      // =====================================

      setSuccess(
        "Medicine added successfully!"
      );


      // Reset form
      setFormData(
        initialFormData
      );


      // Refresh medicine list
      if (
        onMedicineAdded
      ) {
        onMedicineAdded();
      }


    } catch (error) {

      setError(
        error.message ||
        "Something went wrong while adding the medicine."
      );

    } finally {

      setLoading(false);

    }

  };


  // =========================================
  // JSX
  // =========================================

  return (

    <section
      className="medicine-form"
      aria-labelledby="add-medicine-title"
    >

      {/* =====================================
          FORM HEADER
      ====================================== */}

      <header className="form-header">

        <div>

          <h2 id="add-medicine-title">
            Add New Medicine
          </h2>

          <p>
            Enter medicine details to add
            a new inventory record.
          </p>

        </div>

      </header>


      {/* =====================================
          ERROR MESSAGE
      ====================================== */}

      {error && (

        <div
          className="form-error"
          role="alert"
        >

          <span>
            ⚠️
          </span>

          <p>
            {error}
          </p>

        </div>

      )}


      {/* =====================================
          SUCCESS MESSAGE
      ====================================== */}

      {success && (

        <div
          className="form-success"
          role="status"
        >

          <span>
            ✓
          </span>

          <p>
            {success}
          </p>

        </div>

      )}


      {/* =====================================
          FORM
      ====================================== */}

      <form
        onSubmit={
          handleSubmit
        }
        noValidate
      >

        {/* ===================================
            MEDICINE NAME
        ==================================== */}

        <div className="form-group">

          <label htmlFor="medicineName">
            Medicine Name
          </label>

          <input
            id="medicineName"
            type="text"
            name="medicineName"
            value={
              formData.medicineName
            }
            onChange={
              handleChange
            }
            placeholder="e.g. Paracetamol 500mg"
            required
          />

        </div>


        {/* ===================================
            CATEGORY
        ==================================== */}

        <div className="form-group">

          <label htmlFor="category">
            Category
          </label>

          <input
            id="category"
            type="text"
            name="category"
            value={
              formData.category
            }
            onChange={
              handleChange
            }
            placeholder="e.g. Tablet"
            required
          />

        </div>


        {/* ===================================
            BATCH NUMBER
        ==================================== */}

        <div className="form-group">

          <label htmlFor="batchNumber">
            Batch Number
          </label>

          <input
            id="batchNumber"
            type="text"
            name="batchNumber"
            value={
              formData.batchNumber
            }
            onChange={
              handleChange
            }
            placeholder="e.g. PCM2026A01"
            required
          />

        </div>


        {/* ===================================
            MANUFACTURER
        ==================================== */}

        <div className="form-group">

          <label htmlFor="manufacturer">
            Manufacturer
          </label>

          <input
            id="manufacturer"
            type="text"
            name="manufacturer"
            value={
              formData.manufacturer
            }
            onChange={
              handleChange
            }
            placeholder="e.g. Sun Pharma"
            required
          />

        </div>


        {/* ===================================
            QUANTITY
        ==================================== */}

        <div className="form-group">

          <label htmlFor="quantity">
            Quantity
          </label>

          <input
            id="quantity"
            type="number"
            name="quantity"
            value={
              formData.quantity
            }
            onChange={
              handleChange
            }
            placeholder="Enter stock quantity"
            min="1"
            step="1"
            required
          />

        </div>


        {/* ===================================
            PRICE
        ==================================== */}

        <div className="form-group">

          <label htmlFor="price">
            Price (₹)
          </label>

          <input
            id="price"
            type="number"
            name="price"
            value={
              formData.price
            }
            onChange={
              handleChange
            }
            placeholder="Enter price"
            min="0.01"
            step="0.01"
            required
          />

        </div>


        {/* ===================================
            MANUFACTURING DATE
        ==================================== */}

        <div className="form-group">

          <label htmlFor="manufacturingDate">
            Manufacturing Date
          </label>

          <input
            id="manufacturingDate"
            type="date"
            name="manufacturingDate"
            value={
              formData.manufacturingDate
            }
            onChange={
              handleChange
            }
            max={
              new Date()
                .toISOString()
                .split("T")[0]
            }
            required
          />

        </div>


        {/* ===================================
            EXPIRY DATE
        ==================================== */}

        <div className="form-group">

          <label htmlFor="expiryDate">
            Expiry Date
          </label>

          <input
            id="expiryDate"
            type="date"
            name="expiryDate"
            value={
              formData.expiryDate
            }
            onChange={
              handleChange
            }
            min={
              formData.manufacturingDate ||
              new Date()
                .toISOString()
                .split("T")[0]
            }
            required
          />

        </div>


        {/* ===================================
            FORM ACTIONS
        ==================================== */}

        <div className="form-actions">

          <button
            type="submit"
            disabled={loading}
          >

            {loading
              ? "Adding Medicine..."
              : "Add Medicine"
            }

          </button>


          <button
            type="button"
            onClick={
              onCancel
            }
            disabled={loading}
          >
            Cancel
          </button>

        </div>

      </form>

    </section>

  );
};

export default AddMedicineForm;