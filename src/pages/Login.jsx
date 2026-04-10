import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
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
    const user = await login(form.email, form.password);

    if (!user) {
      setError("Invalid email or password");
      return;
    }

    if (user.role !== form.role) {
      setError(`Please login with the correct ${form.role} account.`);
      return;
    }

    navigate(user.role === "admin" ? "/admin-board" : "/student-board");
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <div className="auth-badge">Student Wellness Platform</div>
        <h1>
          Welcome to your <span>Health & Wellness</span> Hub
        </h1>
        <p>
          Access mental health support, fitness programs, nutrition guidance,
          health tracking, counseling booking, and emergency support in one
          modern student platform.
        </p>

        <div className="feature-list">
          <div className="feature-item">
            <h4>Mental Health</h4>
            <p>Mindfulness resources and guided self-help support.</p>
          </div>
          <div className="feature-item">
            <h4>Fitness Plans</h4>
            <p>Daily workouts, yoga sessions, and wellness activities.</p>
          </div>
          <div className="feature-item">
            <h4>Nutrition</h4>
            <p>Healthy meal plans and hydration guidance for students.</p>
          </div>
          <div className="feature-item">
            <h4>24/7 Support</h4>
            <p>Emergency hotline and quick help whenever needed.</p>
          </div>
        </div>
      </div>

      <div className="auth-right">
        <form className="auth-form" onSubmit={handleSubmit}>
          <h2>Student / Admin Login</h2>
          <p className="auth-subtitle">Select your role and sign in to continue.</p>

          {error && <p className="error">{error}</p>}

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={form.password}
            onChange={handleChange}
            required
          />

          <select name="role" value={form.role} onChange={handleChange}>
            <option value="student">Student</option>
            <option value="admin">Admin</option>
          </select>

          <button type="submit" className="btn">Login</button>

          <p className="auth-footer">
            Don’t have an account? <Link to="/register">Register</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;