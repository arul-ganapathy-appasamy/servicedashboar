import React from "react";
import {
  domainOptions,
  certificationOptions,
  refreshOptions,
  ownerOptions,
} from "../data/datasets";

const styles = {
  panel: {
    width: "220px",
    minWidth: "220px",
    backgroundColor: "#ffffff",
    border: "1px solid #e0e0e0",
    borderRadius: "6px",
    padding: "18px 16px",
    fontSize: "13px",
    alignSelf: "flex-start",
    position: "sticky",
    top: "72px",
  },
  title: {
    fontSize: "11px",
    fontWeight: "700",
    color: "#1e3d5c",
    letterSpacing: "0.08em",
    marginBottom: "14px",
    textTransform: "uppercase",
  },
  section: {
    marginBottom: "18px",
  },
  sectionTitle: {
    fontSize: "13px",
    fontWeight: "700",
    color: "#222",
    marginBottom: "8px",
  },
  checkboxRow: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginBottom: "6px",
    cursor: "pointer",
  },
  checkbox: {
    width: "15px",
    height: "15px",
    cursor: "pointer",
    accentColor: "#1e3d5c",
  },
  checkboxLabel: {
    color: "#333",
    fontSize: "13px",
    userSelect: "none",
  },
  sliderContainer: {
    marginTop: "8px",
  },
  slider: {
    width: "100%",
    accentColor: "#4caf50",
    cursor: "pointer",
  },
  sliderLabels: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "12px",
    color: "#666",
    marginTop: "4px",
  },
  select: {
    width: "100%",
    padding: "7px 10px",
    border: "1px solid #ccc",
    borderRadius: "4px",
    fontSize: "13px",
    color: "#555",
    backgroundColor: "#fff",
    outline: "none",
    cursor: "pointer",
  },
  clearBtn: {
    width: "100%",
    padding: "9px",
    border: "1px solid #ccc",
    borderRadius: "4px",
    backgroundColor: "#f5f5f5",
    color: "#555",
    fontSize: "13px",
    cursor: "pointer",
    marginTop: "8px",
    transition: "background-color 0.2s",
  },
  divider: {
    borderTop: "1px solid #eeeeee",
    margin: "12px 0",
  },
};

export default function FilterPanel({ filters, onFilterChange, onClear }) {
  const toggle = (key, value) => {
    const current = filters[key] || [];
    const updated = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    onFilterChange(key, updated);
  };

  const isChecked = (key, value) => (filters[key] || []).includes(value);

  return (
    <aside style={styles.panel}>
      <div style={styles.title}>FILTERS</div>

      <div style={styles.section}>
        <div style={styles.sectionTitle}>Domain</div>
        {domainOptions.map(({ label, count }) => (
          <label key={label} style={styles.checkboxRow}>
            <input
              type="checkbox"
              style={styles.checkbox}
              checked={isChecked("domain", label)}
              onChange={() => toggle("domain", label)}
            />
            <span style={styles.checkboxLabel}>
              {label} ({count})
            </span>
          </label>
        ))}
      </div>

      <div style={styles.divider} />

      <div style={styles.section}>
        <div style={styles.sectionTitle}>Certification</div>
        {certificationOptions.map(({ label, count }) => (
          <label key={label} style={styles.checkboxRow}>
            <input
              type="checkbox"
              style={styles.checkbox}
              checked={isChecked("certification", label)}
              onChange={() => toggle("certification", label)}
            />
            <span style={styles.checkboxLabel}>
              {label} ({count})
            </span>
          </label>
        ))}
      </div>

      <div style={styles.divider} />

      <div style={styles.section}>
        <div style={styles.sectionTitle}>Refresh frequency</div>
        {refreshOptions.map(({ label, count }) => (
          <label key={label} style={styles.checkboxRow}>
            <input
              type="checkbox"
              style={styles.checkbox}
              checked={isChecked("refresh", label)}
              onChange={() => toggle("refresh", label)}
            />
            <span style={styles.checkboxLabel}>
              {label} ({count})
            </span>
          </label>
        ))}
      </div>

      <div style={styles.divider} />

      <div style={styles.section}>
        <div style={styles.sectionTitle}>DQ score</div>
        <div style={styles.sliderContainer}>
          <input
            type="range"
            min={0}
            max={100}
            value={filters.minDqScore ?? 90}
            style={styles.slider}
            onChange={(e) => onFilterChange("minDqScore", Number(e.target.value))}
          />
          <div style={styles.sliderLabels}>
            <span>&ge;{filters.minDqScore ?? 90}%</span>
            <span>100%</span>
          </div>
        </div>
      </div>

      <div style={styles.divider} />

      <div style={styles.section}>
        <div style={styles.sectionTitle}>Owner</div>
        <select
          style={styles.select}
          value={filters.owner || "Any owner"}
          onChange={(e) =>
            onFilterChange("owner", e.target.value === "Any owner" ? "" : e.target.value)
          }
        >
          {ownerOptions.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </div>

      <div style={styles.divider} />

      <div style={styles.section}>
        <div style={styles.sectionTitle}>PII / sensitivity</div>
        <label style={styles.checkboxRow}>
          <input
            type="checkbox"
            style={styles.checkbox}
            checked={filters.hidePii || false}
            onChange={(e) => onFilterChange("hidePii", e.target.checked)}
          />
          <span style={styles.checkboxLabel}>Hide PII datasets</span>
        </label>
      </div>

      <button style={styles.clearBtn} onClick={onClear}>
        Clear all filters
      </button>
    </aside>
  );
}
