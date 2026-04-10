import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import api from "../api/axios";
import { FaUsers, FaChartLine, FaClipboardList, FaShieldAlt } from "react-icons/fa";

function AdminBoard() {
  const [resources, setResources] = useState([]);
  const [events, setEvents] = useState([]);
  const [resourceForm, setResourceForm] = useState({ title: "", description: "" });
  const [eventForm, setEventForm] = useState({ title: "", description: "" });
  const [users, setUsers] = useState([]);
  const [userPerformances, setUserPerformances] = useState({});

  const countEventBookings = (eventId) => {
    return users.reduce((count, user) => {
      if (user.role === "admin") return count;
      const bookedEvents = JSON.parse(localStorage.getItem(`bookedEvents_${user.email}`)) || [];
      return count + bookedEvents.filter((item) => item.id === eventId).length;
    }, 0);
  };

  const countResourceBookings = (resourceId) => {
    return users.reduce((count, user) => {
      if (user.role === "admin") return count;
      const bookedResources = JSON.parse(localStorage.getItem(`bookedResources_${user.email}`)) || [];
      return count + bookedResources.filter((item) => item.id === resourceId).length;
    }, 0);
  };

  useEffect(() => {
    const savedResources = JSON.parse(localStorage.getItem("adminResources")) || [];
    const savedEvents = JSON.parse(localStorage.getItem("adminEvents")) || [];
    setResources(savedResources);
    setEvents(savedEvents);

    const fetchUsers = async () => {
      try {
        const response = await api.get('/admin/users');
        setUsers(response.data);
        
        // Calculate performance for each user
        const performances = {};
        response.data.forEach((user) => {
          if (user.role !== "admin") {
            const userBookedEvents = JSON.parse(localStorage.getItem(`bookedEvents_${user.email}`)) || [];
            const userBookedResources = JSON.parse(localStorage.getItem(`bookedResources_${user.email}`)) || [];
            performances[user.email] = {
              bookedEvents: userBookedEvents.length,
              bookedResources: userBookedResources.length,
              totalEngagement: userBookedEvents.length + userBookedResources.length
            };
          }
        });
        setUserPerformances(performances);
      } catch (error) {
        console.error("Failed to fetch users", error);
      }
    };
    
    fetchUsers();
  }, []);

  useEffect(() => {
    localStorage.setItem("adminResources", JSON.stringify(resources));
  }, [resources]);

  useEffect(() => {
    localStorage.setItem("adminEvents", JSON.stringify(events));
  }, [events]);

  const handleResourceChange = (e) => {
    setResourceForm({ ...resourceForm, [e.target.name]: e.target.value });
  };

  const handleEventChange = (e) => {
    setEventForm({ ...eventForm, [e.target.name]: e.target.value });
  };

  const addResource = (e) => {
    e.preventDefault();
    if (!resourceForm.title || !resourceForm.description) return;
    setResources([...resources, { id: Date.now(), ...resourceForm }]);
    setResourceForm({ title: "", description: "" });
  };

  const addEvent = (e) => {
    e.preventDefault();
    if (!eventForm.title || !eventForm.description) return;
    setEvents([...events, { id: Date.now(), ...eventForm }]);
    setEventForm({ title: "", description: "" });
  };

  return (
    <div className="layout">
      <Sidebar />
      <main className="content">
        <h1>Admin Board</h1>
        <p>Manage student wellness activity, publish resources, and monitor student engagement.</p>

        <div className="stats">
          <div className="stat-card">
            <FaUsers />
            <h3>Active Students</h3>
            <p>1,240 active accounts</p>
          </div>
          <div className="stat-card">
            <FaChartLine />
            <h3>Events Published</h3>
            <p>{events.length}</p>
          </div>
          <div className="stat-card">
            <FaClipboardList />
            <h3>Resources Available</h3>
            <p>{resources.length}</p>
          </div>
          <div className="stat-card">
            <FaShieldAlt />
            <h3>Student Analysis</h3>
            <p>Wellness metrics updated</p>
          </div>
        </div>

        <div className="grid">
          <div className="card">
            <h2>Add New Resource</h2>
            <form className="tracker-form" onSubmit={addResource}>
              <input
                type="text"
                name="title"
                placeholder="Resource title"
                value={resourceForm.title}
                onChange={handleResourceChange}
                required
              />
              <textarea
                name="description"
                placeholder="Resource description"
                value={resourceForm.description}
                onChange={handleResourceChange}
                required
              />
              <button type="submit" className="btn">Add Resource</button>
            </form>
            {resources.map((resource) => (
              <div key={resource.id} className="event-card">
                <h3>{resource.title}</h3>
                <p>{resource.description}</p>
                <p className="small-text">Booked by {countResourceBookings(resource.id)} student(s)</p>
              </div>
            ))}
          </div>

          <div className="card">
            <h2>Create New Event</h2>
            <form className="tracker-form" onSubmit={addEvent}>
              <input
                type="text"
                name="title"
                placeholder="Event title"
                value={eventForm.title}
                onChange={handleEventChange}
                required
              />
              <textarea
                name="description"
                placeholder="Event description"
                value={eventForm.description}
                onChange={handleEventChange}
                required
              />
              <button type="submit" className="btn">Add Event</button>
            </form>
            {events.map((event) => (
              <div key={event.id} className="event-card">
                <h3>{event.title}</h3>
                <p>{event.description}</p>
                <p className="small-text">Booked by {countEventBookings(event.id)} student(s)</p>
              </div>
            ))}
          </div>
        </div>

        <div className="progress-section">
          <h2>Student Monitoring</h2>
          <p>Review student wellness trends and quickly identify needs.</p>

          <div className="progress-bar">
            <span>Average Wellness Score</span>
            <div className="bar">
              <div className="fill" style={{ width: "78%" }}></div>
            </div>
          </div>
          <div className="progress-bar">
            <span>Program Engagement</span>
            <div className="bar">
              <div className="fill" style={{ width: "86%" }}></div>
            </div>
          </div>
          <div className="progress-bar">
            <span>Resource Adoption</span>
            <div className="bar">
              <div className="fill" style={{ width: "72%" }}></div>
            </div>
          </div>
        </div>

        <div className="card">
          <h2>🎓 All Users & Performance</h2>
          <p>Monitor student engagement and track their wellness activities.</p>
          <div className="users-list">
            <table className="users-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Booked Events</th>
                  <th>Booked Resources</th>
                  <th>Total Engagement</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.email}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>
                      <span className={`badge badge-${user.role}`}>
                        {user.role}
                      </span>
                    </td>
                    <td>{userPerformances[user.email]?.bookedEvents || 0}</td>
                    <td>{userPerformances[user.email]?.bookedResources || 0}</td>
                    <td>
                      <strong>{userPerformances[user.email]?.totalEngagement || 0}</strong>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

export default AdminBoard;
