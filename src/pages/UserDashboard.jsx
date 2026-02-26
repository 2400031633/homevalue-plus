import React from "react";
import { useNavigate } from "react-router-dom";

function UserDashboard() {
  const navigate = useNavigate();

  return (
    <div className="card">
      <h2>User Dashboard</h2>

      <button onClick={() => navigate("/property")}>
        Submit Property Details
      </button>
    </div>
  );
}

export default UserDashboard;