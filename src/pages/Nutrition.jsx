import Sidebar from "../components/Sidebar";
import ResourceCard from "../components/ResourceCard";

function Nutrition() {
  return (
    <div className="layout">
      <Sidebar />
      <main className="content">
        <h1>Nutrition Guidance</h1>
        <div className="grid">
          <ResourceCard
            title="Healthy Meal Plans"
            description="Balanced meal suggestions for student health and energy."
          />
          <ResourceCard
            title="Diet Tips"
            description="Learn about nutritious food habits and smart eating."
          />
          <ResourceCard
            title="Hydration Guidance"
            description="Understand the importance of water intake and healthy beverages."
          />
        </div>
      </main>
    </div>
  );
}

export default Nutrition;