import { useState } from "react";
import Papa from "papaparse";

function UploadData({ setPage, setUploadedData }) {
  const [fileName, setFileName] = useState("");

  const normalize = (key) =>
    key.toLowerCase().replace(/[^a-z]/g, "");

  const handleFile = (file) => {
    setUploadedData(null);

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const rows = results.data;

        if (!rows || rows.length === 0) {
          alert("CSV file is empty");
          return;
        }

        // 🔍 Auto-detect columns
        const headers = Object.keys(rows[0]);
        const colMap = {};

        headers.forEach((h) => {
          const k = normalize(h);
          if (k.includes("chromium")) colMap.chromium = h;
          if (k === "ph") colMap.ph = h;
          if (k.includes("tds")) colMap.tds = h;
        });

        if (!colMap.chromium || !colMap.ph || !colMap.tds) {
          alert(
            "Required columns not found.\nExpected: Chromium, pH, TDS (any unit name allowed)"
          );
          return;
        }

        let chromiumVals = [];
        let phVals = [];
        let tdsVals = [];

        rows.forEach((r) => {
          const c = parseFloat(r[colMap.chromium]);
          const p = parseFloat(r[colMap.ph]);
          const t = parseFloat(r[colMap.tds]);

          if (!isNaN(c)) chromiumVals.push(c);
          if (!isNaN(p)) phVals.push(p);
          if (!isNaN(t)) tdsVals.push(t);
        });

        const avg = (arr) =>
          arr.reduce((a, b) => a + b, 0) / arr.length;

        const chromium = avg(chromiumVals);
        const ph = avg(phVals);
        const tds = avg(tdsVals);

        // ⚙️ Risk logic (unchanged concept)
        let kidneyRisk = "LOW";
        let cancerRisk = "LOW";

        if (chromium > 0.1) kidneyRisk = "HIGH";
        else if (chromium > 0.05) kidneyRisk = "MEDIUM";

        if (chromium > 0.15) cancerRisk = "HIGH";
        else if (chromium > 0.08) cancerRisk = "MEDIUM";

        setUploadedData({
          chromium,
          ph,
          tds,
          kidneyRisk,
          cancerRisk
        });

        setPage("dashboard");
      },
      error: () => alert("Failed to parse CSV")
    });
  };

  return (
    <div className="upload-wrapper fade-in">
      <div className="upload-card">
        <h2>Upload Water Quality Dataset</h2>
        <p>Excel / CSV supported</p>

        <label className="file-box">
          <input
            type="file"
            accept=".csv"
            onChange={(e) => {
              const file = e.target.files[0];
              if (file) {
                setFileName(file.name);
                handleFile(file);
              }
            }}
          />
          <span>{fileName || "Click to upload CSV file"}</span>
        </label>
      </div>
    </div>
  );
}

export default UploadData;
