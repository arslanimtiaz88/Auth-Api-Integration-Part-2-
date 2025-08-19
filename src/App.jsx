import React, { useState } from "react";
import LoginForm from "./components/LoginForm";
import ResetPassword from "./components/ResetPassword";
import Welcome from "./components/Welcome";
import "./App.css";

function App() {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [showReset, setShowReset] = useState(false);

  if (token && user) {
    return <Welcome user={user} setToken={setToken} setUser={setUser} />;
  }

  return showReset ? (
    <ResetPassword setShowReset={setShowReset} />
  ) : (
    <LoginForm setToken={setToken} setUser={setUser} setShowReset={setShowReset} />
  );
}

export default App;
