import React, { useState, useMemo } from "react";
import Navbar from "./components/Navbar";
import FilterPanel from "./components/FilterPanel";
import DatasetCard from "./components/DatasetCard";
import RequestCard from "./components/RequestCard";
import BuildReport from "./pages/BuildReport";
import MyReports from "./pages/MyReports";
import { datasets } from "./data/datasets";
import "./App.css";

const defaultFilters = {
  domain: ["Sales", "Customer"],
  certification: ["Certified"],
  refresh: [],
  minDqScore: 90,
  owner: "",
  hidePii: false,
};

const sortOptions = ["Popular", "Name A–Z", "Rows (High–Low)", "DQ Score"];

const styles = {
  page: {
    backgroundColor: "#f0f2f5",
    minHeight: "100vh",
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },
  main: {
    maxWidth: "1280px",
    margin: "0 auto",
    padding: "28px 24px",
  },
  pageHeader: {
    marginBottom: "24px",
  },
  pageTitle: {
    fontSize: "26px",
    fontWeight: "700",
    color: "#1e3d5c",
    marginBottom: "6px",
  },
  pageSubtitle: {
    fontSize: "13px",
    color: "#666",
  },
  layout: {
    display: "flex",
    gap: "20px",
    alignItems: "flex-start",
  },
  content: {
    flex: 1,
    minWidth: 0,
  },
  toolbar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "16px",
    backgroundColor: "#ffffff",
    padding: "10px 16px",
    borderRadius: "6px",
    border: "1px solid #e0e0e0",
  },
  matchCount: {
    fontSize: "13px",
    color: "#555",
  },
  toolbarRight: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  sortSelect: {
    padding: "6px 10px",
    border: "1px solid #ccc",
    borderRadius: "4px",
    fontSize: "13px",
    color: "#333",
    backgroundColor: "#fff",
    cursor: "pointer",
    outline: "none",
  },
  viewToggle: {
    display: "flex",
    border: "1px solid #ccc",
    borderRadius: "4px",
    overflow: "hidden",
  },
  viewBtn: {
    padding: "6px 14px",
    border: "none",
    fontSize: "13px",
    cursor: "pointer",
    transition: "background-color 0.15s",
  },
  viewBtnActive: {
    backgroundColor: "#1e3d5c",
    color: "#ffffff",
  },
  viewBtnInactive: {
    backgroundColor: "#ffffff",
    color: "#555",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "16px",
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
};

function applyFilters(data, filters) {
  return data.filter((d) => {
    if (filters.domain.length > 0 && !filters.domain.includes(d.domain)) return false;
    if (filters.certification.length > 0 && !filters.certification.includes(d.certification)) return false;
    if (filters.refresh.length > 0) {
      if (!filters.refresh.some((f) => d.refresh?.includes(f.replace(/\s*\(\d+\)/, "")))) return false;
    }
    if (filters.minDqScore > 0 && d.dqScore !== null && d.dqScore !== undefined) {
      if (d.dqScore < filters.minDqScore) return false;
    }
    if (filters.owner && d.owner !== filters.owner) return false;
    if (filters.hidePii && d.pii) return false;
    return true;
  });
}

function sortDatasets(data, sortBy) {
  const sorted = [...data];
  if (sortBy === "Name A–Z") {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortBy === "Rows (High–Low)") {
    const parseRows = (r) => {
      if (!r) return 0;
      const n = parseFloat(r);
      if (r.includes("M")) return n * 1e6;
      if (r.includes("K")) return n * 1e3;
      return n;
    };
    sorted.sort((a, b) => parseRows(b.rows) - parseRows(a.rows));
  } else if (sortBy === "DQ Score") {
    sorted.sort((a, b) => (b.dqScore ?? 0) - (a.dqScore ?? 0));
  } else {
    sorted.sort((a, b) => (b.usedBy ?? 0) - (a.usedBy ?? 0));
  }
  return sorted;
}

export default function App() {
  const [filters, setFilters] = useState(defaultFilters);
  const [viewMode, setViewMode] = useState("Grid");
  const [sortBy, setSortBy] = useState("Popular");
  const [selectedDataset, setSelectedDataset] = useState(null);
  const [activePage, setActivePage] = useState("Datasets");

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleClear = () => setFilters({ ...defaultFilters, domain: [], certification: [], refresh: [] });

  const handleNavChange = (page) => {
    setSelectedDataset(null);
    setActivePage(page);
  };

  const filtered = useMemo(() => applyFilters(datasets, filters), [filters]);
  const sorted = useMemo(() => sortDatasets(filtered, sortBy), [filtered, sortBy]);

  if (selectedDataset) {
    return (
      <BuildReport
        dataset={selectedDataset}
        onBack={() => setSelectedDataset(null)}
      />
    );
  }

  if (activePage === "My Reports") {
    return <MyReports activePage={activePage} onNavChange={handleNavChange} />;
  }

  return (
    <div style={styles.page}>
      <Navbar activePage={activePage} onNavChange={handleNavChange} />
      <main style={styles.main}>
        <div style={styles.pageHeader}>
          <h1 style={styles.pageTitle}>Dataset Marketplace</h1>
          <p style={styles.pageSubtitle}>
            42 datasets across 7 marts &bull; Each is a certified, governed view of your data ready to build reports on.
          </p>
        </div>

        <div style={styles.layout}>
          <FilterPanel
            filters={filters}
            onFilterChange={handleFilterChange}
            onClear={handleClear}
          />

          <div style={styles.content}>
            <div style={styles.toolbar}>
              <span style={styles.matchCount}>
                {sorted.length} dataset{sorted.length !== 1 ? "s" : ""} matching filters
              </span>
              <div style={styles.toolbarRight}>
                <select
                  style={styles.sortSelect}
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  {sortOptions.map((o) => (
                    <option key={o} value={o}>
                      Sort: {o}
                    </option>
                  ))}
                </select>
                <div style={styles.viewToggle}>
                  {["Grid", "List"].map((mode) => (
                    <button
                      key={mode}
                      style={{
                        ...styles.viewBtn,
                        ...(viewMode === mode ? styles.viewBtnActive : styles.viewBtnInactive),
                      }}
                      onClick={() => setViewMode(mode)}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div style={viewMode === "Grid" ? styles.grid : styles.list}>
              {sorted.map((dataset) => (
                <DatasetCard
                  key={dataset.id}
                  dataset={dataset}
                  onBuildReport={() => setSelectedDataset(dataset)}
                />
              ))}
              <RequestCard />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
