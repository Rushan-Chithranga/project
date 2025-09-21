import React, { useState } from "react";
import axios from "axios";
import "./SalesReportForm.css";

const SalesReportForm = () => {
  const [formData, setFormData] = useState({
    plantName: "",
    fertilizers: [{ name: "", price: 0, packets: 0 }],
    dailyWage: 0,
    menPerDay: 0,
    workDays: 0,
    additionalExpenses: 0,
    incomeReceived: 0,
    pricePerKg: 0,
    remainingHarvest: 0,
  });

  const [billFile, setBillFile] = useState(null);
  const [netIncome, setNetIncome] = useState(null);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFertilizerChange = (index, field, value) => {
    const newFertilizers = [...formData.fertilizers];
    newFertilizers[index][field] = value;
    setFormData({ ...formData, fertilizers: newFertilizers });
  };

  const addFertilizerField = () => {
    setFormData({
      ...formData,
      fertilizers: [...formData.fertilizers, { name: "", price: 0, packets: 0 }],
    });
  };

  const handleFileChange = (e) => {
    setBillFile(e.target.files[0]);
  };

  const calculateNetIncome = async (e) => {
    e.preventDefault();

    const totalFertilizerCost = formData.fertilizers.reduce((acc, item) => {
      return acc + item.price * item.packets;
    }, 0);

    const totalLaborCost =
      formData.dailyWage * formData.menPerDay * formData.workDays;

    const totalExpenses =
      totalFertilizerCost + totalLaborCost + Number(formData.additionalExpenses);

    const remainingIncome =
      formData.pricePerKg * formData.remainingHarvest;

    const net = formData.incomeReceived + remainingIncome - totalExpenses;
    setNetIncome(net);

    // Send to backend
    const data = new FormData();
    data.append("plantName", formData.plantName);
    data.append("fertilizers", JSON.stringify(formData.fertilizers));
    data.append("dailyWage", formData.dailyWage);
    data.append("menPerDay", formData.menPerDay);
    data.append("workDays", formData.workDays);
    data.append("additionalExpenses", formData.additionalExpenses);
    data.append("incomeReceived", formData.incomeReceived);
    data.append("pricePerKg", formData.pricePerKg);
    data.append("remainingHarvest", formData.remainingHarvest);
    data.append("bill", billFile);

    try {
      const res = await axios.post("http://localhost:5000/api/sales", data);
      alert("Sales report submitted successfully!");
    } catch (err) {
      alert("Error submitting report");
      console.error(err);
    }
  };

  return (
    <form className="sales-form" onSubmit={calculateNetIncome}>
      <h2>Sales Report</h2>

      <input
        type="text"
        name="plantName"
        placeholder="Plant Name"
        required
        onChange={handleInputChange}
      />

      <h4>Fertilizer Details</h4>
      {formData.fertilizers.map((fertilizer, index) => (
        <div key={index} className="fertilizer-row">
          <input
            type="text"
            placeholder="Fertilizer Name"
            value={fertilizer.name}
            onChange={(e) =>
              handleFertilizerChange(index, "name", e.target.value)
            }
          />
          <input
            type="number"
            placeholder="Price per Packet"
            value={fertilizer.price}
            onChange={(e) =>
              handleFertilizerChange(index, "price", Number(e.target.value))
            }
          />
          <input
            type="number"
            placeholder="Number of Packets"
            value={fertilizer.packets}
            onChange={(e) =>
              handleFertilizerChange(index, "packets", Number(e.target.value))
            }
          />
        </div>
      ))}
      <button type="button" onClick={addFertilizerField}>
        ➕ Add Fertilizer
      </button>

      <h4>Labor Details</h4>
      <input
        type="number"
        name="dailyWage"
        placeholder="Daily Wage per Person"
        onChange={handleInputChange}
      />
      <input
        type="number"
        name="menPerDay"
        placeholder="Number of Workers per Day"
        onChange={handleInputChange}
      />
      <input
        type="number"
        name="workDays"
        placeholder="Number of Work Days"
        onChange={handleInputChange}
      />

      <input
        type="number"
        name="additionalExpenses"
        placeholder="Other Expenses"
        onChange={handleInputChange}
      />

      <input type="file" onChange={handleFileChange} />

      <h4>Income Details</h4>
      <input
        type="number"
        name="incomeReceived"
        placeholder="Income from Sold Harvest (Rs)"
        onChange={handleInputChange}
      />
      <input
        type="number"
        name="pricePerKg"
        placeholder="Selling Price per kg"
        onChange={handleInputChange}
      />
      <input
        type="number"
        name="remainingHarvest"
        placeholder="Remaining Harvest (kg)"
        onChange={handleInputChange}
      />

      <button type="submit">Submit Sales Report</button>

      {netIncome !== null && (
        <div className="net-income">
          <strong>Net Income: Rs {netIncome.toFixed(2)}</strong>
        </div>
      )}
    </form>
  );
};

export default SalesReportForm;
