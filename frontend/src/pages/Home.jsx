function Home() {
  return (
    <div className="center-page fade-in">
      <div>
        <h1 className="section-title">
          AI-Driven Chromium Health Risk Intelligence
        </h1>

        <p className="mt-4 mb-10">
          Predict kidney and cancer risks caused by chromium contamination
          using advanced machine learning.
        </p>

        <div className="dashboard-grid">
          <div className="card">
            <h3>Data Collection</h3>
            <p>Water quality & industrial discharge</p>
          </div>

          <div className="card">
            <h3>ML Prediction</h3>
            <p>Random Forest risk analysis</p>
          </div>

          <div className="card">
            <h3>Early Alerts</h3>
            <p>Protect communities early</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
