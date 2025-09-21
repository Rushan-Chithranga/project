import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Crops.css";

const URL = "http://localhost:5000/crops";

const fetchHandler = async () => {
  const response = await axios.get(URL);
  return response.data; // Expecting array of crops
};

function Crops() {
  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const loadCrops = () => {
    setLoading(true);
    fetchHandler()
      .then((data) => {
        setCrops(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching crops:", err);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadCrops();
  }, []);

  if (loading) return <p className="loading">Loading crop data...</p>;

  return (
  <div className="crops-container">
    <div className="glass-card">
      <div className="header-bar">
        <h1 className="crop-title">🌾 Crop Details</h1>
        <button
          className="addcrop-button"
          onClick={() => navigate("/addcrop")}
        >
          ➕ Add Crop
        </button>
      </div>

      {crops.length > 0 ? (
        <table className="crop-table">
          <thead>
            <tr>
              <th>Crop Name</th>
              <th>Area of Cultivation</th>
              <th>Sowing Date</th>
              <th>Expected Harvest</th>
              <th>Info (English)</th>
              <th>Info (සිංහල)</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {crops.map((crop) => (
              <tr key={crop._id}>
                <td>{crop.crop_Type} - {crop.crop_Variety}</td>
                <td>{crop.Area_of_Cultivation}</td>
                <td>
                  {crop.Sowing_Date
                    ? new Date(crop.Sowing_Date).toLocaleDateString()
                    : "N/A"}
                </td>
                <td>
                  {crop.Expected_Harvest_Date
                    ? new Date(crop.Expected_Harvest_Date).toLocaleDateString()
                    : "N/A"}
                </td>
                <td>{crop.cropInfoEnglish || "—"}</td>
                <td>{crop.cropInfoSinhala || "—"}</td>
                <td className="action-buttons"> 
                  <button
                    className="update-btn"
                    onClick={() => navigate(`/updatecrop/${crop._id}`)}
                  >
                    Update
                  </button>
                  <button
                    className="delete-btn"
                    onClick={async () => {
                      await axios.delete(`${URL}/${crop._id}`);
                      loadCrops();
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="no-records">No crop records found.</p>
      )}
    </div>

    {/* Chat Bot Floating Button */}
    <button className="chatbot-btn" onClick={() => navigate("/cropadvisor")}>
      💬
    </button>
  </div>
);

}

export default Crops;
