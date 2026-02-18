import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Vehicles() {

  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const vehiclesPerPage = 5;

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch vehicles");
        }

        const data = await response.json();
        setVehicles(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchVehicles();
  }, []);

  // 🔍 Filter
  let filteredVehicles = vehicles.filter(vehicle =>
    vehicle.name.toLowerCase().includes(search.toLowerCase())
  );

  // 🔤 Sort
  if (sortOrder === "asc") {
    filteredVehicles.sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }

  if (sortOrder === "desc") {
    filteredVehicles.sort((a, b) =>
      b.name.localeCompare(a.name)
    );
  }

  // 📄 Pagination
  const indexOfLast = currentPage * vehiclesPerPage;
  const indexOfFirst = indexOfLast - vehiclesPerPage;
  const currentVehicles = filteredVehicles.slice(
    indexOfFirst,
    indexOfLast
  );

  const handleDelete = (id) => {
    setVehicles(prev =>
      prev.filter(vehicle => vehicle.id !== id)
    );
  };

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2 style={{ color: "red" }}>{error}</h2>;

  return (
    <div>
      <h2>Vehicle List</h2>

      <p>Total Vehicles: {filteredVehicles.length}</p>

      <input
        type="text"
        placeholder="Search vehicle..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="input"
      />

      <select
        onChange={(e) => setSortOrder(e.target.value)}
        className="input"
      >
        <option value="">Sort</option>
        <option value="asc">A-Z</option>
        <option value="desc">Z-A</option>
      </select>

      {currentVehicles.map(vehicle => (
        <div className="card" key={vehicle.id}>
          <h3>{vehicle.name}</h3>
          <p>Email: {vehicle.email}</p>

          <Link to={`/vehicle/${vehicle.id}`}>
            View Details →
          </Link>

          <button
            onClick={() => handleDelete(vehicle.id)}
            className="delete-btn"
          >
            Delete
          </button>
        </div>
      ))}

      <div style={{ marginTop: "20px" }}>
        <button
          onClick={() => setCurrentPage(prev => prev - 1)}
          disabled={currentPage === 1}
          className="btn"
        >
          Prev
        </button>

        <button
          onClick={() => setCurrentPage(prev => prev + 1)}
          disabled={indexOfLast >= filteredVehicles.length}
          className="btn"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Vehicles;
