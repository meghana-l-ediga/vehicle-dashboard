import React from "react";
import { useParams } from "react-router-dom";
import { useState } from "react";
import vehicles from "../data/vehicles";

function EditVehicle() {
  const { id } = useParams();
  const vehicle = vehicles.find(v => v.id === parseInt(id));

  if (!vehicle) {
    return <h2>Invalid Vehicle ID</h2>;
  }

  const [formData, setFormData] = useState(vehicle);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
   
  <div className="card">
    <h2>Edit Vehicle</h2>

    <input
      name="name"
      value={formData.name}
      onChange={handleChange}
    />

    <input
      name="type"
      value={formData.type}
      onChange={handleChange}
    />

    <input
      name="status"
      value={formData.status}
      onChange={handleChange}
    />

    <button>Save Changes</button>
  </div>
);
}


export default EditVehicle;
