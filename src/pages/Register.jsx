import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    phone: "",
    email: "",
    renovateAddress: "",
    livingAddress: "",
    username: "",
    password: ""
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleRegister = () => {
    if (!user.username || !user.password) {
      alert("Please fill all required fields");
      return;
    }

    localStorage.setItem("registeredUser", JSON.stringify(user));
    navigate("/verify");
  };

  return (
    <div className="card">
      <h2>Register</h2>

      <input name="name" placeholder="Full Name" onChange={handleChange} />
      <input name="phone" placeholder="Phone Number" onChange={handleChange} />
      <input name="email" placeholder="Email Address" onChange={handleChange} />
      <input name="renovateAddress" placeholder="House to Renovate Address" onChange={handleChange} />
      <input name="livingAddress" placeholder="Current Living Address" onChange={handleChange} />
      <input name="username" placeholder="Create Username" onChange={handleChange} />
      <input type="password" name="password" placeholder="Create Password" onChange={handleChange} />

      <button onClick={handleRegister}>Register</button>
    </div>
  );
}

export default Register;