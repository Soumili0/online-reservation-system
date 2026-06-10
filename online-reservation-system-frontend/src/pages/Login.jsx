import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/authService";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate();
  const { login, isAuthenticated, user } = useContext(AuthContext);

  useEffect(() => {
    if (isAuthenticated) {
      navigate(user?.role === "ADMIN" ? "/admin/dashboard" : "/dashboard", { replace: true });
    }
  }, [isAuthenticated, user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/login", form);
      const payload = res.data;

      if (payload?.token) {
        login(payload.user, payload.token);
        navigate(payload.user?.role === "ADMIN" ? "/admin/dashboard" : "/dashboard");
      } else {
        alert(payload?.message || "Login failed. Please check your credentials.");
      }
    } catch (err) {
      const message = err.response?.data?.message || err.response?.data || err.message || "Unable to connect to backend.";
      alert(message);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <span className="brand-name">Online Reservation</span>
          <p className="auth-subtitle">Securely sign in and manage your bookings.</p>
        </div>

        <h2>Login</h2>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Email address
            <input
              type="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
          </label>

          <button type="submit">Login</button>
        </form>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px' }}>
          <p className="auth-footer" style={{ margin: 0 }}>
            Don’t have an account? <Link to="/register">Register</Link>
          </p>
          <p style={{ margin: 0 }}>
            <Link to="/forgot-password">Forgot password?</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
