import React from "react";

const styles = {
  page: {
    padding: "32px",
    fontFamily: "Inter, system-ui, sans-serif",
    background: "transparent",
    color: "#e5e7eb",
  },
  shell: {
    maxWidth: "1320px",
    margin: "0 auto",
  },
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "28px",
    padding: "18px 22px",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "24px",
    background: "rgba(255,255,255,0.06)",
    backdropFilter: "blur(16px)",
    boxShadow: "0 20px 80px rgba(0,0,0,0.25)",
  },
  brand: { display: "flex", alignItems: "center", gap: "14px" },
  logo: {
    width: "46px",
    height: "46px",
    borderRadius: "16px",
    background: "linear-gradient(135deg, #6366f1, #22c55e)",
    boxShadow: "0 10px 30px rgba(99,102,241,0.35)",
  },
  title: { fontSize: "22px", fontWeight: 800, margin: 0, lineHeight: 1.1 },
  subtitle: { margin: "3px 0 0", color: "#94a3b8", fontSize: "13px" },
  pill: {
    padding: "10px 14px",
    borderRadius: "999px",
    border: "1px solid rgba(255,255,255,0.1)",
    background: "rgba(255,255,255,0.06)",
    color: "#cbd5e1",
    fontSize: "13px",
  },
  hero: {
    display: "grid",
    gridTemplateColumns: "1.4fr 0.8fr",
    gap: "22px",
    marginBottom: "22px",
  },
  heroCard: {
    padding: "28px",
    borderRadius: "28px",
    border: "1px solid rgba(255,255,255,0.08)",
    background: "rgba(255,255,255,0.06)",
    backdropFilter: "blur(16px)",
    boxShadow: "0 18px 70px rgba(0,0,0,0.22)",
  },
  h1: { margin: 0, fontSize: "42px", lineHeight: 1.05, fontWeight: 900 },
  lead: {
    maxWidth: "740px",
    marginTop: "14px",
    color: "#cbd5e1",
    fontSize: "15px",
    lineHeight: 1.7,
  },
  actions: { display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "22px" },
  buttonPrimary: {
    border: "none",
    padding: "12px 18px",
    borderRadius: "14px",
    background: "linear-gradient(135deg, #6366f1, #4f46e5)",
    color: "white",
    fontWeight: 700,
    cursor: "pointer",
    boxShadow: "0 12px 30px rgba(79,70,229,0.35)",
  },
  buttonGhost: {
    border: "1px solid rgba(255,255,255,0.12)",
    padding: "12px 18px",
    borderRadius: "14px",
    background: "rgba(255,255,255,0.05)",
    color: "#e5e7eb",
    fontWeight: 700,
    cursor: "pointer",
  },
  smallPanel: {
    padding: "26px",
    borderRadius: "28px",
    border: "1px solid rgba(255,255,255,0.08)",
    background: "linear-gradient(180deg, rgba(99,102,241,0.18), rgba(255,255,255,0.05))",
    boxShadow: "0 18px 70px rgba(0,0,0,0.22)",
  },
  metricGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "16px",
    marginBottom: "22px",
  },
  metric: {
    padding: "18px",
    borderRadius: "22px",
    border: "1px solid rgba(255,255,255,0.08)",
    background: "rgba(255,255,255,0.05)",
  },
  metricValue: { fontSize: "30px", fontWeight: 900, margin: 0 },
  metricLabel: { margin: "6px 0 0", color: "#94a3b8", fontSize: "13px" },
  layout: {
    display: "grid",
    gridTemplateColumns: "1.2fr 0.8fr",
    gap: "22px",
  },
  section: {
    padding: "22px",
    borderRadius: "28px",
    border: "1px solid rgba(255,255,255,0.08)",
    background: "rgba(255,255,255,0.06)",
    backdropFilter: "blur(16px)",
  },
  sectionTitle: { margin: 0, fontSize: "18px", fontWeight: 800 },
  table: {
    width: "100%",
    borderCollapse: "separate",
    borderSpacing: "0 12px",
    marginTop: "16px",
  },
  row: {
    background: "rgba(15,23,42,0.55)",
    border: "1px solid rgba(255,255,255,0.06)",
  },
  td: { padding: "14px 16px", fontSize: "14px", color: "#e5e7eb" },
  badge: {
    display: "inline-flex",
    alignItems: "center",
    padding: "7px 10px",
    borderRadius: "999px",
    fontSize: "12px",
    fontWeight: 700,
  },
  sidebarCard: {
    padding: "18px",
    borderRadius: "20px",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.08)",
    marginBottom: "14px",
  },
};

function Metric({ value, label }) {
  return (
    <div style={styles.metric}>
      <p style={styles.metricValue}>{value}</p>
      <p style={styles.metricLabel}>{label}</p>
    </div>
  );
}

function StatusBadge({ status }) {
  const map = {
    Open: { bg: "rgba(251,191,36,0.18)", color: "#fbbf24" },
    "In Progress": { bg: "rgba(59,130,246,0.18)", color: "#60a5fa" },
    Resolved: { bg: "rgba(34,197,94,0.18)", color: "#4ade80" },
    Escalated: { bg: "rgba(239,68,68,0.18)", color: "#f87171" },
  };
  const s = map[status] || map.Open;
  return <span style={{ ...styles.badge, background: s.bg, color: s.color }}>{status}</span>;
}

export default function EmployeeDashboard() {
  const grievances = [
    { id: "GRV-1042", title: "Laptop replacement request", status: "In Progress", priority: "High" },
    { id: "GRV-1047", title: "Network access not working", status: "Open", priority: "Medium" },
    { id: "GRV-1051", title: "Delayed leave approval", status: "Resolved", priority: "Low" },
    { id: "GRV-1060", title: "Salary slip mismatch", status: "Escalated", priority: "High" },
  ];

  return (
    <div style={styles.page}>
      <div style={styles.shell}>
        <div style={styles.hero}>
          <div style={styles.heroCard}>
            <div style={styles.pill}>Employee Portal</div>
            <h2 style={styles.h1}>Track and resolve workplace issues in one clean dashboard.</h2>
            <p style={styles.lead}>
              This UI mirrors the workflow from your UML diagrams: submit grievances, monitor status,
              receive notifications, and review resolution updates in a polished employee experience.
            </p>
            <div style={styles.actions}>
              <button style={styles.buttonPrimary}>Submit New Grievance</button>
              <button style={styles.buttonGhost}>Track Status</button>
              <button style={styles.buttonGhost}>View Notifications</button>
            </div>
          </div>

          <div style={styles.smallPanel}>
            <h3 style={{ marginTop: 0, fontSize: "18px" }}>Today’s Snapshot</h3>
            <p style={{ color: "#cbd5e1", lineHeight: 1.6, fontSize: "14px" }}>
              Get a quick overview of open issues, progress, and escalations without opening each ticket.
            </p>
            <div style={{ marginTop: "16px", display: "grid", gap: "12px" }}>
              <div style={styles.sidebarCard}>
                <strong>Next update</strong>
                <div style={{ color: "#cbd5e1", marginTop: "6px" }}>Auto-notification in 2h 15m</div>
              </div>
              <div style={styles.sidebarCard}>
                <strong>SLA health</strong>
                <div style={{ color: "#4ade80", marginTop: "6px" }}>3 grievances within SLA</div>
              </div>
              <div style={styles.sidebarCard}>
                <strong>Assigned to</strong>
                <div style={{ color: "#cbd5e1", marginTop: "6px" }}>HR / SWE / Management</div>
              </div>
            </div>
          </div>
        </div>

        <div style={styles.metricGrid}>
          <Metric value="12" label="Total grievances" />
          <Metric value="4" label="Open items" />
          <Metric value="7" label="Resolved this month" />
        </div>

        <div style={styles.layout}>
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>Recent grievances</h3>
            <table style={styles.table}>
              <thead>
                <tr>
                  {["ID", "Title", "Priority", "Status"].map((h) => (
                    <th key={h} style={{ ...styles.td, textAlign: "left", color: "#94a3b8", fontSize: "12px" }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {grievances.map((g) => (
                  <tr key={g.id} style={styles.row}>
                    <td style={{ ...styles.td, borderTopLeftRadius: "16px", borderBottomLeftRadius: "16px" }}>{g.id}</td>
                    <td style={styles.td}>{g.title}</td>
                    <td style={styles.td}>{g.priority}</td>
                    <td style={{ ...styles.td, borderTopRightRadius: "16px", borderBottomRightRadius: "16px" }}>
                      <StatusBadge status={g.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>Quick actions</h3>
            <div style={{ display: "grid", gap: "12px", marginTop: "16px" }}>
              {[
                "Submit new grievance",
                "Upload evidence",
                "Check assignment details",
                "Open feedback form",
              ].map((item) => (
                <div key={item} style={styles.sidebarCard}>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}