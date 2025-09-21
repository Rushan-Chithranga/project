import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Nav.css"; // Optional: style it as you like

const Nav = () => {
  const navigate = useNavigate();
  const userName = localStorage.getItem("userName");
  const userId = localStorage.getItem("userId");

  const handleLogout = () => {
    localStorage.removeItem("userId");
    localStorage.removeItem("userName");
    navigate("/login"); // or use: window.location.href = "/login";
  };

  return (
    <nav className="nav-bar">
      <ul className="nav-list">
        <li><Link to="/cropdetails">Crop Management</Link></li>
        <li><Link to="/taskdetails">Task Management</Link></li>
        <li><Link to="/fertilizerdetails">Fertilizer Management</Link></li>
        <li><Link to="/salesreport">Sales Report</Link></li>
        
        <li><Link to="/profile">Profile</Link></li>

        {!userId && (
          <>
            <li><Link to="/register">Sign Up</Link></li>
            <li><Link to="/login">Sign In</Link></li>
          </>
        )}

        {userId && (
          <>
            <li className="nav-user">Welcome, {userName}</li>
            <li><button onClick={handleLogout} className="logout-btn">Logout</button></li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Nav;
