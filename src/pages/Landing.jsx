import React from "react";
import { useNavigate } from "react-router-dom";

function Landing() {
  const navigate = useNavigate();

  return (
    <div>
      {/* HERO */}
      <div
        style={{
          height: "100vh",
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "50px" }}>HomeValue+</h1>
        <p>Smart Property Value Enhancement Platform</p>
        <button onClick={() => navigate("/register")}>
          Get Started
        </button>
      </div>

      {/* ABOUT SECTION */}
      <div style={{ padding: "80px 20px", textAlign: "center" }}>
        <h2>About Our Platform</h2>
        <p>
          We help Indian middle-class homeowners analyze renovation ROI,
          improve resale value, and make smart property investment decisions.
        </p>
      </div>
    </div>
  );
}

export default Landing;