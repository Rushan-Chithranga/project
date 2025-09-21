import { useState } from "react";
import axios from "axios";
import "./AddCrop.css";

const AddCrop = () => {
  const [formData, setFormData] = useState({
    crop_Type: "",
    crop_Variety: "",
    Area_of_Cultivation: "",
    Sowing_Date: "",
    Expected_Harvest_Date: "",
  });
  const [errors, setErrors] = useState({});
  const [crop, setCrop] = useState(null);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors = {};
    const stringRegex = /^[A-Za-z\s]+$/;
    if (!formData.crop_Type?.trim()) {
      newErrors.crop_Type = "Crop type is required";
    } else if (!stringRegex.test(formData.crop_Type)) {
      newErrors.crop_Type = "Crop type must contain only letters";
    }

    if (!formData.crop_Variety?.trim()) {
      newErrors.crop_Variety = "Crop variety is required";
    } else if (!stringRegex.test(formData.crop_Variety)) {
      newErrors.crop_Variety = "Crop variety must contain only letters";
    }
    if (!formData.Area_of_Cultivation?.trim()) {
      newErrors.Area_of_Cultivation = "Area of cultivation is required";
    } else if (!/^[0-9]+$/.test(formData.Area_of_Cultivation)) {
      newErrors.Area_of_Cultivation = "Area must contain only numbers";
    }
    if (!formData.Sowing_Date)
      newErrors.Sowing_Date = "Sowing date is required";
    if (!formData.Expected_Harvest_Date)
      newErrors.Expected_Harvest_Date = "Harvest date is required";

    if (formData.Sowing_Date && formData.Expected_Harvest_Date) {
      if (
        new Date(formData.Expected_Harvest_Date) <=
        new Date(formData.Sowing_Date)
      ) {
        newErrors.Expected_Harvest_Date =
          "Harvest date must be after sowing date";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const change = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/crops", formData);
      setCrop(res.data.crop);
      setFormData({
        crop_Type: "",
        crop_Variety: "",
        Area_of_Cultivation: "",
        Sowing_Date: "",
        Expected_Harvest_Date: "",
      });
      setErrors({});
    } catch (err) {
      alert("Error adding crop");
      console.error(err);
    }
    setLoading(false);
  };
  return (
    <div className="addcrop-page">
      <div className="addcrop-card">
        <h2 className="form-title">🌾 Add New Crop</h2>

        <form className="form-fields" onSubmit={submit}>
          <input
            name="crop_Type"
            placeholder="Crop Type"
            value={formData.crop_Type}
            onChange={change}
          />
          {errors.crop_Type && <p className="error">{errors.crop_Type}</p>}
          <input
            name="crop_Variety"
            placeholder="Crop Variety"
            value={formData.crop_Variety}
            onChange={change}
          />
          {errors.crop_Variety && (
            <p className="error">{errors.crop_Variety}</p>
          )}
          <input
            name="Area_of_Cultivation"
            placeholder="Area of Cultivation"
            value={formData.Area_of_Cultivation}
            onChange={change}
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
                value={formData.Sowing_Date}
                onChange={change}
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
                value={formData.Expected_Harvest_Date}
                onChange={change}
              />
              {errors.Expected_Harvest_Date && (
                <p className="error">{errors.Expected_Harvest_Date}</p>
              )}
            </div>
          </div>
          <button type="submit" disabled={loading}>
            {loading ? "Loading..." : "Add Crop"}
          </button>
        </form>

        {crop && (
          <div className="crop-details">
            <h3>🌱 Crop Info (English)</h3>
            <pre>{crop.cropInfoEnglish}</pre>
            <h3>🌾 බෝග විස්තරය (සිංහල)</h3>
            <pre>{crop.cropInfoSinhala}</pre>
          </div>
        )}
      </div>
    </div>
  );
};

export default AddCrop;
