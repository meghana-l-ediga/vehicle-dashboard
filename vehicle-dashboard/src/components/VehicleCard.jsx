import React from "react";
import { Link } from "react-router-dom";

function VehicleCard({ vehicle, toggleStatus }) {

  return (
    <div 
      className={
        vehicle.status === "Active"
          ? "card active-glow"
          : "card"
      }
    >

      <img 
        src="https://images.unsplash.com/photo-1502877338535-766e1452684a"
        alt="vehicle"
      />

      <h3>{vehicle.name}</h3>
      <p>Type: {vehicle.type}</p>

      <span
        className={
          vehicle.status === "Active"
            ? "badge active-badge"
            : "badge inactive-badge"
        }
      >
        {vehicle.status}
      </span>

      <button
        className="toggle-btn"
        onClick={() => toggleStatus(vehicle.id)}
      >
        Toggle Status
      </button>

      <Link to={`/vehicle/${vehicle.id}`}>
        <button className="view-btn">View</button>
      </Link>

      <Link to={`/vehicle/${vehicle.id}/edit`}>
        <button className="edit-btn">Edit</button>
      </Link>

    </div>
  );
}

export default VehicleCard;
