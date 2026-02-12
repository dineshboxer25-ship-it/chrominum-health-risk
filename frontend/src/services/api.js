export const uploadDataset = async (file) => {
  console.log("Uploading file:", file.name);
  return { status: "success" };
};

export const predictRisk = async (data) => {
  return {
    kidneyRisk: "High",
    cancerRisk: "Medium",
  };
};
