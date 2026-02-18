import React from "react";
import { useParams } from "react-router-dom";
import vehicles from "../data/vehicles";

function VehicleDetails() {
  const { id } = useParams();

  const vehicle = vehicles.find(v => v.id === parseInt(id));

  if (!vehicle) {
    return <h2>Invalid Vehicle ID</h2>;
  }

  return (
    <div>
      <h2>{vehicle.name}</h2>
      <p>Type: {vehicle.type}</p>
      <p>Status: {vehicle.status}</p>
    </div>
  );
}

export default VehicleDetails;
