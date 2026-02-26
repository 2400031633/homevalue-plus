import React from "react";

function AdminDashboard() {
  const user = JSON.parse(localStorage.getItem("registeredUser"));

  return (
    <div className="card">
      <h2>Admin Dashboard</h2>

      {user ? (
        <div>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Phone:</strong> {user.phone}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Renovation Address:</strong> {user.renovateAddress}</p>
          <p><strong>Living Address:</strong> {user.livingAddress}</p>
          <p><strong>Username:</strong> {user.username}</p>
        </div>
      ) : (
        <p>No registered users yet.</p>
      )}
    </div>
  );
}

export default AdminDashboard;