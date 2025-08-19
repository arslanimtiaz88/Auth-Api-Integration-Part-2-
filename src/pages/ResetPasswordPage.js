import React, { useState } from 'react';
import ResetPasswordForm from '../components/ResetPasswordForm';
import ConfirmationMessage from '../components/ConfirmationMessage';
import { forgotPassword } from '../services/authService';
import '../App.css';

const ResetPasswordPage = () => {
  const [emailSent, setEmailSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleForgotPassword = async (email) => {
    setIsLoading(true);
    setError(null);
    try {
      await forgotPassword(email);
      setEmailSent(true);
    } catch (err) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="reset-password-container">
      {emailSent ? (
        <ConfirmationMessage />
      ) : (
        <ResetPasswordForm onSubmit={handleForgotPassword} isLoading={isLoading} />
      )}
      {error && <p className="error-message">Error: {error}</p>}
    </div>
  );
};

export default ResetPasswordPage;