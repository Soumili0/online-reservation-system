import { useState } from "react";
import API from "../services/authService";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.forgotPassword(email);
      setMessage(res.data || "If the email exists, a reset link has been sent.");
    } catch (err) {
      setMessage(err.response?.data || "Unable to contact server.");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Forgot password</h2>
        <p className="auth-subtitle">Enter your account email and we'll send a reset link.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Email address
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </label>

          <button type="submit">Send reset link</button>
        </form>

        {message && (
          <div className="auth-status" style={{ whiteSpace: "pre-wrap" }}>{message}</div>
        )}

        <p className="auth-footer">
          Remembered your password? <a href="/login">Sign in</a>
        </p>
      </div>
    </div>
  );
}

export default ForgotPassword;
