import React, { useState } from "react";

const styles = {
  page: {
    padding: "32px",
    fontFamily: "Inter, system-ui, sans-serif",
    background: "transparent",
    color: "#e5e7eb",
  },
  shell: { maxWidth: "1240px", margin: "0 auto" },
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
  grid: { display: "grid", gridTemplateColumns: "0.95fr 1.05fr", gap: "22px" },
  card: {
    borderRadius: "28px",
    padding: "24px",
    border: "1px solid rgba(255,255,255,0.08)",
    background: "rgba(255,255,255,0.06)",
    backdropFilter: "blur(16px)",
    boxShadow: "0 18px 70px rgba(0,0,0,0.22)",
  },
  searchRow: { display: "flex", gap: "12px", marginTop: "16px" },
  input: {
    flex: 1,
    height: "50px",
    borderRadius: "14px",
    border: "1px solid rgba(255,255,255,0.10)",
    background: "rgba(15,23,42,0.65)",
    color: "#e5e7eb",
    padding: "0 14px",
    outline: "none",
  },
  button: {
    border: "none",
    borderRadius: "14px",
    padding: "0 18px",
    background: "linear-gradient(135deg, #10b981, #06b6d4)",
    color: "white",
    fontWeight: 800,
    cursor: "pointer",
  },
  pill: {
    display: "inline-flex",
    padding: "8px 12px",
    borderRadius: "999px",
    background: "rgba(16,185,129,0.16)",
    color: "#6ee7b7",
    fontSize: "12px",
    fontWeight: 700,
  },
  statusGrid: { display: "grid", gap: "12px", marginTop: "18px" },
  step: {
    padding: "14px 16px",
    borderRadius: "18px",
    background: "rgba(15,23,42,0.56)",
    border: "1px solid rgba(255,255,255,0.06)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  stepLabel: { fontWeight: 700 },
  stepMeta: { color: "#94a3b8", fontSize: "13px" },
  box: {
    padding: "16px",
    borderRadius: "18px",
    marginTop: "14px",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.08)",
  },
  timeline: {
    display: "grid",
    gap: "14px",
    marginTop: "18px",
  },
  timelineItem: {
    padding: "14px 16px",
    borderRadius: "18px",
    background: "rgba(15,23,42,0.56)",
    border: "1px solid rgba(255,255,255,0.06)",
  },
};

export default function TrackGrievance() {
  const [query, setQuery] = useState("GRV-1042");

  const steps = [
    { name: "Submitted", meta: "Employee created the grievance", active: true },
    { name: "Assigned", meta: "Sent to HR / SWE", active: true },
    { name: "In Review", meta: "Manager reviewing evidence", active: true },
    { name: "Resolved", meta: "Waiting for closure", active: false },
  ];

  return (
    <div style={styles.page}>
      <div style={styles.shell}>
        <div style={styles.header}>
          <h1 style={styles.title}>Track Grievance Status</h1>
          <p style={styles.subtitle}>Search any ticket and see assignment, state transitions, and updates.</p>
        </div>

        <div style={styles.grid}>
          <div style={styles.card}>
            <div style={styles.pill}>Tracking ID</div>
            <div style={styles.searchRow}>
              <input
                style={styles.input}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Enter grievance ID"
              />
              <button style={styles.button}>Search</button>
            </div>

            <div style={styles.box}>
              <strong>{query}</strong>
              <div style={{ marginTop: "6px", color: "#cbd5e1", fontSize: "14px", lineHeight: 1.7 }}>
                Network access issue routed to SWE. Current state: In Review. Notification sent after assignment.
              </div>
            </div>

            <div style={styles.statusGrid}>
              {steps.map((step) => (
                <div key={step.name} style={styles.step}>
                  <div>
                    <div style={styles.stepLabel}>{step.name}</div>
                    <div style={styles.stepMeta}>{step.meta}</div>
                  </div>
                  <div style={{ color: step.active ? "#4ade80" : "#94a3b8", fontWeight: 800 }}>
                    {step.active ? "●" : "○"}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={styles.card}>
            <h2 style={{ marginTop: 0, fontSize: "18px" }}>Ticket details</h2>
            <div style={styles.box}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div>
                  <div style={{ color: "#94a3b8", fontSize: "12px" }}>Category</div>
                  <div style={{ fontWeight: 800, marginTop: "4px" }}>Technical</div>
                </div>
                <div>
                  <div style={{ color: "#94a3b8", fontSize: "12px" }}>Priority</div>
                  <div style={{ fontWeight: 800, marginTop: "4px" }}>High</div>
                </div>
                <div>
                  <div style={{ color: "#94a3b8", fontSize: "12px" }}>Assigned To</div>
                  <div style={{ fontWeight: 800, marginTop: "4px" }}>HR / SWE</div>
                </div>
                <div>
                  <div style={{ color: "#94a3b8", fontSize: "12px" }}>SLA</div>
                  <div style={{ fontWeight: 800, marginTop: "4px" }}>2h 15m remaining</div>
                </div>
              </div>
            </div>

            <h3 style={{ marginTop: "20px" }}>Event log</h3>
            <div style={styles.timeline}>
              <div style={styles.timelineItem}>
                <strong>12:10 PM</strong>
                <div style={{ color: "#cbd5e1", marginTop: "6px", fontSize: "14px" }}>
                  Grievance submitted by employee.
                </div>
              </div>
              <div style={styles.timelineItem}>
                <strong>12:15 PM</strong>
                <div style={{ color: "#cbd5e1", marginTop: "6px", fontSize: "14px" }}>
                  Assignment created and notification sent.
                </div>
              </div>
              <div style={styles.timelineItem}>
                <strong>01:05 PM</strong>
                <div style={{ color: "#cbd5e1", marginTop: "6px", fontSize: "14px" }}>
                  SWE started investigation and updated state.
                </div>
              </div>
            </div>

            <div style={styles.box}>
              <strong>Employee feedback</strong>
              <div style={{ color: "#cbd5e1", fontSize: "14px", marginTop: "8px", lineHeight: 1.6 }}>
                Once resolved, the employee can rate the resolution and close the grievance.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}