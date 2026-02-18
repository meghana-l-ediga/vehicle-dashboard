import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function VehicleDetails() {

  const { id } = useParams();

  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {

    const fetchVehicle = async () => {
      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/users/${id}`
        );

        if (!response.ok) {
          throw new Error("Vehicle not found");
        }

        const data = await response.json();
        setVehicle(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchVehicle();

  }, [id]); // dependency array important

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2 style={{ color: "red" }}>{error}</h2>;

  return (
    <div className="card">
      <h2>{vehicle.name}</h2>
      <p>Email: {vehicle.email}</p>
      <p>Phone: {vehicle.phone}</p>
    </div>
  );
}

export default VehicleDetails;
