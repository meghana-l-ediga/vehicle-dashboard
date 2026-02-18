import { useState } from "react";
import Navbar from "./components/Navbar";
import AppRoutes from "./routes/AppRoutes";
import "./App.css";

function App() {

  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="btn"
        >
          Toggle Theme
        </button>
      </div>

      <div className="content">
        <AppRoutes />
      </div>
    </div>
  );
}

export default App;
