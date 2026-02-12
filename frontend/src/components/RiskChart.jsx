import { Bar } from "react-chartjs-2";
import "chart.js/auto";

function RiskChart({ data }) {
  // WHO safe limits
  const limits = {
    chromium: 0.05,
    ph: 7.0,
    tds: 500
  };

  // Normalize values (% of limit)
  const normalizedData = [
    (data.chromium / limits.chromium) * 100,
    (data.ph / limits.ph) * 100,
    (data.tds / limits.tds) * 100
  ];

  const chartData = {
    labels: ["Chromium (% limit)", "pH (% limit)", "TDS (% limit)"],
    datasets: [
      {
        label: "Water Quality (% of Safe Limit)",
        data: normalizedData,
        backgroundColor: ["#dc2626", "#2563eb", "#16a34a"],
        borderRadius: 10
      }
    ]
  };

  const options = {
    scales: {
      y: {
        beginAtZero: true,
        max: 300,
        title: {
          display: true,
          text: "% of WHO Safe Limit"
        }
      }
    }
  };

  return (
    <div className="card fade-in">
      <h3>Water Quality Analysis</h3>
      <Bar data={chartData} options={options} />
    </div>
  );
}

export default RiskChart;
