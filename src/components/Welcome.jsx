import React from "react";

const Welcome = ({ user, setToken, setUser }) => {
  const handleLogout = () => {
    setToken(null);
    setUser(null);
  };

  return (
    <div className="welcome-container">
      <h2>Welcome, {user?.name || user?.email}!</h2>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
};

export default Welcome;
