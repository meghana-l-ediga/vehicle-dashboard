function Home() {
  return (
    <div>
      
      {/* Hero Section */}
      <div className="hero">
        <h1>🚗 Mini Vehicle Portal</h1>
        <p>
          Manage vehicles efficiently with search, sorting,
          pagination, dynamic routing, and modern UI.
        </p>
      </div>

      {/* Features Section */}
      <div className="features">

        <div className="feature-card">
          <h3>🔍 Smart Search</h3>
          <p>Instant vehicle filtering with dynamic state updates.</p>
        </div>

        <div className="feature-card">
          <h3>📊 Advanced Sorting</h3>
          <p>Sort vehicles alphabetically with ease.</p>
        </div>

        <div className="feature-card">
          <h3>⚡ Dynamic Routing</h3>
          <p>Each vehicle has its own dynamic detail page.</p>
        </div>

        <div className="feature-card">
          <h3>🎨 Dark Mode</h3>
          <p>Toggle between light and dark theme instantly.</p>
        </div>

      </div>

    </div>
  );
}

export default Home;
