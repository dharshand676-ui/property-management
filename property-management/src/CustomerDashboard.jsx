import "./App.css";

function CustomerDashboard() {
  return (
    <div className="main-content">
      <div className="navbar">
        <h1>Customer Dashboard</h1>
        <div>👤 Customer</div>
      </div>

      <input
        type="text"
        placeholder="🔍 Search Properties..."
        className="search-bar"
      />

      <div className="cards">

        <div className="card blue">
          <h3>🏠 Green Villa</h3>
          <p>📍 Chennai</p>
          <p>₹50 Lakhs</p>
          <button>View Details</button>
        </div>

        <div className="card green">
          <h3>🏢 Sky Residency</h3>
          <p>📍 Tambaram</p>
          <p>₹75 Lakhs</p>
          <button>View Details</button>
        </div>

        <div className="card red">
          <h3>🌅 Lake View Apartment</h3>
          <p>📍 Bangalore</p>
          <p>₹90 Lakhs</p>
          <button>View Details</button>
        </div>

        <div className="card blue">
          <h3>🏡 Royal Garden</h3>
          <p>📍 Hyderabad</p>
          <p>₹65 Lakhs</p>
          <button>View Details</button>
        </div>

        <div className="card green">
          <h3>🏘️ Sunrise Residency</h3>
          <p>📍 Vijayawada</p>
          <p>₹55 Lakhs</p>
          <button>View Details</button>
        </div>

        <div className="card red">
          <h3>🏠 Elite Homes</h3>
          <p>📍 Visakhapatnam</p>
          <p>₹80 Lakhs</p>
          <button>View Details</button>
        </div>

        <div className="card blue">
          <h3>🌴 Palm Residency</h3>
          <p>📍 Goa</p>
          <p>₹1.2 Crore</p>
          <button>View Details</button>
        </div>

        <div className="card green">
          <h3>🏢 Metro Heights</h3>
          <p>📍 Mumbai</p>
          <p>₹2 Crore</p>
          <button>View Details</button>
        </div>

        <div className="card red">
          <h3>🏡 Hill View Villa</h3>
          <p>📍 Ooty</p>
          <p>₹95 Lakhs</p>
          <button>View Details</button>
        </div>

        <div className="card blue">
          <h3>🏠 Dream House</h3>
          <p>📍 Coimbatore</p>
          <p>₹70 Lakhs</p>
          <button>View Details</button>
        </div>

        <div className="card green">
          <h3>🏢 City Residency</h3>
          <p>📍 Pune</p>
          <p>₹85 Lakhs</p>
          <button>View Details</button>
        </div>

        <div className="card red">
          <h3>🏡 Luxury Villa</h3>
          <p>📍 Mysore</p>
          <p>₹1.5 Crore</p>
          <button>View Details</button>
        </div>

      </div>
    </div>
  );
}

export default CustomerDashboard;