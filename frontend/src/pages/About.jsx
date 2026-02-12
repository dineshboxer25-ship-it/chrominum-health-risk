function About() {
  return (
    <div className="p-10 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">About This Project</h2>

      <p className="text-gray-700 mb-4">
        This project focuses on predicting kidney and cancer risks caused by
        chromium contamination in groundwater from tannery industrial discharge
        in the Ranipet and Vellore regions.
      </p>

      <p className="text-gray-700 mb-4">
        The system uses machine learning to analyze water quality data and
        convert it into actionable health risk insights.
      </p>

      <p className="text-gray-700">
        This platform helps communities, researchers, and authorities
        understand pollution impact and take preventive actions.
      </p>
    </div>
  );
}

export default About;
