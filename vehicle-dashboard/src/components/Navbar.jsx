import React from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <NavLink
        to="/"
        end
        className={({ isActive }) => isActive ? "active" : ""}
      >
        Dashboard
      </NavLink>
    </nav>
  );
}

export default Navbar;
