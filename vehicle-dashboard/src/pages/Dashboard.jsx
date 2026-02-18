import React, { useState } from "react";
import vehiclesData from "../data/vehicles";
import VehicleCard from "../components/VehicleCard";

function Dashboard() {

  const [vehicles, setVehicles] = useState(vehiclesData);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const activeCount = vehicles.filter(v => v.status === "Active").length;

  const filteredVehicles = vehicles
    .filter(v => v.name.toLowerCase().includes(search.toLowerCase()))
    .filter(v => filter === "All" || v.status === filter);

  const toggleStatus = (id) => {
    setVehicles(prev =>
      prev.map(v =>
        v.id === id
          ? { ...v, status: v.status === "Active" ? "Inactive" : "Active" }
          : v
      )
    );
  };

  return (
    <div>

      <div className="dashboard-header">
        <h1>⚡ EV Vehicle Dashboard</h1>
        <p>Clean. Smart. Futuristic Admin Panel.</p>
      </div>

      <div className="stats-container">
        <div className="stat-card">
          <h3>Total Vehicles</h3>
          <p>{vehicles.length}</p>
        </div>

        <div className="stat-card">
          <h3>Active Vehicles</h3>
          <p>{activeCount}</p>
        </div>
      </div>

      <div className="search-bar">
        <input
          placeholder="Search vehicle..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select onChange={(e) => setFilter(e.target.value)}>
          <option value="All">All</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      <div className="dashboard-grid">
        {filteredVehicles.map(vehicle => (
          <VehicleCard
            key={vehicle.id}
            vehicle={vehicle}
            toggleStatus={toggleStatus}
          />
        ))}
      </div>

    </div>
  );
}

export default Dashboard;
