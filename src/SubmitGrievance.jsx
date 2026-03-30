import React, { useState } from "react";

const styles = {
  page: {
    padding: "32px",
    fontFamily: "Inter, system-ui, sans-serif",
    background: "transparent",
    color: "#e5e7eb",
  },
  shell: { maxWidth: "1180px", margin: "0 auto" },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "16px",
    marginBottom: "24px",
    padding: "18px 22px",
    borderRadius: "24px",
    border: "1px solid rgba(255,255,255,0.08)",
    background: "rgba(255,255,255,0.06)",
    backdropFilter: "blur(16px)",
  },
  title: { margin: 0, fontSize: "24px", fontWeight: 900 },
  subtitle: { margin: "6px 0 0", color: "#94a3b8", fontSize: "13px" },
  badge: {
    padding: "10px 14px",
    borderRadius: "999px",
    background: "rgba(59,130,246,0.16)",
    color: "#93c5fd",
    fontWeight: 700,
    fontSize: "13px",
  },
  grid: { display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: "22px" },
  card: {
    borderRadius: "28px",
    padding: "26px",
    border: "1px solid rgba(255,255,255,0.08)",
    background: "rgba(255,255,255,0.06)",
    backdropFilter: "blur(16px)",
    boxShadow: "0 18px 70px rgba(0,0,0,0.22)",
  },
  formGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  label: { fontSize: "13px", color: "#cbd5e1", fontWeight: 700 },
  input: {
    height: "48px",
    borderRadius: "14px",
    border: "1px solid rgba(255,255,255,0.10)",
    background: "rgba(15,23,42,0.65)",
    color: "#e5e7eb",
    padding: "0 14px",
    outline: "none",
  },
  select: {
    height: "48px",
    borderRadius: "14px",
    border: "1px solid rgba(255,255,255,0.10)",
    background: "rgba(15,23,42,0.65)",
    color: "#e5e7eb",
    padding: "0 14px",
    outline: "none",
  },
  textarea: {
    minHeight: "140px",
    borderRadius: "16px",
    border: "1px solid rgba(255,255,255,0.10)",
    background: "rgba(15,23,42,0.65)",
    color: "#e5e7eb",
    padding: "14px",
    outline: "none",
    resize: "vertical",
  },
  buttonRow: { display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "18px" },
  primary: {
    border: "none",
    borderRadius: "14px",
    padding: "12px 18px",
    background: "linear-gradient(135deg, #2563eb, #7c3aed)",
    color: "white",
    fontWeight: 800,
    cursor: "pointer",
    boxShadow: "0 12px 30px rgba(37,99,235,0.35)",
  },
  secondary: {
    border: "1px solid rgba(255,255,255,0.10)",
    borderRadius: "14px",
    padding: "12px 18px",
    background: "rgba(255,255,255,0.04)",
    color: "#e5e7eb",
    fontWeight: 800,
    cursor: "pointer",
  },
  sideBox: {
    borderRadius: "22px",
    padding: "18px",
    marginTop: "14px",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.08)",
  },
  checklistItem: {
    padding: "12px 14px",
    borderRadius: "14px",
    background: "rgba(15,23,42,0.55)",
    border: "1px solid rgba(255,255,255,0.06)",
    marginTop: "10px",
    color: "#dbeafe",
  },
};

export default function SubmitGrievance() {
  const [form, setForm] = useState({
    title: "",
    category: "Workplace",
    priority: "High",
    department: "HR",
  });

  return (
    <div style={styles.page}>
      <div style={styles.shell}>
        <div style={styles.header}>
          <div>
            <h1 style={styles.title}>Submit Grievance</h1>
            <p style={styles.subtitle}>Create a ticket and route it for assignment and resolution.</p>
          </div>
          <div style={styles.badge}>Employee → Frontend → Backend → Assignment</div>
        </div>

        <div style={styles.grid}>
          <div style={styles.card}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "18px" }}>
              <div>
                <h2 style={{ margin: 0, fontSize: "18px" }}>New grievance form</h2>
                <p style={{ margin: "6px 0 0", color: "#94a3b8", fontSize: "13px" }}>
                  Keep it clear, specific, and easy to assign.
                </p>
              </div>
              <div style={styles.badge}>SLA aware</div>
            </div>

            <div style={styles.formGrid}>
              <div style={{ ...styles.field, gridColumn: "1 / -1" }}>
                <label style={styles.label}>Title</label>
                <input
                  style={styles.input}
                  placeholder="Example: Laptop not working"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                />
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Category</label>
                <select
                  style={styles.select}
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                >
                  <option>Workplace</option>
                  <option>Technical</option>
                  <option>Payroll</option>
                  <option>Leave & Attendance</option>
                </select>
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Priority</label>
                <select
                  style={styles.select}
                  value={form.priority}
                  onChange={(e) => setForm({ ...form, priority: e.target.value })}
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                  <option>Critical</option>
                </select>
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Department</label>
                <select
                  style={styles.select}
                  value={form.department}
                  onChange={(e) => setForm({ ...form, department: e.target.value })}
                >
                  <option>HR</option>
                  <option>SWE</option>
                  <option>Management</option>
                  <option>Facilities</option>
                </select>
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Description</label>
                <textarea
                  style={{ ...styles.textarea, gridColumn: "1 / -1" }}
                  placeholder="Explain the issue, when it started, and what action you need."
                />
              </div>

              <div style={{ ...styles.field, gridColumn: "1 / -1" }}>
                <label style={styles.label}>Attachment</label>
                <input style={{ ...styles.input, paddingTop: "12px" }} type="file" />
              </div>
            </div>

            <div style={styles.buttonRow}>
              <button style={styles.primary}>Submit grievance</button>
              <button style={styles.secondary}>Save draft</button>
            </div>
          </div>

          <div>
            <div style={styles.card}>
              <h3 style={{ marginTop: 0 }}>Submission preview</h3>
              <div style={styles.sideBox}>
                <strong>{form.title || "Your grievance title"}</strong>
                <div style={{ marginTop: "8px", color: "#cbd5e1", fontSize: "14px", lineHeight: 1.6 }}>
                  Category: {form.category}
                  <br />
                  Priority: {form.priority}
                  <br />
                  Routed to: {form.department}
                </div>
              </div>

              <div style={styles.sideBox}>
                <strong>What happens next</strong>
                <div style={{ color: "#cbd5e1", fontSize: "14px", lineHeight: 1.7, marginTop: "8px" }}>
                  1. Ticket is validated and stored.
                  <br />
                  2. Assignment is created.
                  <br />
                  3. Notification is sent.
                  <br />
                  4. Status tracking begins.
                </div>
              </div>
            </div>

            <div style={styles.card}>
              <h3 style={{ marginTop: 0 }}>Submission checklist</h3>
              <div style={styles.checklistItem}>Use a clear title</div>
              <div style={styles.checklistItem}>Mention the exact issue</div>
              <div style={styles.checklistItem}>Add proof or screenshot</div>
              <div style={styles.checklistItem}>Choose the right priority</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}