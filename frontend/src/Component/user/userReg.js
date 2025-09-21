import React, { useState } from "react";
import axios from "axios";
import './userReg.css';
import { useNavigate } from "react-router-dom"; 


const UserRegister = () => {
const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phoneNumber: "",
    password: "",
    role: "farmer",
    farmCity: "",
    country: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:5000/api/auth/register", formData);
      alert("Registration successful");
      console.log(response.data);
      navigate("/login");
    } catch (err) {
      alert("Registration failed");
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2>User Registration</h2>
      <input type="text" name="name" placeholder="Name" required onChange={handleChange} />
      <input type="email" name="email" placeholder="Email" required onChange={handleChange} />
      <input type="text" name="phoneNumber" placeholder="Phone Number" required onChange={handleChange} />
      <input type="password" name="password" placeholder="Password" required onChange={handleChange} />

      <select name="role" onChange={handleChange} required>
        <option value="farmer">Farmer</option>
        <option value="visitor">Visitor</option>
      </select>

      {formData.role === "farmer" && (
        <input type="text" name="farmCity" placeholder="Farm City" required onChange={handleChange} />
      )}
      {formData.role === "visitor" && (
        <input type="text" name="country" placeholder="Country" required onChange={handleChange} />
      )}

      <button type="submit">Register</button>
    </form>
  );
};

export default UserRegister;
