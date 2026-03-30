
import React, { useState } from "react";
import AdminPanel from "./AdminPanel";
import EmployeeDashboard from "./EmployeeDashboard";
import SubmitGrievance from "./SubmitGrievance";
import TrackGrievance from "./TrackGrievance";

const styles = {
  app: {
    minHeight: "100vh",
    fontFamily: "Inter, system-ui, sans-serif",
    background: "linear-gradient(135deg, #0f172a 0%, #111827 50%, #0b1020 100%)",
    color: "#e5e7eb",
  },
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 24px",
    background: "rgba(255,255,255,0.06)",
    backdropFilter: "blur(16px)",
    borderBottom: "1px solid rgba(255,255,255,0.08)",
  },
  navBrand: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  logo: {
    width: "40px",
    height: "40px",
    borderRadius: "12px",
    background: "linear-gradient(135deg, #6366f1, #22c55e)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
    fontSize: "18px",
  },
  navLinks: {
    display: "flex",
    gap: "8px",
  },
  navButton: {
    padding: "10px 16px",
    borderRadius: "12px",
    border: "1px solid rgba(255,255,255,0.10)",
    background: "rgba(255,255,255,0.04)",
    color: "#cbd5e1",
    fontSize: "14px",
    cursor: "pointer",
    transition: "all 0.2s",
    textDecoration: "none",
  },
  activeNavButton: {
    background: "linear-gradient(135deg, #6366f1, #22c55e)",
    color: "white",
    border: "none",
  },
  content: {
    flex: 1,
  },
};

export default function App() {
  const [activeView, setActiveView] = useState("dashboard");

  const renderContent = () => {
    switch (activeView) {
      case "dashboard":
        return <EmployeeDashboard />;
      case "submit":
        return <SubmitGrievance />;
      case "track":
        return <TrackGrievance />;
      case "admin":
        return <AdminPanel />;
      default:
        return <EmployeeDashboard />;
    }
  };

  return (
    <div style={styles.app}>
      <nav style={styles.nav}>
        <div style={styles.navBrand}>
          <div style={styles.logo}>G</div>
          <div>
            <div style={{ fontSize: "18px", fontWeight: "bold", margin: 0 }}>Grievance System</div>
            <div style={{ fontSize: "12px", color: "#94a3b8", margin: "2px 0 0 0" }}>Employee Portal</div>
          </div>
        </div>
        
        <div style={styles.navLinks}>
          <button
            style={{
              ...styles.navButton,
              ...(activeView === "dashboard" ? styles.activeNavButton : {})
            }}
            onClick={() => setActiveView("dashboard")}
          >
            Dashboard
          </button>
          <button
            style={{
              ...styles.navButton,
              ...(activeView === "submit" ? styles.activeNavButton : {})
            }}
            onClick={() => setActiveView("submit")}
          >
            Submit
          </button>
          <button
            style={{
              ...styles.navButton,
              ...(activeView === "track" ? styles.activeNavButton : {})
            }}
            onClick={() => setActiveView("track")}
          >
            Track
          </button>
          <button
            style={{
              ...styles.navButton,
              ...(activeView === "admin" ? styles.activeNavButton : {})
            }}
            onClick={() => setActiveView("admin")}
          >
            Admin
          </button>
        </div>
      </nav>
      
      <div style={styles.content}>
        {renderContent()}
      </div>
    </div>
  );
}