import React, { useState } from "react";
//import { useAdminAuth } from "./AuthContext";
import "./AdminPage.css"; // We'll use this CSS file for styling
import VillaManagement from "../VillaManagement/VillasPage";

const AdminPage = () => {
  //const { adminId } = useAdminAuth();
  const [activeSection, setActiveSection] = useState("villa");

  return (
    <div className="admin-container">
      {/* Sidebar */}
      <div className="sidebar">
        <h2 className="sidebar-title">Admin Menu</h2>
        <ul className="sidebar-list">
          <li
            className={activeSection === "villa" ? "active" : ""}
            onClick={() => setActiveSection("villa")}
          >
            Villa Management
          </li>
          <li
            className={activeSection === "salary" ? "active" : ""}
            onClick={() => setActiveSection("salary")}
          >
            Salary Management
          </li>
          <li
            className={activeSection === "inventory" ? "active" : ""}
            onClick={() => setActiveSection("inventory")}
          >
            Inventory Management
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <h1>Welcome Admin</h1>

        <div className="section-content">
          {activeSection === "villa" && <VillaManagement />}
          {activeSection === "salary" && <p>Salary Management Section</p>}
          {activeSection === "inventory" && <p>Inventory Management Section</p>}
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
