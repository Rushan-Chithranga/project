import React from "react";
import axios from "axios";
import "./VillaList.css";

const VillaList = ({ villas, setVillas, setEditingVilla }) => {
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/villas/${id}`);
      setVillas(villas.filter((villa) => villa._id !== id));
    } catch (err) {
      console.error("Delete Error:", err.response?.data || err.message);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {villas.map((villa) => (
        <div key={villa._id} className="border rounded p-4 shadow">
          <h3 className="text-xl font-bold mb-2">Villa Details</h3>
          
          <p><span className="font-semibold">Villa Name:</span> {villa.name}</p>
          <p><span className="font-semibold">Location:</span> {villa.location}</p>
          <p><span className="font-semibold">Price:</span> ${villa.price}</p>
          <p><span className="font-semibold">Description:</span> {villa.description}</p>

          {villa._id && (
            <img
              src={`http://localhost:5000/api/villas/${villa._id}/image`}
              alt={villa.name}
              className="h-40 w-full object-cover mt-2 rounded"
            />
          )}

          <div className="flex gap-2 mt-3">
            <button
              onClick={() => setEditingVilla(villa)}
              className="bg-green-600 text-white px-3 py-1 rounded"
            >
              Edit
            </button>
            <button
              onClick={() => handleDelete(villa._id)}
              className="bg-green-800 text-white px-3 py-1 rounded"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default VillaList;
