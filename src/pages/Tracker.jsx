import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

function Tracker() {
  const { user } = useAuth();
  const [tracker, setTracker] = useState({
    mood: "",
    sleep: "",
    water: ""
  });
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    if (user && user.id) {
      const fetchLogs = async () => {
        try {
          const response = await api.get(`/wellness/${user.id}`);
          setLogs(response.data.reverse()); // Show newest first
        } catch (error) {
          console.error("Failed to fetch logs", error);
        }
      };
      fetchLogs();
    }
  }, [user]);

  const handleChange = (e) => {
    setTracker({ ...tracker, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      alert("Please login first");
      return;
    }
    try {
      const wellnessData = {
        activity: tracker.mood,
        sleepHours: parseFloat(tracker.sleep),
        hydration: parseFloat(tracker.water),
        score: 0,
        energy: 0,
        date: new Date().toISOString().split('T')[0],
        user: { id: user.id }
      };
      const response = await api.post('/wellness', wellnessData);
      setLogs([response.data, ...logs]);
      alert("Health details saved successfully to backend!");
      setTracker({ mood: "", sleep: "", water: "" });
    } catch (error) {
      console.error("Failed to save data", error);
      alert("Failed to save health details");
    }
  };

  return (
    <div className="layout">
      <Sidebar />
      <main className="content">
        <h1>Health Tracker</h1>
        <form className="tracker-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="mood"
            placeholder="Mood (Happy / Stressed / Calm)"
            value={tracker.mood}
            onChange={handleChange}
            required
          />
          <input
            type="number"
            name="sleep"
            placeholder="Sleep hours"
            value={tracker.sleep}
            onChange={handleChange}
            required
          />
          <input
            type="number"
            name="water"
            placeholder="Water intake (glasses)"
            value={tracker.water}
            onChange={handleChange}
            required
          />
          <button className="btn" type="submit">Save Tracker</button>
        </form>

        <div className="logs-section" style={{ marginTop: '2rem' }}>
          <h2>Past Logs</h2>
          {logs.length === 0 ? (
            <p>No past wellness logs found.</p>
          ) : (
            <div className="logs-list">
              {logs.map((log) => (
                <div key={log.id} className="log-card" style={{ background: '#fcfcfc', padding: '1rem', borderRadius: '8px', border: '1px solid #eee', marginBottom: '1rem' }}>
                  <h4>Date: {log.date}</h4>
                  <p><strong>Mood:</strong> {log.activity}</p>
                  <p><strong>Sleep:</strong> {log.sleepHours} hours</p>
                  <p><strong>Water:</strong> {log.hydration} glasses</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default Tracker;