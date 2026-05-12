import React from "react";

const certColor = {
  Certified: "#4caf50",
  Sandbox: "#f9a825",
  Deprecated: "#9e9e9e",
};

const certTextColor = {
  Certified: "#2e7d32",
  Sandbox: "#e65100",
  Deprecated: "#757575",
};

const styles = {
  card: {
    backgroundColor: "#ffffff",
    border: "1px solid #e0e0e0",
    borderRadius: "6px",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    transition: "box-shadow 0.2s",
  },
  topBar: {
    height: "5px",
  },
  cardBody: {
    padding: "16px",
    flex: 1,
    display: "flex",
    flexDirection: "column",
  },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "4px",
  },
  cardName: {
    fontSize: "15px",
    fontWeight: "700",
    color: "#1a1a1a",
  },
  certBadge: {
    fontSize: "11px",
    fontWeight: "600",
  },
  description: {
    fontSize: "12px",
    color: "#666",
    marginBottom: "14px",
    lineHeight: "1.4",
  },
  divider: {
    borderTop: "1px solid #eeeeee",
    marginBottom: "10px",
  },
  metaTable: {
    fontSize: "12px",
    width: "100%",
    flex: 1,
  },
  metaRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "5px",
  },
  metaLabel: {
    color: "#999",
  },
  metaValue: {
    color: "#333",
    fontWeight: "500",
    textAlign: "right",
  },
  dqGreen: {
    color: "#2e7d32",
    fontWeight: "600",
  },
  dqOrange: {
    color: "#e65100",
    fontWeight: "600",
  },
  piiMasked: {
    color: "#e65100",
    fontWeight: "600",
  },
  statusInReview: {
    color: "#e65100",
    fontWeight: "600",
  },
  sandboxNote: {
    fontSize: "11px",
    color: "#888",
    fontStyle: "italic",
    marginTop: "8px",
    marginBottom: "10px",
  },
  buildBtn: {
    width: "100%",
    padding: "9px",
    backgroundColor: "#1e3d5c",
    color: "#ffffff",
    border: "none",
    borderRadius: "4px",
    fontSize: "13px",
    fontWeight: "500",
    cursor: "pointer",
    marginTop: "12px",
    transition: "background-color 0.2s",
  },
  tryBtn: {
    width: "100%",
    padding: "9px",
    backgroundColor: "#f9a825",
    color: "#ffffff",
    border: "none",
    borderRadius: "4px",
    fontSize: "13px",
    fontWeight: "500",
    cursor: "pointer",
    marginTop: "12px",
  },
  schemaBtn: {
    width: "100%",
    padding: "9px",
    backgroundColor: "#1e3d5c",
    color: "#ffffff",
    border: "none",
    borderRadius: "4px",
    fontSize: "13px",
    fontWeight: "500",
    cursor: "pointer",
    marginTop: "12px",
  },
};

function DqScore({ score }) {
  if (score === null || score === undefined) return null;
  const color = score >= 95 ? styles.dqGreen : styles.dqOrange;
  return <span style={color}>{score}%</span>;
}

export default function DatasetCard({ dataset, onBuildReport }) {
  const barColor = certColor[dataset.certification] || "#9e9e9e";
  const textColor = certTextColor[dataset.certification] || "#757575";

  return (
    <div
      style={styles.card}
      onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.12)")}
      onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
    >
      <div style={{ ...styles.topBar, backgroundColor: barColor }} />

      <div style={styles.cardBody}>
        <div style={styles.cardHeader}>
          <span
            style={{ ...styles.cardName, cursor: "pointer" }}
            onClick={onBuildReport}
          >{dataset.name}</span>
          <span style={{ ...styles.certBadge, color: textColor }}>
            {dataset.certification}
          </span>
        </div>

        <p style={styles.description}>{dataset.description}</p>

        <div style={styles.divider} />

        <div style={styles.metaTable}>
          <div style={styles.metaRow}>
            <span style={styles.metaLabel}>Owner</span>
            <span style={styles.metaValue}>{dataset.owner}</span>
          </div>

          {dataset.refresh && (
            <div style={styles.metaRow}>
              <span style={styles.metaLabel}>Refresh</span>
              <span style={styles.metaValue}>{dataset.refresh}</span>
            </div>
          )}

          {dataset.rows && (
            <div style={styles.metaRow}>
              <span style={styles.metaLabel}>Rows</span>
              <span style={styles.metaValue}>{dataset.rows}</span>
            </div>
          )}

          {dataset.records && (
            <div style={styles.metaRow}>
              <span style={styles.metaLabel}>Records</span>
              <span style={styles.metaValue}>{dataset.records}</span>
            </div>
          )}

          {dataset.scd && (
            <div style={styles.metaRow}>
              <span style={styles.metaLabel}>SCD</span>
              <span style={styles.metaValue}>{dataset.scd}</span>
            </div>
          )}

          {dataset.dqScore !== null && dataset.dqScore !== undefined && (
            <div style={styles.metaRow}>
              <span style={styles.metaLabel}>DQ score</span>
              <DqScore score={dataset.dqScore} />
            </div>
          )}

          {dataset.status && (
            <div style={styles.metaRow}>
              <span style={styles.metaLabel}>Status</span>
              <span style={styles.statusInReview}>{dataset.status}</span>
            </div>
          )}

          {dataset.pii && (
            <div style={styles.metaRow}>
              <span style={styles.metaLabel}>PII</span>
              <span style={styles.piiMasked}>masked</span>
            </div>
          )}

          {dataset.usedBy !== null && dataset.usedBy !== undefined && (
            <div style={styles.metaRow}>
              <span style={styles.metaLabel}>Used by</span>
              <span style={styles.metaValue}>{dataset.usedBy} users</span>
            </div>
          )}
        </div>

        {dataset.sandboxNote && (
          <p style={styles.sandboxNote}>{dataset.sandboxNote}</p>
        )}

        <div style={{ flex: 1 }} />

        {dataset.action === "build" && (
          <button style={styles.buildBtn} onClick={onBuildReport}>Build report &rarr;</button>
        )}
        {dataset.action === "try" && (
          <button style={styles.tryBtn} onClick={onBuildReport}>Try it &rarr;</button>
        )}
        {dataset.action === "schema" && (
          <button style={styles.schemaBtn} onClick={onBuildReport}>View schema &rarr;</button>
        )}
      </div>
    </div>
  );
}
