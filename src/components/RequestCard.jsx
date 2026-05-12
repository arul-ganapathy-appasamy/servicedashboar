import React from "react";

const styles = {
  card: {
    backgroundColor: "#fafafa",
    border: "2px dashed #cccccc",
    borderRadius: "6px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "24px 20px",
    textAlign: "center",
    minHeight: "240px",
  },
  plus: {
    fontSize: "28px",
    color: "#bbb",
    marginBottom: "10px",
    lineHeight: 1,
  },
  title: {
    fontSize: "15px",
    fontWeight: "700",
    color: "#1e3d5c",
    marginBottom: "8px",
  },
  subtitle: {
    fontSize: "12px",
    color: "#888",
    marginBottom: "16px",
    lineHeight: "1.5",
  },
  btn: {
    padding: "9px 18px",
    backgroundColor: "#1e3d5c",
    color: "#ffffff",
    border: "none",
    borderRadius: "4px",
    fontSize: "13px",
    fontWeight: "500",
    cursor: "pointer",
    width: "100%",
    maxWidth: "180px",
    transition: "background-color 0.2s",
  },
};

export default function RequestCard() {
  return (
    <div style={styles.card}>
      <div style={styles.plus}>+</div>
      <div style={styles.title}>Request a new dataset</div>
      <div style={styles.subtitle}>
        Dataset not in the catalogue?<br />
        Submit a request to Data team.
      </div>
      <button style={styles.btn}>Open request form</button>
    </div>
  );
}
