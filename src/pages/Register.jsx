import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "student"
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await register(
      form.name,
      form.email,
      form.password,
      form.role
    );

    if (success) {
      navigate("/dashboard");
    } else {
      setError("User already exists with this email or registration failed");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <div className="auth-badge">Create Account</div>
        <h1>
          Start your <span>wellness journey</span> today
        </h1>
        <p>
          Register to explore health resources, track your daily habits, access
          counseling services, and stay connected with wellness support.
        </p>

        <div className="feature-list">
          <div className="feature-item">
            <h4>Personal Dashboard</h4>
            <p>Manage all your health and wellness activities in one place.</p>
          </div>
          <div className="feature-item">
            <h4>Habit Tracking</h4>
            <p>Track mood, sleep, water intake, and daily wellness goals.</p>
          </div>
          <div className="feature-item">
            <h4>Counseling Booking</h4>
            <p>Book support sessions through a simple student interface.</p>
          </div>
          <div className="feature-item">
            <h4>Easy Access</h4>
            <p>Simple login and smooth navigation across all pages.</p>
          </div>
        </div>
      </div>

      <div className="auth-right">
        <form className="auth-form" onSubmit={handleSubmit}>
          <h2>Create Account</h2>
          <p className="auth-subtitle">Register and access the wellness platform</p>

          {error && <p className="error">{error}</p>}

          <input
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label className="form-label" htmlFor="role">
            Register as
          </label>
          <select
            id="role"
            name="role"
            value={form.role}
            onChange={handleChange}
            required
          >
            <option value="student">Student</option>
            <option value="admin">Admin</option>
          </select>

          <input
            type="password"
            name="password"
            placeholder="Create password"
            value={form.password}
            onChange={handleChange}
            required
          />

          <button type="submit" className="btn">Register</button>

          <p className="auth-footer">
            Already have an account? <Link to="/">Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register;