import Sidebar from "../components/Sidebar";
import { FaHeart, FaRunning, FaAppleAlt, FaSmile } from "react-icons/fa";

function Dashboard() {
  return (
    <div className="layout">
      <Sidebar />

      <main className="content">
        <h1>Wellness Dashboard</h1>
        <p>Track your health, fitness, and mental well-being in one place.</p>

        {/* Stats Cards */}
        <div className="stats">
          <div className="stat-card">
            <FaSmile />
            <h3>Mood</h3>
            <p>Happy 😊</p>
          </div>

          <div className="stat-card">
            <FaRunning />
            <h3>Activity</h3>
            <p>6,500 Steps</p>
          </div>

          <div className="stat-card">
            <FaAppleAlt />
            <h3>Nutrition</h3>
            <p>Healthy Diet</p>
          </div>

          <div className="stat-card">
            <FaHeart />
            <h3>Health Score</h3>
            <p>85%</p>
          </div>
        </div>

        {/* Progress Section */}
        <div className="progress-section">
          <h2>Daily Progress</h2>

          <div className="progress-bar">
            <span>Sleep</span>
            <div className="bar">
              <div className="fill" style={{ width: "70%" }}></div>
            </div>
          </div>

          <div className="progress-bar">
            <span>Water Intake</span>
            <div className="bar">
              <div className="fill" style={{ width: "60%" }}></div>
            </div>
          </div>

          <div className="progress-bar">
            <span>Exercise</span>
            <div className="bar">
              <div className="fill" style={{ width: "80%" }}></div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;