import React, { useEffect } from "react";
import "../styles.css";

function Dashboard() {
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      window.location.href = "/";
    }
  }, []);

  return (
    <div className="container">
      <div className="card">
        <h2>Welcome 🚀</h2>
        <p>You are successfully logged in.</p>

        <button
          className="button"
          onClick={() => {
            localStorage.removeItem("token");
            window.location.href = "/";
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Dashboard;