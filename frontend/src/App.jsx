import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Upload from "./pages/Upload";
import Dashboard from "./pages/Dashboard";
import About from "./pages/About";

function App() {
  const [page, setPage] = useState("home");
  const [uploadedData, setUploadedData] = useState(null);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar setPage={setPage} />

      <div className="flex-grow">
        {page === "home" && <Home />}
        {page === "upload" && (
          <Upload setPage={setPage} setUploadedData={setUploadedData} />
        )}
        {page === "dashboard" && (
          <Dashboard uploadedData={uploadedData} />
        )}
        {page === "about" && <About />}
      </div>

      <Footer />
    </div>
  );
}

export default App;
