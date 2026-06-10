import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/authService";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phoneNumber: "",
    city: "",
    password: "",
    confirmPassword: "",
  });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match. Please check and try again.");
      return;
    }

    try {
      const res = await API.post("/register", {
        name: form.name,
        email: form.email,
        phoneNumber: form.phoneNumber,
        city: form.city,
        password: form.password,
      });

      const payload = res.data;
      alert(payload || "Registration completed.");
      if (payload === "Registration Successful") {
        navigate("/login");
      }
    } catch (err) {
      const message = err.response?.data || err.message || "Unable to connect to backend.";
      alert(message);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <span className="brand-name">Online Reservation</span>
          <p className="auth-subtitle">Create an account to start booking with ease.</p>
        </div>

        <h2>Register</h2>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Full name
            <input
              placeholder="Enter your name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </label>

          <label>
            Phone number
            <input
              type="tel"
              placeholder="Enter your phone number"
              value={form.phoneNumber}
              onChange={(e) => setForm({ ...form, phoneNumber: e.target.value })}
              required
            />
          </label>

          <label>
            City
            <input
              placeholder="Enter your city"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
            />
          </label>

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
              placeholder="Choose a password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
          </label>

          <label>
            Confirm password
            <input
              type="password"
              placeholder="Re-enter your password"
              value={form.confirmPassword}
              onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
              required
            />
          </label>

          <button type="submit">Register</button>
        </form>

        <p className="auth-footer">
          Already registered? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
