import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import './userLogin.css';
//import { useAuth } from './AuthContext'; // Use custom hook
import { useAuth as useUserAuth } from "./AuthContext"; // Farmer context
import { useAdminAuth } from "../Admin/AuthContext";    // Admin context

const Login = () => {
  const navigate = useNavigate();
  const { setUserId } = useUserAuth();
  const { setAdminId } = useAdminAuth();
  const [inputs, setInputs] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    const res = await axios.post("http://localhost:5000/api/auth/login", inputs);
    const user = res.data.user;

    if (user.role === "admin") {
      // ✅ Admin login
      localStorage.setItem("adminId", user.id);
      setAdminId(user.id);
      navigate("/admin-page");
    } else {
      // ✅ Common user (farmer or visitor)
      localStorage.setItem("userId", user.id);
      setUserId(user.id);

      if (user.role === "farmer") {
        navigate("/"); // Weather dashboard
      } else if (user.role === "visitor") {
        navigate("/villa-home"); // Villa home page
      } else {
        alert("Unknown role. Cannot redirect.");
      }
    }
  } catch (err) {
    alert(err.response?.data?.message || "Login failed");
    console.error("Login error:", err);
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="auth-container">

    <div className="login-container">
      <form onSubmit={handleSubmit} className="login-form">
        <h2>Login</h2>
        <input type="email" name="email" placeholder="Email" required onChange={handleChange} />
        <input type="password" name="password" placeholder="Password" required onChange={handleChange} />
        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
        <p>
          Are you a new user? <Link to="/register">Register</Link>
        </p>
      </form>
    </div>
    </div>
  );
};

export default Login;
