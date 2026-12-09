import { useState } from "react";

import Dashboard from "./pages/Dashboard";
import Medicines from "./pages/Medicines";
import Login from "./pages/Login";

function App() {

  const [user, setUser] = useState(() => {
    const savedUser =
      localStorage.getItem("user");

    return savedUser
      ? JSON.parse(savedUser)
      : null;
  });

  const [currentPage, setCurrentPage] =
    useState("dashboard");

  // Login success
  const handleLogin = (userData) => {
    setUser(userData);
    setCurrentPage("dashboard");
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setCurrentPage("dashboard");
  };

  // If user is not logged in
  if (!user) {
    return (
      <Login
        onLogin={handleLogin}
      />
    );
  }

  return (
    <div className="app">

      {/* Sidebar */}
      <aside className="sidebar">

        <h2 className="logo">
          MediTrack
        </h2>

        <p className="user-info">
          👤 {user.username}
        </p>

        <p className="user-role">
          {user.role}
        </p>

        <button
          className={
            currentPage === "dashboard"
              ? "nav-button active"
              : "nav-button"
          }
          onClick={() =>
            setCurrentPage("dashboard")
          }
        >
          📊 Dashboard
        </button>

        <button
          className={
            currentPage === "medicines"
              ? "nav-button active"
              : "nav-button"
          }
          onClick={() =>
            setCurrentPage("medicines")
          }
        >
          💊 Medicines
        </button>

        <button
          className="logout-button"
          onClick={handleLogout}
        >
          🚪 Logout
        </button>

      </aside>

      {/* Main Content */}
      <main className="main-content">

        {currentPage === "dashboard" && (
          <Dashboard
            onNavigate={setCurrentPage}
          />
        )}

        {currentPage === "medicines" && (
          <Medicines />
        )}

      </main>

    </div>
  );
}

export default App;