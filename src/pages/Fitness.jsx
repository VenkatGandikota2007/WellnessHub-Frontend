import Sidebar from "../components/Sidebar";
import ResourceCard from "../components/ResourceCard";

function Fitness() {
  return (
    <div className="layout">
      <Sidebar />
      <main className="content">
        <h1>Fitness & Wellness Programs</h1>
        <div className="grid">
          <ResourceCard
            title="Daily Exercise"
            description="Simple daily workouts for students to stay active."
          />
          <ResourceCard
            title="Yoga Sessions"
            description="Improve flexibility, focus, and relaxation with yoga."
          />
          <ResourceCard
            title="Campus Wellness Activities"
            description="Join fitness challenges and group wellness events."
          />
        </div>
      </main>
    </div>
  );
}

export default Fitness;