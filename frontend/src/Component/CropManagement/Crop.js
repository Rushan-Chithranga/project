import React from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Crop.css';

function Crop({ id, crop, reloadCrops }) {
  //const navigate = useNavigate();

  const deleteHandler = async () => {
    if (window.confirm("Are you sure to delete this crop?")) {
      try {
        await axios.delete(`http://localhost:5000/crops/${id}`);
        alert("Crop deleted!");
        // Refresh the crop list on delete
        if (reloadCrops) reloadCrops();
      } catch (error) {
        console.error("Error deleting crop:", error);
        alert("Failed to delete crop.");
      }
    }
  };

  return (
    <div className="crop-card">
      <h2>{crop.crop_Type} - {crop.crop_Variety}</h2>
      <p><strong>Area of Cultivation:</strong> {crop.Area_of_Cultivation}</p>
      <p><strong>Sowing Date:</strong> {new Date(crop.Sowing_Date).toLocaleDateString()}</p>
      <p><strong>Expected Harvest Date:</strong> {new Date(crop.Expected_Harvest_Date).toLocaleDateString()}</p>

      <p><strong>Crop Info (English):</strong><br />{crop.cropInfoEnglish || "No info available"}</p>
      <p><strong>වගා තොරතුරු (සිංහල):</strong><br />{crop.cropInfoSinhala || "තොරතුරු නොමැත"}</p>

      <div style={{ marginTop: "1rem" }}>
        <Link to={`/updatecrop/${id}`} className="update-button" style={{ marginRight: "1rem" }}>
          Update
        </Link>
        <button onClick={deleteHandler} className="delete-button">
          Delete
        </button>
      </div>
    </div>
  );
}

export default Crop;
