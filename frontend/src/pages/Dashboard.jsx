import RiskResult from "../components/RiskResult";
import RiskChart from "../components/RiskChart";
import MapView from "../components/MapView";

function Dashboard({ uploadedData }) {
  if (!uploadedData) {
    return (
      <div className="center-page">
        <h2>Please upload a dataset to view analysis</h2>
      </div>
    );
  }

  return (
    <div className="p-10 fade-in">
      <h2 className="section-title">Health Risk Dashboard</h2>

      <div className="dashboard-grid mt-8">
        <RiskResult data={uploadedData} />
        <RiskChart data={uploadedData} />
        <MapView />
      </div>
    </div>
  );
}

export default Dashboard;
