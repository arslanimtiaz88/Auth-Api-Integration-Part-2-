import React, { useState } from "react";
import { sendResetOtp, resetPassword } from "../api/auth";

const ResetPassword = ({ setShowReset }) => {
  const [email, setEmail] = useState(""); // Changed from username to email
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [step, setStep] = useState(1); // 1: send OTP, 2: reset password
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSendOtp = async () => {
    setError("");
    setMessage("");
    setLoading(true);
    try {
      const res = await sendResetOtp(email.trim()); // Changed to use email
      setMessage(res.message || "OTP sent successfully");
      setStep(2);
    } catch (err) {
      setError(err.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async () => {
    setError("");
    setMessage("");
    setLoading(true);
    try {
      const res = await resetPassword(email.trim(), otp, newPassword); // Changed to use email
      setMessage(res.message || "Password reset successfully");
      // Reset form
      setStep(1);
      setEmail("");
      setOtp("");
      setNewPassword("");
      // Optionally go back to login after successful reset
      setTimeout(() => setShowReset(false), 2000);
    } catch (err) {
      setError(err.message || "Password reset failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="reset-container">
      <h2>Reset Password</h2>
      {message && <p className="success">{message}</p>}
      {error && <p className="error">{error}</p>}

      {step === 1 && (
        <>
          <input
            type="email" // Changed to email type for better validation
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button onClick={handleSendOtp} disabled={loading}>
            {loading ? "Sending OTP..." : "Send OTP"}
          </button>
        </>
      )}

      {step === 2 && (
        <>
          <p>OTP sent to {email}</p>
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />
          <button onClick={handleResetPassword} disabled={loading}>
            {loading ? "Resetting..." : "Reset Password"}
          </button>
        </>
      )}

      <p
        style={{ marginTop: "1rem", cursor: "pointer", color: "blue" }}
        onClick={() => setShowReset(false)}
      >
        Back to Login
      </p>
    </div>
  );
};

export default ResetPassword;