import { useState } from "react";
import Sidebar from "../components/Sidebar";

function Counseling() {
  const [form, setForm] = useState({
    name: "",
    date: "",
    concern: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Counseling session booked successfully");
    setForm({ name: "", date: "", concern: "" });
  };

  return (
    <div className="layout">
      <Sidebar />
      <main className="content">
        <h1>Counseling Session Booking</h1>
        <form className="tracker-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Student name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            required
          />
          <textarea
            name="concern"
            placeholder="Write your concern"
            value={form.concern}
            onChange={handleChange}
            required
          />
          <button className="btn" type="submit">Book Session</button>
        </form>
      </main>
    </div>
  );
}

export default Counseling;