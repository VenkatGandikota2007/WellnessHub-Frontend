import Sidebar from "../components/Sidebar";
import ResourceCard from "../components/ResourceCard";

function MentalHealth() {
  return (
    <div className="layout">
      <Sidebar />
      <main className="content">
        <h1>Mental Health Resources</h1>
        <div className="grid">
          <ResourceCard
            title="Mindfulness Exercises"
            description="Practice guided breathing and meditation to reduce stress."
          />
          <ResourceCard
            title="Self-Help Modules"
            description="Read and learn techniques to manage anxiety and improve emotional health."
          />
          <ResourceCard
            title="Psychoeducational Articles"
            description="Understand stress, depression, motivation, and healthy coping strategies."
          />
        </div>
      </main>
    </div>
  );
}

export default MentalHealth;