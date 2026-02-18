import React, { useState } from "react";
import Navbar from "./components/Navbar";
import AppRoutes from "./routes/AppRoutes";
import "./style.css";

function App() {

  const [dark, setDark] = useState(true);

  return (
    <div className={dark ? "app-container dark" : "app-container light"}>

      <Navbar />

      <div className="content">

        <button 
          className="theme-btn"
          onClick={() => setDark(!dark)}
        >
          {dark ? "Switch to Light Mode ☀" : "Switch to Dark Mode 🌙"}
        </button>

        <AppRoutes />

      </div>

    </div>
  );
}

export default App;
