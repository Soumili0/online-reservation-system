import { useEffect, useState } from "react";
import API from "../services/authService";
import { useNavigate, useSearchParams } from "react-router-dom";

function ResetPassword() {
  const [token, setToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState(null);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const tokenParam = searchParams.get("token");
    if (tokenParam) {
      setToken(tokenParam);
    }
  }, [searchParams]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.resetPassword(token, newPassword);
      setMessage(res.data || "Password updated");
      setTimeout(() => navigate('/login'), 1200);
    } catch (err) {
      setMessage(err.response?.data || "Unable to reset password");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Reset password</h2>
        <p className="auth-subtitle">Enter the reset token and your new password.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Token
            <input value={token} onChange={(e) => setToken(e.target.value)} required />
          </label>

          <label>
            New password
            <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required />
          </label>

          <button type="submit">Set new password</button>
        </form>

        {message && <div className="auth-status">{message}</div>}

        <p className="auth-footer">
          Back to <a href="/login">login</a>
        </p>
      </div>
    </div>
  );
}

export default ResetPassword;
