import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "./UpdateCrop.css";

function UpdateCrop() {
  const [inputs, setInputs] = useState(null);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const fetchHandler = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/crops/${id}`);
        setInputs(response.data);
      } catch (error) {
        console.error("Error fetching crop:", error);
        alert("Failed to load crop data.");
      }
    };
    fetchHandler();
  }, [id]);

  const validate = () => {
    const newErrors = {};
    const stringRegex = /^[A-Za-z\s]+$/;
    if (!inputs.crop_Type?.trim()) {
      newErrors.crop_Type = "Crop type is required";
    } else if (!stringRegex.test(inputs.crop_Type)) {
      newErrors.crop_Type = "Crop type must contain only letters";
    }

    if (!inputs.crop_Variety?.trim()) {
      newErrors.crop_Variety = "Crop variety is required";
    } else if (!stringRegex.test(inputs.crop_Variety)) {
      newErrors.crop_Variety = "Crop variety must contain only letters";
    }
    if (!inputs.Area_of_Cultivation?.trim()) {
      newErrors.Area_of_Cultivation = "Area of cultivation is required";
    } else if (!/^[0-9]+$/.test(inputs.Area_of_Cultivation)) {
      newErrors.Area_of_Cultivation = "Area must contain only numbers";
    }

    if (!inputs.Sowing_Date) newErrors.Sowing_Date = "Sowing date is required";
    if (!inputs.Expected_Harvest_Date)
      newErrors.Expected_Harvest_Date = "Harvest date is required";

    // Custom check: Harvest date must be after sowing date
    if (inputs.Sowing_Date && inputs.Expected_Harvest_Date) {
      if (
        new Date(inputs.Expected_Harvest_Date) <= new Date(inputs.Sowing_Date)
      ) {
        newErrors.Expected_Harvest_Date =
          "Harvest date must be after sowing date";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setInputs((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const sendRequest = async () => {
    await axios.put(`http://localhost:5000/crops/${id}`, {
      crop_Type: inputs.crop_Type,
      crop_Variety: inputs.crop_Variety,
      Area_of_Cultivation: inputs.Area_of_Cultivation,
      Sowing_Date: inputs.Sowing_Date,
      Expected_Harvest_Date: inputs.Expected_Harvest_Date,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    await sendRequest();
    alert("Crop updated successfully!");
    navigate("/cropdetails");
  };

  if (!inputs) {
    return <p className="loading">Loading crop data...</p>;
  }

  return (
    <div className="updatecrop-page">
      <div className="updatecrop-card">
        <h1 className="form-title">🌱 Update Crop</h1>
        <form onSubmit={handleSubmit} className="form-fields">
          <label>Crop Type</label>
          <input
            type="text"
            name="crop_Type"
            onChange={handleChange}
            value={inputs.crop_Type || ""}
          />
          {errors.crop_Type && <p className="error">{errors.crop_Type}</p>}
          <label>Crop Variety</label>
          <input
            type="text"
            name="crop_Variety"
            onChange={handleChange}
            value={inputs.crop_Variety || ""}
          />
          {errors.crop_Variety && (
            <p className="error">{errors.crop_Variety}</p>
          )}
          <label>Area of Cultivation</label>
          <input
            type="text"
            name="Area_of_Cultivation"
            onChange={handleChange}
            value={inputs.Area_of_Cultivation || ""}
          />
          {errors.Area_of_Cultivation && (
            <p className="error">{errors.Area_of_Cultivation}</p>
          )}
          <div className="date-grid">
            <div>
              <label>Sowing Date</label>
              <input
                type="date"
                name="Sowing_Date"
                onChange={handleChange}
                value={
                  inputs.Sowing_Date ? inputs.Sowing_Date.substring(0, 10) : ""
                }
              />
              {errors.Sowing_Date && (
                <p className="error">{errors.Sowing_Date}</p>
              )}
            </div>
            <div>
              <label>Expected Harvest Date</label>
              <input
                type="date"
                name="Expected_Harvest_Date"
                onChange={handleChange}
                value={
                  inputs.Expected_Harvest_Date
                    ? inputs.Expected_Harvest_Date.substring(0, 10)
                    : ""
                }
              />
              {errors.Expected_Harvest_Date && (
                <p className="error">{errors.Expected_Harvest_Date}</p>
              )}
            </div>
          </div>

          <button type="submit">💾 Update Crop</button>
        </form>
      </div>
    </div>
  );
}

export default UpdateCrop;
