import "./App.css";

function AdminDashboard() {
  return (
    <div className="container">
      <div className="sidebar">
        <h1>Real Estate CRM</h1>
        <hr />
        <h3>🏠 Dashboard</h3>
        <h3>🏢 Properties</h3>
        <h3>👥 Leads</h3>
        <h3>📅 Follow Ups</h3>
        <h3>📊 Reports</h3>
      </div>

      <div className="main-content">
        <div className="navbar">
          <h1>Admin Dashboard</h1>
          <div>🔔 Notifications | 👤 Admin</div>
        </div>

        <input
          type="text"
          placeholder="🔍 Search Properties..."
          className="search-bar"
        />

        <div className="cards">
          <div className="card blue">
            <h3>Total Properties</h3>
            <h2>120</h2>
          </div>

          <div className="card green">
            <h3>Available</h3>
            <h2>85</h2>
          </div>

          <div className="card red">
            <h3>Sold</h3>
            <h2>35</h2>
          </div>
        </div>

        <div className="form-container">
          <h2>Add Property</h2>

          <input type="text" placeholder="Property Name" />
          <textarea placeholder="Description"></textarea>
          <input type="text" placeholder="Location" />
          <input type="number" placeholder="Price" />
          <input type="text" placeholder="Amenities" />

          <input type="file" />
          <br /><br />

          <button>Save Property</button>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;