import React, { useState } from "react";
import { loginUser } from "../api/auth";

const LoginForm = ({ setToken, setUser, setShowReset }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await loginUser(username.trim(), password);
      // Check if the API response contains a user object
      // If not, you might need to adjust this line
      setToken(data.token);
      setUser(data.user || { username: username.trim() }); // Fallback if user data not provided
    } catch (err) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
      <p
        style={{ marginTop: "1rem", cursor: "pointer", color: "blue" }}
        onClick={() => setShowReset(true)}
      >
        Forgot Password?
      </p>
    </div>
  );
};

export default LoginForm;