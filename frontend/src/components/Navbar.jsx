function Navbar({ setPage }) {
  return (
    <nav className="p-6 flex justify-between items-center">
      <h1 className="section-title">
        Chromium Health Risk Platform
      </h1>

      <div className="space-x-3">
        <button onClick={() => setPage("home")} className="btn-primary">
          Home
        </button>
        <button onClick={() => setPage("upload")} className="btn-primary">
          Upload
        </button>
        <button onClick={() => setPage("dashboard")} className="btn-primary">
          Dashboard
        </button>
        <button onClick={() => setPage("about")} className="btn-primary">
          About
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
