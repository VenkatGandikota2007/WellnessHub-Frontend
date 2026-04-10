import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import Sidebar from "../components/Sidebar";
import { FaSmile, FaRunning, FaAppleAlt, FaHeartbeat } from "react-icons/fa";

function StudentBoard() {
  const { user } = useAuth();
  const initialEvents = [
    { id: 1, title: "Yoga Workshop", description: "Mindful stretching and breathing." },
    { id: 2, title: "Nutrition Talk", description: "Healthy meal planning for students." },
    { id: 3, title: "Stress Relief Session", description: "Guided relaxation and calm." }
  ];

  const initialResources = [
    { id: 1, title: "Fitness Plan", description: "Weekly workout routine for beginners." },
    { id: 2, title: "Meal Guide", description: "Balanced student meal ideas." },
    { id: 3, title: "Mental Wellness Pack", description: "Self-care tips and journal prompts." }
  ];

  const [events, setEvents] = useState([]);
  const [resources, setResources] = useState([]);
  const [bookedEvents, setBookedEvents] = useState([]);
  const [bookedResources, setBookedResources] = useState([]);

  useEffect(() => {
    const adminEvents = JSON.parse(localStorage.getItem("adminEvents")) || [];
    const adminResources = JSON.parse(localStorage.getItem("adminResources")) || [];
    setEvents([...initialEvents, ...adminEvents]);
    setResources([...initialResources, ...adminResources]);
  }, []);

  useEffect(() => {
    const userEmail = user?.email || "guest";
    const savedEvents = JSON.parse(localStorage.getItem(`bookedEvents_${userEmail}`)) || [];
    const savedResources = JSON.parse(localStorage.getItem(`bookedResources_${userEmail}`)) || [];
    setBookedEvents(savedEvents);
    setBookedResources(savedResources);
  }, [user]);

  useEffect(() => {
    const userEmail = user?.email || "guest";
    localStorage.setItem(`bookedEvents_${userEmail}`, JSON.stringify(bookedEvents));
  }, [bookedEvents, user]);

  useEffect(() => {
    const userEmail = user?.email || "guest";
    localStorage.setItem(`bookedResources_${userEmail}`, JSON.stringify(bookedResources));
  }, [bookedResources, user]);

  const handleBookEvent = (event) => {
    if (bookedEvents.some((item) => item.id === event.id)) return;
    setBookedEvents([...bookedEvents, event]);
  };

  const handleBookResource = (resource) => {
    if (bookedResources.some((item) => item.id === resource.id)) return;
    setBookedResources([...bookedResources, resource]);
  };

  return (
    <div className="layout">
      <Sidebar />
      <main className="content">
        <h1>Student Board</h1>
        <p>Choose wellness events and resources, then book what helps you most.</p>

        <div className="stats">
          <div className="stat-card">
            <FaSmile />
            <h3>Booked Events</h3>
            <p>{bookedEvents.length}</p>
          </div>
          <div className="stat-card">
            <FaRunning />
            <h3>Booked Resources</h3>
            <p>{bookedResources.length}</p>
          </div>
          <div className="stat-card">
            <FaAppleAlt />
            <h3>Wellness Plan</h3>
            <p>Simple daily check-ins.</p>
          </div>
          <div className="stat-card">
            <FaHeartbeat />
            <h3>Student Focus</h3>
            <p>Improving every day.</p>
          </div>
        </div>

        <div className="grid">
          <div className="card">
            <h2>Available Events</h2>
            {events.map((event) => (
              <div key={event.id} className="event-card">
                <h3>{event.title}</h3>
                <p>{event.description}</p>
                <button
                  className="btn"
                  disabled={bookedEvents.some((item) => item.id === event.id)}
                  onClick={() => handleBookEvent(event)}
                >
                  {bookedEvents.some((item) => item.id === event.id) ? "Booked" : "Book Event"}
                </button>
              </div>
            ))}
          </div>

          <div className="card">
            <h2>Available Resources</h2>
            {resources.map((resource) => (
              <div key={resource.id} className="event-card">
                <h3>{resource.title}</h3>
                <p>{resource.description}</p>
                <button
                  className="btn"
                  disabled={bookedResources.some((item) => item.id === resource.id)}
                  onClick={() => handleBookResource(resource)}
                >
                  {bookedResources.some((item) => item.id === resource.id)
                    ? "Added"
                    : "Add Resource"}
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="grid">
          <div className="card booked-section">
            <h2>✅ My Booked Events</h2>
            {bookedEvents.length === 0 ? (
              <p className="empty-message">No events booked yet. Choose from available events above!</p>
            ) : (
              <div className="booked-list">
                {bookedEvents.map((event) => (
                  <div key={event.id} className="booked-item">
                    <h4>{event.title}</h4>
                    <p>{event.description}</p>
                    <button
                      className="btn btn-danger"
                      onClick={() => setBookedEvents(bookedEvents.filter((e) => e.id !== event.id))}
                    >
                      Cancel Booking
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="card booked-section">
            <h2>📚 My Resources</h2>
            {bookedResources.length === 0 ? (
              <p className="empty-message">No resources added yet. Add resources from the list above!</p>
            ) : (
              <div className="booked-list">
                {bookedResources.map((resource) => (
                  <div key={resource.id} className="booked-item">
                    <h4>{resource.title}</h4>
                    <p>{resource.description}</p>
                    <button
                      className="btn btn-danger"
                      onClick={() => setBookedResources(bookedResources.filter((r) => r.id !== resource.id))}
                    >
                      Remove Resource
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="progress-section">
          <h2>Your Wellness Progress</h2>
          <p>Track your engagement with wellness activities.</p>

          <div className="progress-bar">
            <span>Event bookings: {bookedEvents.length} event(s)</span>
            <div className="bar">
              <div
                className="fill"
                style={{ width: `${Math.min(bookedEvents.length * 30, 100)}%` }}
              ></div>
            </div>
          </div>

          <div className="progress-bar">
            <span>Resource collections: {bookedResources.length} resource(s)</span>
            <div className="bar">
              <div
                className="fill"
                style={{ width: `${Math.min(bookedResources.length * 30, 100)}%` }}
              ></div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default StudentBoard;
