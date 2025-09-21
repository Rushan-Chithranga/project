import React, { useState, useEffect } from "react";
import axios from "axios";
import "./VillaForm.css";


const VillaForm = ({ onVillaAdded, onVillaUpdated, editingVilla, setEditingVilla }) => {
  const [villa, setVilla] = useState({
    name: "",
    location: "",
    price: "",
    description: "",
  });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  //When editingVilla changes, fill form
  useEffect(() => {
    if (editingVilla) {
      setVilla({
        name: editingVilla.name,
        location: editingVilla.location,
        price: editingVilla.price,
        description: editingVilla.description,
      });
      setPreview(`http://localhost:5000/api/villas/${editingVilla._id}/image`);
      setImage(null);
    }
  }, [editingVilla]);

  const handleChange = (e) => {
    setVilla({ ...villa, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", villa.name);
    formData.append("location", villa.location);
    formData.append("price", villa.price);
    formData.append("description", villa.description);
    if (image) {
      formData.append("image", image);
    }

    try {
      if (editingVilla) {
        //Update Villa
        const res = await axios.put(
          `http://localhost:5000/api/villas/${editingVilla._id}`,
          formData,
          { headers: { "Content-Type": "multipart/form-data" } }
        );
        onVillaUpdated(res.data);
        setEditingVilla(null);
      } else {
        //Add New Villa
        const res = await axios.post("http://localhost:5000/api/villas", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        onVillaAdded(res.data);
      }

      // Reset form
      setVilla({ name: "", location: "", price: "", description: "" });
      setImage(null);
      setPreview(null);
    } catch (err) {
      console.error("Upload/Update Error:", err.response?.data || err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded mb-6">
  <h2 className="text-lg font-bold mb-4 text-center">
    {editingVilla ? "Edit Villa" : "Add New Villa"}
  </h2>

  <div className="mb-3">
    <label className="block font-semibold mb-1" htmlFor="name">
      Villa Name
    </label>
    <input
      type="text"
      name="name"
      id="name"
      placeholder="Enter villa name"
      value={villa.name}
      onChange={handleChange}
      className="border p-2 w-full rounded"
      required
    />
  </div>

  <div className="mb-3">
    <label className="block font-semibold mb-1" htmlFor="location">
      Location
    </label>
    <input
      type="text"
      name="location"
      id="location"
      placeholder="Enter location"
      value={villa.location}
      onChange={handleChange}
      className="border p-2 w-full rounded"
      required
    />
  </div>

  <div className="mb-3">
    <label className="block font-semibold mb-1" htmlFor="price">
      Price
    </label>
    <input
      type="number"
      name="price"
      id="price"
      placeholder="Enter price"
      value={villa.price}
      onChange={handleChange}
      className="border p-2 w-full rounded"
      required
    />
  </div>

  <div className="mb-3">
    <label className="block font-semibold mb-1" htmlFor="description">
      Description
    </label>
    <textarea
      name="description"
      id="description"
      placeholder="Enter description"
      value={villa.description}
      onChange={handleChange}
      className="border p-2 w-full rounded"
      required
    />
  </div>

  <div className="mb-3">
    <label className="block font-semibold mb-1">Villa Image</label>
    <input type="file" onChange={handleFileChange} className="w-full" />
  </div>

  {preview && (
    <img
      src={preview}
      alt="Preview"
      className="h-32 object-cover mb-2 rounded w-full"
    />
  )}

  <div className="flex gap-2 mt-3">
    <button
      type="submit"
      className="bg-green-600 text-white px-4 py-2 rounded w-full"
    >
      {editingVilla ? "Update Villa" : "Save Villa"}
    </button>
    {editingVilla && (
      <button
        type="button"
        onClick={() => setEditingVilla(null)}
        className="bg-green-800 text-white px-4 py-2 rounded w-full"
      >
        Cancel
      </button>
    )}
  </div>
</form>

  );
};

export default VillaForm;
