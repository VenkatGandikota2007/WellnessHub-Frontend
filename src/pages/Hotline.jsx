import Sidebar from "../components/Sidebar";

function Hotline() {
  return (
    <div className="layout">
      <Sidebar />
      <main className="content">
        <h1>24/7 Crisis Hotline & Chat</h1>
        <div className="card">
          <h3>Immediate Support</h3>
          <p>
            Students can quickly access emergency mental health help and support
            services from this page.
          </p>
          <p><strong>Hotline:</strong> +91 1800-000-111</p>
          <p><strong>Emergency Chat:</strong> Available 24/7</p>
          <p><strong>Confidential:</strong> Your support request stays private.</p>
        </div>
      </main>
    </div>
  );
}

export default Hotline;