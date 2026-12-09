import { useEffect, useState } from "react";
import { getAllMedicines } from "../services/medicineApi";

const Dashboard = ({ onNavigate }) => {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =========================================
  // FETCH MEDICINES
  // =========================================

  const fetchMedicines = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAllMedicines();

      setMedicines(data);
    } catch (error) {
      setError(
        error.message ||
          "Failed to load dashboard data."
      );
    } finally {
      setLoading(false);
    }
  };

  // =========================================
  // LOAD DASHBOARD DATA
  // =========================================

  useEffect(() => {
    fetchMedicines();
  }, []);

  // =========================================
  // LOADING STATE
  // =========================================

  if (loading) {
    return (
      <main className="page-message">
        <p>Loading dashboard...</p>
      </main>
    );
  }

  // =========================================
  // ERROR STATE
  // =========================================

  if (error) {
    return (
      <main className="page-message error-message">
        <p>{error}</p>

        <button
          type="button"
          onClick={fetchMedicines}
        >
          Try Again
        </button>
      </main>
    );
  }

  // =========================================
  // DASHBOARD CALCULATIONS
  // =========================================

  // Total medicine records
  const totalMedicines = medicines.length;

  // Total quantity of all medicines
  const totalStock = medicines.reduce(
    (total, medicine) =>
      total +
      Number(medicine.quantity || 0),
    0
  );

  // =========================================
  // LOW STOCK MEDICINES
  // =========================================

  const lowStockMedicines = medicines.filter(
    (medicine) => {
      const quantity = Number(
        medicine.quantity || 0
      );

      return (
        quantity > 0 &&
        quantity <= 10
      );
    }
  );

  // =========================================
  // OUT OF STOCK MEDICINES
  // =========================================

  const outOfStockMedicines =
    medicines.filter(
      (medicine) =>
        Number(medicine.quantity || 0) === 0
    );

  // =========================================
  // DATE CALCULATIONS
  // =========================================

  // Today's date
  const today = new Date();

  today.setHours(0, 0, 0, 0);

  // Date after 30 days
  const next30Days = new Date(today);

  next30Days.setDate(
    next30Days.getDate() + 30
  );

  // =========================================
  // EXPIRED MEDICINES
  // =========================================

  const expiredMedicines = medicines.filter(
    (medicine) => {
      const expiryDate = new Date(
        medicine.expiryDate
      );

      expiryDate.setHours(0, 0, 0, 0);

      return expiryDate < today;
    }
  );

  // =========================================
  // EXPIRING SOON MEDICINES
  // =========================================

  const expiringSoonMedicines =
    medicines.filter((medicine) => {
      const expiryDate = new Date(
        medicine.expiryDate
      );

      expiryDate.setHours(0, 0, 0, 0);

      return (
        expiryDate >= today &&
        expiryDate <= next30Days
      );
    });

  // =========================================
  // VALID MEDICINES
  // =========================================

  const validMedicines = medicines.filter(
    (medicine) => {
      const expiryDate = new Date(
        medicine.expiryDate
      );

      expiryDate.setHours(0, 0, 0, 0);

      return expiryDate > next30Days;
    }
  );

  return (
    <main className="dashboard">

      {/* =========================================
          DASHBOARD HEADER
      ========================================= */}

      <header className="dashboard-header">

        <div>
          <h1>MediTrack Dashboard</h1>

          <p>
            Monitor medicine inventory,
            stock levels, and expiry dates.
          </p>
        </div>

        <button
          type="button"
          className="add-medicine-button"
          onClick={() =>
            onNavigate("medicines")
          }
        >
          + Manage Medicines
        </button>

      </header>


      {/* =========================================
          STATISTICS CARDS
      ========================================= */}

      <section
        className="dashboard-cards"
        aria-label="Medicine inventory statistics"
      >

        {/* Total Medicines */}

        <article className="dashboard-card">

          <div
            className="card-icon"
            aria-hidden="true"
          >
            💊
          </div>

          <div>
            <h3>Total Medicines</h3>
            <p>{totalMedicines}</p>
          </div>

        </article>


        {/* Total Stock */}

        <article className="dashboard-card">

          <div
            className="card-icon"
            aria-hidden="true"
          >
            📦
          </div>

          <div>
            <h3>Total Stock</h3>
            <p>{totalStock}</p>
          </div>

        </article>


        {/* Low Stock */}

        <article className="dashboard-card">

          <div
            className="card-icon"
            aria-hidden="true"
          >
            ⚠️
          </div>

          <div>
            <h3>Low Stock</h3>
            <p>
              {lowStockMedicines.length}
            </p>
          </div>

        </article>


        {/* Out of Stock */}

        <article className="dashboard-card">

          <div
            className="card-icon"
            aria-hidden="true"
          >
            ❌
          </div>

          <div>
            <h3>Out of Stock</h3>
            <p>
              {outOfStockMedicines.length}
            </p>
          </div>

        </article>


        {/* Expired */}

        <article className="dashboard-card">

          <div
            className="card-icon"
            aria-hidden="true"
          >
            🔴
          </div>

          <div>
            <h3>Expired</h3>
            <p>
              {expiredMedicines.length}
            </p>
          </div>

        </article>


        {/* Expiring Soon */}

        <article className="dashboard-card">

          <div
            className="card-icon"
            aria-hidden="true"
          >
            ⏰
          </div>

          <div>
            <h3>Expiring Soon</h3>
            <p>
              {expiringSoonMedicines.length}
            </p>
          </div>

        </article>

      </section>


      {/* =========================================
          DASHBOARD ALERTS
      ========================================= */}

      <section
        className="dashboard-alerts"
        aria-label="Medicine alerts"
      >

        {/* =====================================
            LOW STOCK ALERT
        ===================================== */}

        <article className="dashboard-section">

          <header className="section-header">

            <div>
              <h2>
                Low Stock Medicines
              </h2>

              <p>
                Medicines that need
                restocking.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                onNavigate("medicines")
              }
              aria-label="View all medicines"
            >
              View All
            </button>

          </header>


          {lowStockMedicines.length === 0 ? (

            <div className="empty-state">

              <span aria-hidden="true">
                ✓
              </span>

              <p>
                All medicines have
                sufficient stock.
              </p>

            </div>

          ) : (

            <div className="alert-list">

              {lowStockMedicines
                .slice(0, 5)
                .map((medicine) => (

                  <div
                    className="alert-item"
                    key={medicine.id}
                  >

                    <div>

                      <strong>
                        {medicine.medicineName}
                      </strong>

                      <span>
                        Batch:{" "}
                        {medicine.batchNumber}
                      </span>

                    </div>

                    <span className="low-stock-badge">
                      {medicine.quantity} left
                    </span>

                  </div>

                ))}

            </div>

          )}

        </article>


        {/* =====================================
            EXPIRED MEDICINES
        ===================================== */}

        <article className="dashboard-section">

          <header className="section-header">

            <div>
              <h2>
                Expired Medicines
              </h2>

              <p>
                Medicines that have passed
                their expiry date.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                onNavigate("medicines")
              }
              aria-label="View all expired medicines"
            >
              View All
            </button>

          </header>


          {expiredMedicines.length === 0 ? (

            <div className="empty-state">

              <span aria-hidden="true">
                ✓
              </span>

              <p>
                No expired medicines found.
              </p>

            </div>

          ) : (

            <div className="alert-list">

              {expiredMedicines
                .slice(0, 5)
                .map((medicine) => (

                  <div
                    className="alert-item"
                    key={medicine.id}
                  >

                    <div>

                      <strong>
                        {medicine.medicineName}
                      </strong>

                      <span>
                        Batch:{" "}
                        {medicine.batchNumber}
                      </span>

                    </div>

                    <span className="expired-badge">
                      Expired{" "}
                      {medicine.expiryDate}
                    </span>

                  </div>

                ))}

            </div>

          )}

        </article>


        {/* =====================================
            EXPIRING SOON
        ===================================== */}

        <article className="dashboard-section">

          <header className="section-header">

            <div>
              <h2>
                Expiring Soon
              </h2>

              <p>
                Medicines expiring within
                the next 30 days.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                onNavigate("medicines")
              }
              aria-label="View all expiring medicines"
            >
              View All
            </button>

          </header>


          {expiringSoonMedicines.length === 0 ? (

            <div className="empty-state">

              <span aria-hidden="true">
                ✓
              </span>

              <p>
                No medicines are expiring
                within 30 days.
              </p>

            </div>

          ) : (

            <div className="alert-list">

              {expiringSoonMedicines
                .slice(0, 5)
                .map((medicine) => (

                  <div
                    className="alert-item"
                    key={medicine.id}
                  >

                    <div>

                      <strong>
                        {medicine.medicineName}
                      </strong>

                      <span>
                        Batch:{" "}
                        {medicine.batchNumber}
                      </span>

                    </div>

                    <span className="expiry-warning-badge">
                      Expires{" "}
                      {medicine.expiryDate}
                    </span>

                  </div>

                ))}

            </div>

          )}

        </article>


        {/* =====================================
            VALID MEDICINES SUMMARY
        ===================================== */}

        <article className="dashboard-section">

          <header className="section-header">

            <div>
              <h2>
                Inventory Health
              </h2>

              <p>
                Current medicine expiry
                status overview.
              </p>
            </div>

          </header>

          <div className="inventory-health">

            <div className="health-item">

              <span className="health-indicator valid-indicator">
                ✓
              </span>

              <div>
                <strong>
                  Valid Medicines
                </strong>

                <span>
                  {validMedicines.length} medicines
                  are valid for more than
                  30 days.
                </span>
              </div>

            </div>


            <div className="health-item">

              <span className="health-indicator warning-indicator">
                !
              </span>

              <div>
                <strong>
                  Expiring Soon
                </strong>

                <span>
                  {expiringSoonMedicines.length} medicines
                  require attention within
                  30 days.
                </span>
              </div>

            </div>


            <div className="health-item">

              <span className="health-indicator expired-indicator">
                !
              </span>

              <div>
                <strong>
                  Expired Medicines
                </strong>

                <span>
                  {expiredMedicines.length} medicines
                  have already expired and
                  require action.
                </span>
              </div>

            </div>

          </div>

        </article>

      </section>

    </main>
  );
};

export default Dashboard;