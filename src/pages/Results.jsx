import React from "react";

function Results() {
  const data = JSON.parse(localStorage.getItem("propertyData"));

  if (!data) {
    return <h2 style={{ textAlign: "center" }}>No Property Data Found</h2>;
  }

  const budget = parseInt(data.budget);

  // Base Value Logic
  let baseValue = 5000000;

  if (data.city === "tier1") baseValue += 2000000;
  if (data.city === "tier2") baseValue += 1000000;

  if (data.type === "independent") baseValue += 1500000;

  if (data.age === "old") baseValue -= 800000;
  if (data.age === "mid") baseValue -= 300000;

  const currentValue = baseValue;

  // ROI Logic
  let multiplier = 1.2;

  if (data.goal === "sell") multiplier += 0.2;
  if (data.goal === "rent") multiplier += 0.15;
  if (data.goal === "comfort") multiplier += 0.1;

  const increase = budget * multiplier;
  const newValue = currentValue + increase;
  const roi = ((increase / budget) * 100).toFixed(0);

  return (
    <div className="card">
      <h2>Value Analysis Report</h2>

      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div style={{ background: "#fce7f3", padding: "20px", borderRadius: "8px", width: "30%" }}>
          <h4>Current Value</h4>
          <p>₹{currentValue.toLocaleString()}</p>
        </div>

        <div style={{ background: "#fce7f3", padding: "20px", borderRadius: "8px", width: "30%" }}>
          <h4>After Improvements</h4>
          <p>₹{newValue.toLocaleString()}</p>
        </div>

        <div style={{ background: "#fce7f3", padding: "20px", borderRadius: "8px", width: "30%" }}>
          <h4>Expected ROI</h4>
          <p>{roi}%</p>
        </div>
      </div>

      <hr />

      <h3>Recommended Improvements</h3>

      <ul>
        {data.age === "old" && <li>Full repaint & structural repairs</li>}
        {data.age === "mid" && <li>Kitchen modernization</li>}
        {data.age === "new" && <li>Lighting & decor upgrade</li>}
        {data.goal === "rent" && <li>Rental furnishing package</li>}
        {data.goal === "sell" && <li>Home staging improvement</li>}
      </ul>
    </div>
  );
}

export default Results;