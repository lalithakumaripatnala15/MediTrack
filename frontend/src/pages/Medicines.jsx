import { useEffect, useState } from "react";

import {
  getAllMedicines
} from "../services/medicineApi";

import AddMedicineForm from "../components/AddMedicineForm";
import EditMedicineForm from "../components/EditMedicineForm";

const Medicines = () => {
  const [medicines, setMedicines] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingMedicine, setEditingMedicine] = useState(null);
  const [filter, setFilter] = useState("all");

  // =========================================
  // FETCH ALL MEDICINES
  // =========================================

  const fetchMedicines = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAllMedicines();

      setMedicines(data);
    } catch (error) {
      setError(
        error.message || "Failed to load medicines."
      );
    } finally {
      setLoading(false);
    }
  };

  // =========================================
  // DELETE MEDICINE
  // =========================================

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this medicine?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setError("");

      const response = await fetch(
        `http://localhost:5000/api/medicines/${id}`,
        {
          method: "DELETE"
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message ||
          "Failed to delete medicine"
        );
      }

      alert(
        "Medicine deleted successfully!"
      );

      fetchMedicines();

    } catch (error) {
      setError(error.message);
    }
  };

  // =========================================
  // STOCK STATUS
  // =========================================

  const getStockStatus = (quantity) => {
    const stock = Number(quantity);

    if (stock === 0) {
      return "Out of Stock";
    }

    if (stock <= 10) {
      return "Low Stock";
    }

    return "In Stock";
  };

  // =========================================
  // EXPIRY STATUS
  // =========================================

  const getExpiryStatus = (expiryDate) => {
    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const expiry = new Date(expiryDate);

    expiry.setHours(0, 0, 0, 0);

    // Already expired
    if (expiry < today) {
      return "Expired";
    }

    // Calculate difference
    const difference =
      expiry.getTime() -
      today.getTime();

    const daysLeft = Math.ceil(
      difference /
        (1000 * 60 * 60 * 24)
    );

    // Expiring within 30 days
    if (daysLeft <= 30) {
      return "Expiring Soon";
    }

    return "Valid";
  };

  // =========================================
  // SEARCH + FILTER
  // =========================================

  const filteredMedicines =
    medicines.filter((medicine) => {

      // -----------------------------
      // SEARCH
      // -----------------------------

      const searchValue =
        searchTerm
          .trim()
          .toLowerCase();

      const matchesSearch =
        medicine.medicineName
          .toLowerCase()
          .includes(searchValue);

      // -----------------------------
      // FILTER
      // -----------------------------

      const quantity =
        Number(medicine.quantity);

      let matchesFilter = true;

      // Low Stock
      if (filter === "low-stock") {
        matchesFilter =
          quantity > 0 &&
          quantity <= 10;
      }

      // Out of Stock
      if (filter === "out-of-stock") {
        matchesFilter =
          quantity === 0;
      }

      // Expiring Soon
      if (filter === "expiring-soon") {
        const today = new Date();

        today.setHours(0, 0, 0, 0);

        const next30Days =
          new Date(today);

        next30Days.setDate(
          next30Days.getDate() + 30
        );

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

        matchesFilter =
          expiryDate >= today &&
          expiryDate <= next30Days;
      }

      // Expired
      if (filter === "expired") {
        const today = new Date();

        today.setHours(0, 0, 0, 0);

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

        matchesFilter =
          expiryDate < today;
      }

      return (
        matchesSearch &&
        matchesFilter
      );
    });

  // =========================================
  // LOAD MEDICINES
  // =========================================

  useEffect(() => {
    fetchMedicines();
  }, []);

  // =========================================
  // LOADING STATE
  // =========================================

  if (loading) {
    return (
      <main className="page-state">
        <p>
          Loading medicines...
        </p>
      </main>
    );
  }

  // =========================================
  // UI
  // =========================================

  return (
    <main className="medicines-page">

      {/* =====================================
          PAGE HEADER
      ===================================== */}

      <header className="medicines-header">

        <div>

          <h1>
            Medicine Inventory
          </h1>

          <p>
            Manage your medicine stock,
            batches, prices, and expiry dates.
          </p>

        </div>

        <button
          type="button"
          className="add-medicine-button"
          onClick={() =>
            setShowAddForm(true)
          }
        >
          + Add Medicine
        </button>

      </header>


      {/* =====================================
          ERROR MESSAGE
      ===================================== */}

      {error && (
        <div
          className="error-message"
          role="alert"
        >
          {error}
        </div>
      )}


      {/* =====================================
          ADD MEDICINE FORM
      ===================================== */}

      {showAddForm && (
        <AddMedicineForm
          onMedicineAdded={() => {
            setShowAddForm(false);
            fetchMedicines();
          }}
          onCancel={() =>
            setShowAddForm(false)
          }
        />
      )}


      {/* =====================================
          EDIT MEDICINE FORM
      ===================================== */}

      {editingMedicine && (
        <EditMedicineForm
          medicine={editingMedicine}
          onMedicineUpdated={() => {
            setEditingMedicine(null);
            fetchMedicines();
          }}
          onCancel={() =>
            setEditingMedicine(null)
          }
        />
      )}


      {/* =====================================
          SEARCH + FILTER CONTROLS
      ===================================== */}

      <section
        className="medicine-controls"
        aria-label="Medicine search and filters"
      >

        {/* SEARCH */}

        <div className="search-container">

          <label
            htmlFor="medicine-search"
            className="visually-hidden"
          >
            Search medicines
          </label>

          <input
            id="medicine-search"
            type="search"
            placeholder="Search medicine..."
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(
                e.target.value
              )
            }
          />

        </div>


        {/* FILTERS */}

        <div
          className="medicine-filters"
          aria-label="Medicine filters"
        >

          {/* ALL */}

          <button
            type="button"
            className={
              filter === "all"
                ? "filter-button active"
                : "filter-button"
            }
            onClick={() =>
              setFilter("all")
            }
          >
            All
          </button>


          {/* LOW STOCK */}

          <button
            type="button"
            className={
              filter === "low-stock"
                ? "filter-button active"
                : "filter-button"
            }
            onClick={() =>
              setFilter("low-stock")
            }
          >
            Low Stock
          </button>


          {/* OUT OF STOCK */}

          <button
            type="button"
            className={
              filter === "out-of-stock"
                ? "filter-button active"
                : "filter-button"
            }
            onClick={() =>
              setFilter("out-of-stock")
            }
          >
            Out of Stock
          </button>


          {/* EXPIRING SOON */}

          <button
            type="button"
            className={
              filter === "expiring-soon"
                ? "filter-button active"
                : "filter-button"
            }
            onClick={() =>
              setFilter("expiring-soon")
            }
          >
            Expiring Soon
          </button>


          {/* EXPIRED */}

          <button
            type="button"
            className={
              filter === "expired"
                ? "filter-button active"
                : "filter-button"
            }
            onClick={() =>
              setFilter("expired")
            }
          >
            Expired
          </button>

        </div>

      </section>


      {/* =====================================
          RESULTS INFORMATION
      ===================================== */}

      <div className="medicine-results-info">

        <p>

          Showing{" "}

          <strong>
            {filteredMedicines.length}
          </strong>{" "}

          of{" "}

          <strong>
            {medicines.length}
          </strong>{" "}

          medicines

        </p>

      </div>


      {/* =====================================
          EMPTY STATE
      ===================================== */}

      {filteredMedicines.length === 0 ? (

        <section className="empty-state">

          <div className="empty-state-icon">
            💊
          </div>

          <h2>
            No medicines found
          </h2>

          <p>
            {searchTerm
              ? "No medicines match your search."
              : "No medicines match the selected filter."
            }
          </p>

          {(searchTerm ||
            filter !== "all") && (

            <button
              type="button"
              className="clear-search-button"
              onClick={() => {
                setSearchTerm("");
                setFilter("all");
              }}
            >
              Clear Search
            </button>

          )}

        </section>

      ) : (

        /* =====================================
            MEDICINE TABLE
        ===================================== */

        <section className="medicine-table-container">

          <table className="medicine-table">

            <caption className="visually-hidden">
              Medicine inventory list
            </caption>

            <thead>

              <tr>

                <th>
                  Medicine Name
                </th>

                <th>
                  Category
                </th>

                <th>
                  Batch Number
                </th>

                <th>
                  Manufacturer
                </th>

                <th>
                  Quantity
                </th>

                <th>
                  Price
                </th>

                <th>
                  Expiry Date
                </th>

                <th>
                  Stock Status
                </th>

                <th>
                  Expiry Status
                </th>

                <th>
                  Actions
                </th>

              </tr>

            </thead>


            <tbody>

              {filteredMedicines.map(
                (medicine) => {

                  const stockStatus =
                    getStockStatus(
                      medicine.quantity
                    );

                  const expiryStatus =
                    getExpiryStatus(
                      medicine.expiryDate
                    );

                  return (

                    <tr
                      key={medicine.id}
                    >

                      <td>
                        <strong>
                          {medicine.medicineName}
                        </strong>
                      </td>

                      <td>
                        {medicine.category}
                      </td>

                      <td>
                        {medicine.batchNumber}
                      </td>

                      <td>
                        {medicine.manufacturer}
                      </td>

                      <td>
                        {medicine.quantity}
                      </td>

                      <td>
                        ₹{medicine.price}
                      </td>

                      <td>
                        {medicine.expiryDate}
                      </td>


                      {/* STOCK STATUS */}

                      <td>

                        <span
                          className={`stock-status ${stockStatus
                            .toLowerCase()
                            .replaceAll(
                              " ",
                              "-"
                            )}`}
                        >
                          {stockStatus}
                        </span>

                      </td>


                      {/* EXPIRY STATUS */}

                      <td>

                        <span
                          className={`expiry-status ${expiryStatus
                            .toLowerCase()
                            .replaceAll(
                              " ",
                              "-"
                            )}`}
                        >
                          {expiryStatus}
                        </span>

                      </td>


                      {/* ACTIONS */}

                      <td>

                        <div className="action-buttons">

                          {/* EDIT */}

                          <button
                            type="button"
                            className="edit-button"
                            onClick={() =>
                              setEditingMedicine(
                                medicine
                              )
                            }
                          >
                            ✏️ Edit
                          </button>


                          {/* DELETE */}

                          <button
                            type="button"
                            className="delete-button"
                            onClick={() =>
                              handleDelete(
                                medicine.id
                              )
                            }
                          >
                            🗑️ Delete
                          </button>

                        </div>

                      </td>

                    </tr>

                  );

                }
              )}

            </tbody>

          </table>

        </section>

      )}

    </main>
  );
};

export default Medicines;
