import { useState } from "react";

function Profile() {

  const [user, setUser] = useState({
    name: "Megha",
    email: "megha@example.com",
    role: "Frontend Developer"
  });

  const [editing, setEditing] = useState(false);

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="profile-container">

      <div className="profile-card">

        <div className="avatar">
          {user.name.charAt(0).toUpperCase()}
        </div>

        {!editing ? (
          <>
            <h2>{user.name}</h2>
            <p>{user.email}</p>
            <p><strong>{user.role}</strong></p>

            <button
              onClick={() => setEditing(true)}
              className="btn"
            >
              Edit Profile
            </button>
          </>
        ) : (
          <>
            <input
              type="text"
              name="name"
              value={user.name}
              onChange={handleChange}
              className="input"
            />

            <input
              type="email"
              name="email"
              value={user.email}
              onChange={handleChange}
              className="input"
            />

            <input
              type="text"
              name="role"
              value={user.role}
              onChange={handleChange}
              className="input"
            />

            <button
              onClick={() => setEditing(false)}
              className="btn"
            >
              Save
            </button>
          </>
        )}

      </div>

    </div>
  );
}

export default Profile;
