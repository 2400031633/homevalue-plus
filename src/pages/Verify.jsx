import React from "react";
import { useNavigate } from "react-router-dom";

function Verify() {
  const navigate = useNavigate();

  return (
    <div className="card">
      <h2>OTP Verification</h2>
      <p>Verification email/OTP sent (Simulated).</p>
      <button onClick={() => navigate("/login")}>
        Continue to Login
      </button>
    </div>
  );
}

export default Verify;