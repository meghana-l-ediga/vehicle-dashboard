import React from "react";
import { Routes, Route } from "react-router-dom";
import Dashboard from "../pages/Dashboard";
import VehicleDetails from "../pages/VehicleDetails";
import EditVehicle from "../pages/EditVehicle";
import NotFound from "../pages/NotFound";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/vehicle/:id" element={<VehicleDetails />} />
      <Route path="/vehicle/:id/edit" element={<EditVehicle />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;
