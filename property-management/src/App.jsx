import { useState } from "react";
import AdminDashboard from "./AdminDashboard";
import CustomerDashboard from "./CustomerDashboard";

function App() {
  const [role, setRole] = useState("");

  if (role === "admin") {
    return <AdminDashboard />;
  }

  if (role === "customer") {
    return <CustomerDashboard />;
  }

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        background: "#f4f6f9",
      }}
    >
      <h1>🏠 Smart Real Estate CRM</h1>
      <h2>Select Your Role</h2>

      <button
        onClick={() => setRole("admin")}
        style={{
          padding: "15px 30px",
          margin: "10px",
          fontSize: "18px",
          background: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
        }}
      >
        Admin Dashboard
      </button>

      <button
        onClick={() => setRole("customer")}
        style={{
          padding: "15px 30px",
          margin: "10px",
          fontSize: "18px",
          background: "#16a34a",
          color: "white",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
        }}
      >
        Customer Dashboard
      </button>
    </div>
  );
}

export default App;