import React, { useEffect, useState } from "react";
import axios from "axios";
import VillaForm from "./VillaForm";
import VillaList from "./VillaList";
import "./VillasPage.css";

const VillasPage = () => {
  const [villas, setVillas] = useState([]);
  const [editingVilla, setEditingVilla] = useState(null);

  useEffect(() => {
    const fetchVillas = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/villas");
        setVillas(res.data);
      } catch (err) {
        console.error("Fetch Error:", err.response?.data || err.message);
      }
    };
    fetchVillas();
  }, []);

  const handleVillaAdded = (newVilla) => {
    setVillas([...villas, newVilla]);
  };

  const handleVillaUpdated = (updatedVilla) => {
    setVillas(villas.map((v) => (v._id === updatedVilla._id ? updatedVilla : v)));
  };

  return (
    <div className="p-6">
      <VillaForm
        onVillaAdded={handleVillaAdded}
        onVillaUpdated={handleVillaUpdated}
        editingVilla={editingVilla}
        setEditingVilla={setEditingVilla}
      />
      <VillaList villas={villas} setVillas={setVillas} setEditingVilla={setEditingVilla} />
    </div>
  );
};

export default VillasPage;
