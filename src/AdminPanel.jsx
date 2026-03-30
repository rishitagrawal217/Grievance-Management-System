import React from "react";

const styles = {
  page: {
    padding: "32px",
    fontFamily: "Inter, system-ui, sans-serif",
    background: "transparent",
    color: "#e5e7eb",
  },
  shell: { maxWidth: "1360px", margin: "0 auto" },
  header: {
    marginBottom: "22px",
    padding: "20px 22px",
    borderRadius: "24px",
    border: "1px solid rgba(255,255,255,0.08)",
    background: "rgba(255,255,255,0.06)",
    backdropFilter: "blur(16px)",
  },
  title: { margin: 0, fontSize: "24px", fontWeight: 900 },
  subtitle: { margin: "6px 0 0", color: "#94a3b8", fontSize: "13px" },
  grid: { display: "grid", gridTemplateColumns: "0.85fr 1.05fr 0.8fr", gap: "22px" },
  card: {
    borderRadius: "28px",
    padding: "22px",
    border: "1px solid rgba(255,255,255,0.08)",
    background: "rgba(255,255,255,0.06)",
    backdropFilter: "blur(16px)",
    boxShadow: "0 18px 70px rgba(0,0,0,0.22)",
  },
  queueItem: {
    padding: "14px 16px",
    borderRadius: "18px",
    background: "rgba(15,23,42,0.58)",
    border: "1px solid rgba(255,255,255,0.06)",
    marginTop: "12px",
    cursor: "pointer",
  },
  activeItem: {
    background: "linear-gradient(135deg, rgba(59,130,246,0.22), rgba(124,58,237,0.18))",
    border: "1px solid rgba(96,165,250,0.28)",
  },
  badge: {
    display: "inline-flex",
    padding: "8px 12px",
    borderRadius: "999px",
    fontSize: "12px",
    fontWeight: 800,
  },
  assigneeBox: {
    padding: "14px",
    borderRadius: "18px",
    background: "rgba(15,23,42,0.58)",
    border: "1px solid rgba(255,255,255,0.06)",
    marginTop: "12px",
  },
  buttonRow: { display: "grid", gap: "10px", marginTop: "16px" },
  primary: {
    border: "none",
    padding: "12px 16px",
    borderRadius: "14px",
    background: "linear-gradient(135deg, #ef4444, #f59e0b)",
    color: "white",
    fontWeight: 800,
    cursor: "pointer",
  },
  secondary: {
    border: "1px solid rgba(255,255,255,0.10)",
    padding: "12px 16px",
    borderRadius: "14px",
    background: "rgba(255,255,255,0.04)",
    color: "#e5e7eb",
    fontWeight: 800,
    cursor: "pointer",
  },
  statGrid: { display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "12px", marginTop: "14px" },
  stat: {
    padding: "14px",
    borderRadius: "18px",
    background: "rgba(15,23,42,0.58)",
    border: "1px solid rgba(255,255,255,0.06)",
  },
};

export default function AdminPanel() {
  const queue = [
    { id: "GRV-1060", title: "Salary slip mismatch", priority: "Critical", state: "Escalated" },
    { id: "GRV-1054", title: "Email not syncing", priority: "High", state: "Open" },
    { id: "GRV-1042", title: "Laptop replacement", priority: "High", state: "In Review" },
    { id: "GRV-1039", title: "Cab reimbursement", priority: "Medium", state: "Pending" },
  ];

  return (
    <div style={styles.page}>
      <div style={styles.shell}>
        <div style={styles.header}>
          <h1 style={styles.title}>HR / Management Control Panel</h1>
          <p style={styles.subtitle}>
            Assign grievances, review SLA, approve resolutions, and trigger notifications.
          </p>
        </div>

        <div style={styles.grid}>
          <div style={styles.card}>
            <h3 style={{ marginTop: 0 }}>Grievance queue</h3>
            {queue.map((item, index) => (
              <div key={item.id} style={{ ...styles.queueItem, ...(index === 0 ? styles.activeItem : {}) }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: "10px" }}>
                  <strong>{item.id}</strong>
                  <span style={{ ...styles.badge, background: "rgba(59,130,246,0.16)", color: "#93c5fd" }}>
                    {item.priority}
                  </span>
                </div>
                <div style={{ marginTop: "8px", color: "#cbd5e1", fontSize: "14px" }}>{item.title}</div>
                <div style={{ marginTop: "10px", color: "#4ade80", fontSize: "12px", fontWeight: 800 }}>
                  {item.state}
                </div>
              </div>
            ))}
          </div>

          <div style={styles.card}>
            <h3 style={{ marginTop: 0 }}>Assignment & resolution</h3>
            <div style={styles.assigneeBox}>
              <div style={{ color: "#94a3b8", fontSize: "12px" }}>Selected grievance</div>
              <div style={{ fontSize: "18px", fontWeight: 900, marginTop: "5px" }}>GRV-1060</div>
              <div style={{ color: "#cbd5e1", marginTop: "8px", lineHeight: 1.7, fontSize: "14px" }}>
                Salary slip mismatch with overdue SLA. Needs immediate management review and notification.
              </div>
            </div>

            <div style={styles.statGrid}>
              <div style={styles.stat}>
                <div style={{ color: "#94a3b8", fontSize: "12px" }}>SLA</div>
                <div style={{ fontWeight: 900, marginTop: "6px" }}>Expired</div>
              </div>
              <div style={styles.stat}>
                <div style={{ color: "#94a3b8", fontSize: "12px" }}>Current state</div>
                <div style={{ fontWeight: 900, marginTop: "6px" }}>Escalated</div>
              </div>
              <div style={styles.stat}>
                <div style={{ color: "#94a3b8", fontSize: "12px" }}>Assignee</div>
                <div style={{ fontWeight: 900, marginTop: "6px" }}>Manager</div>
              </div>
              <div style={styles.stat}>
                <div style={{ color: "#94a3b8", fontSize: "12px" }}>Notifications</div>
                <div style={{ fontWeight: 900, marginTop: "6px" }}>Sent</div>
              </div>
            </div>

            <div style={styles.buttonRow}>
              <button style={styles.primary}>Approve resolution</button>
              <button style={styles.secondary}>Reassign grievance</button>
              <button style={styles.secondary}>Escalate again</button>
            </div>
          </div>

          <div style={styles.card}>
            <h3 style={{ marginTop: 0 }}>Operational summary</h3>
            <div style={styles.assigneeBox}>
              <strong>Today’s actions</strong>
              <div style={{ marginTop: "10px", color: "#cbd5e1", lineHeight: 1.75, fontSize: "14px" }}>
                • 18 grievances reviewed
                <br />
                • 7 assignments created
                <br />
                • 5 resolutions approved
                <br />
                • 11 notifications sent
              </div>
            </div>

            <div style={styles.assigneeBox}>
              <strong>System workflow</strong>
              <div style={{ marginTop: "10px", color: "#cbd5e1", lineHeight: 1.75, fontSize: "14px" }}>
                Submit → Validate → Assign → Investigate → Approve → Notify → Close
              </div>
            </div>

            <div style={styles.assigneeBox}>
              <strong>Management note</strong>
              <div style={{ marginTop: "10px", color: "#cbd5e1", lineHeight: 1.75, fontSize: "14px" }}>
                Use this panel to monitor escalations and keep the closure rate high.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}