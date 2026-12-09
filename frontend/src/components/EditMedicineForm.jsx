import { useState } from "react";

const EditMedicineForm = ({
  medicine,
  onMedicineUpdated,
  onCancel
}) => {
  const [formData, setFormData] = useState({
    medicineName: medicine.medicineName || "",
    category: medicine.category || "",
    batchNumber: medicine.batchNumber || "",
    manufacturer: medicine.manufacturer || "",
    quantity: medicine.quantity || "",
    price: medicine.price || "",
    expiryDate: medicine.expiryDate || ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `http://localhost:5000/api/medicines/${medicine.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData)
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Failed to update medicine"
        );
      }

      alert("Medicine updated successfully!");

      onMedicineUpdated();

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">

      <div
        className="edit-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-medicine-title"
      >

        {/* Modal Header */}

        <div className="edit-modal-header">

          <div>
            <h2 id="edit-medicine-title">
              Edit Medicine
            </h2>

            <p>
              Update medicine inventory details
            </p>
          </div>

          <button
            type="button"
            className="modal-close-button"
            onClick={onCancel}
            aria-label="Close edit medicine form"
          >
            ×
          </button>

        </div>

        {/* Error */}

        {error && (
          <div
            className="edit-form-error"
            role="alert"
          >
            {error}
          </div>
        )}

        {/* Form */}

        <form
          className="edit-medicine-form"
          onSubmit={handleSubmit}
        >

          <div className="edit-form-grid">

            {/* Medicine Name */}

            <div className="edit-form-group">

              <label htmlFor="medicineName">
                Medicine Name
              </label>

              <input
                id="medicineName"
                name="medicineName"
                type="text"
                value={formData.medicineName}
                onChange={handleChange}
                required
              />

            </div>

            {/* Category */}

            <div className="edit-form-group">

              <label htmlFor="category">
                Category
              </label>

              <input
                id="category"
                name="category"
                type="text"
                value={formData.category}
                onChange={handleChange}
                required
              />

            </div>

            {/* Batch Number */}

            <div className="edit-form-group">

              <label htmlFor="batchNumber">
                Batch Number
              </label>

              <input
                id="batchNumber"
                name="batchNumber"
                type="text"
                value={formData.batchNumber}
                onChange={handleChange}
                required
              />

            </div>

            {/* Manufacturer */}

            <div className="edit-form-group">

              <label htmlFor="manufacturer">
                Manufacturer
              </label>

              <input
                id="manufacturer"
                name="manufacturer"
                type="text"
                value={formData.manufacturer}
                onChange={handleChange}
                required
              />

            </div>

            {/* Quantity */}

            <div className="edit-form-group">

              <label htmlFor="quantity">
                Quantity
              </label>

              <input
                id="quantity"
                name="quantity"
                type="number"
                min="0"
                value={formData.quantity}
                onChange={handleChange}
                required
              />

            </div>

            {/* Price */}

            <div className="edit-form-group">

              <label htmlFor="price">
                Price (₹)
              </label>

              <input
                id="price"
                name="price"
                type="number"
                min="0"
                step="0.01"
                value={formData.price}
                onChange={handleChange}
                required
              />

            </div>

            {/* Expiry Date */}

            <div className="edit-form-group full-width">

              <label htmlFor="expiryDate">
                Expiry Date
              </label>

              <input
                id="expiryDate"
                name="expiryDate"
                type="date"
                value={formData.expiryDate}
                onChange={handleChange}
                required
              />

            </div>

          </div>

          {/* Modal Footer */}

          <div className="edit-modal-footer">

            <button
              type="button"
              className="cancel-edit-button"
              onClick={onCancel}
              disabled={loading}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="update-medicine-button"
              disabled={loading}
            >
              {loading
                ? "Updating..."
                : "Update Medicine"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
};

export default EditMedicineForm;