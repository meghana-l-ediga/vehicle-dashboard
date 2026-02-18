import { useState } from "react";

function AddVehicle() {

  const [formData, setFormData] = useState({
    name: "",
    type: ""
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validate = () => {
    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Vehicle name is required";
    }

    if (!formData.type.trim()) {
      newErrors.type = "Vehicle type is required";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSuccess(true);
      setFormData({ name: "", type: "" });

      setTimeout(() => {
        setSuccess(false);
      }, 3000);
    }
  };

  return (
    <div className="card">
      <h2>Add Vehicle</h2>

      {success && <div className="toast">Vehicle Added Successfully!</div>}

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Vehicle Name"
          value={formData.name}
          onChange={handleChange}
          className="input"
        />
        {errors.name && <p className="error">{errors.name}</p>}

        <input
          type="text"
          name="type"
          placeholder="Vehicle Type"
          value={formData.type}
          onChange={handleChange}
          className="input"
        />
        {errors.type && <p className="error">{errors.type}</p>}

        <button type="submit" className="btn">
          Add Vehicle
        </button>

      </form>
    </div>
  );
}

export default AddVehicle;
