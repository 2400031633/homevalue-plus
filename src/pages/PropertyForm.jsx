import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function PropertyForm() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    city: "tier1",
    type: "apartment",
    age: "new",
    goal: "sell",
    budget: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.budget || form.budget <= 0) {
      alert("Please enter valid budget");
      return;
    }

    localStorage.setItem("propertyData", JSON.stringify(form));
    navigate("/results");
  };

  return (
    <div className="card">
      <h2>Property Snapshot</h2>

      <select name="city" onChange={handleChange}>
        <option value="tier1">Metro / Tier 1</option>
        <option value="tier2">Tier 2</option>
        <option value="tier3">Tier 3</option>
      </select>

      <select name="type" onChange={handleChange}>
        <option value="apartment">Apartment</option>
        <option value="independent">Independent House</option>
      </select>

      <select name="age" onChange={handleChange}>
        <option value="new">0–5 years</option>
        <option value="mid">5–15 years</option>
        <option value="old">15+ years</option>
      </select>

      <select name="goal" onChange={handleChange}>
        <option value="sell">Increase Resale</option>
        <option value="rent">Boost Rental</option>
        <option value="comfort">Improve Comfort</option>
      </select>

      <input
        type="number"
        name="budget"
        placeholder="Enter Budget ₹"
        onChange={handleChange}
      />

      <button onClick={handleSubmit}>
        Generate Value Analysis
      </button>
    </div>
  );
}

export default PropertyForm;