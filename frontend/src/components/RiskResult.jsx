function RiskResult({ data }) {
  return (
    <div className="card fade-in">
      <h3>Health Risk Prediction</h3>

      <div className={`alert-${data.kidneyRisk.toLowerCase()}`}>
        Kidney Risk: {data.kidneyRisk}
      </div>

      <div className={`alert-${data.cancerRisk.toLowerCase()} mt-3`}>
        Cancer Risk: {data.cancerRisk}
      </div>
    </div>
  );
}

export default RiskResult;
