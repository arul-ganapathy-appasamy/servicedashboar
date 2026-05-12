import React, { useState, useMemo } from "react";
import Navbar from "../components/Navbar";

/* ─── dummy data ─── */
const ALL_REPORTS = [
  {
    id: 1,
    name: "Daily Sales Snapshot",
    desc: "My pinned dashboard for morning review",
    dataset: "sales_mart",
    lastOpened: "9 min ago",
    recency: "hot",
    schedule: "Daily 09:00",
    sharedWith: "— private —",
    visibility: "Private",
    favourite: true,
    tag: null,
  },
  {
    id: 2,
    name: "AR Aging — by Customer (Eq-180/IOL/Other)",
    desc: "Bucket waterfall with customer drilldown",
    dataset: "finance_mart",
    lastOpened: "today 09:14",
    recency: "hot",
    schedule: "Daily 06:00",
    sharedWith: "CFO + AR team",
    visibility: "Team",
    favourite: true,
    tag: null,
  },
  {
    id: 3,
    name: "Stockout Watch — A-class SKUs",
    desc: "Cover < 3 days, by warehouse",
    dataset: "ops_mart",
    lastOpened: "2 days ago",
    recency: "warm",
    schedule: "Hourly",
    sharedWith: "Supply chain",
    visibility: "Team",
    favourite: false,
    tag: null,
  },
  {
    id: 4,
    name: "Customer Growth — South Zone YoY",
    desc: "Built 9 min ago, exported as CSV",
    dataset: "customer_mart",
    lastOpened: "9 min ago",
    recency: "hot",
    schedule: "— off —",
    sharedWith: "— private —",
    visibility: "Private",
    favourite: false,
    tag: null,
  },
  {
    id: 5,
    name: "Q4 Tender Pipeline — Govt Sales",
    desc: "EMD watch + win-rate trend",
    dataset: "tender_mart",
    lastOpened: "yesterday",
    recency: "warm",
    schedule: "Mon 08:00",
    sharedWith: "Tender team (4)",
    visibility: "Team",
    favourite: true,
    tag: null,
  },
  {
    id: 6,
    name: "OTIF — by Customer (Top 50)",
    desc: "Reason-code breakdown with action owners",
    dataset: "ops_mart",
    lastOpened: "3 days ago",
    recency: "warm",
    schedule: "— off —",
    sharedWith: "COO + 5 plant heads",
    visibility: "Team",
    favourite: false,
    tag: null,
  },
  {
    id: 7,
    name: "Vendor Performance — Q4 scorecard",
    desc: "OTIF, quality, lead time per vendor",
    dataset: "ops_mart + procurement",
    lastOpened: "5 days ago",
    recency: "warm",
    schedule: "Weekly",
    sharedWith: "Procurement",
    visibility: "Team",
    favourite: true,
    tag: null,
  },
  {
    id: 8,
    name: "Margin Bridge — Plan vs Actual",
    desc: "Price / Volume / Mix / Cost waterfall",
    dataset: "sales_mart + finance",
    lastOpened: "7 days ago",
    recency: "cool",
    schedule: "— off —",
    sharedWith: "— private —",
    visibility: "Private",
    favourite: false,
    tag: null,
  },
  {
    id: 9,
    name: "Service SLA — by Region & Engineer",
    desc: "Last opened 12 days ago",
    dataset: "service_mart",
    lastOpened: "12 days ago",
    recency: "old",
    schedule: "— off —",
    sharedWith: "Service team",
    visibility: "Team",
    favourite: false,
    tag: null,
  },
  {
    id: 10,
    name: "Sales by Channel — Test Report",
    desc: null,
    dataset: "sales_mart",
    lastOpened: "22 days ago",
    recency: "old",
    schedule: "— off —",
    sharedWith: "— private —",
    visibility: "Private",
    favourite: false,
    tag: "sandbox",
  },
  {
    id: 11,
    name: "HR Headcount — Dept vs Budget",
    desc: "Actuals vs plan by department",
    dataset: "hr_mart",
    lastOpened: "3 days ago",
    recency: "warm",
    schedule: "Weekly",
    sharedWith: "HR Head",
    visibility: "Team",
    favourite: false,
    tag: null,
  },
  {
    id: 12,
    name: "Manufacturing OEE — Line View",
    desc: "Downtime breakdown by shift",
    dataset: "mfg_mart",
    lastOpened: "1 day ago",
    recency: "warm",
    schedule: "Daily 07:00",
    sharedWith: "Plant Heads",
    visibility: "Team",
    favourite: true,
    tag: null,
  },
  {
    id: 13,
    name: "Finance Cash Flow Forecast",
    desc: "30/60/90-day rolling forecast",
    dataset: "finance_mart",
    lastOpened: "4 days ago",
    recency: "warm",
    schedule: "Weekly",
    sharedWith: "CFO + AR team",
    visibility: "Team",
    favourite: false,
    tag: null,
  },
  {
    id: 14,
    name: "Inventory Ageing — Dead Stock",
    desc: "Items with no movement > 90 days",
    dataset: "ops_mart",
    lastOpened: "6 days ago",
    recency: "cool",
    schedule: "— off —",
    sharedWith: "Supply chain",
    visibility: "Team",
    favourite: false,
    tag: null,
  },
  {
    id: 15,
    name: "Customer Churn Risk — Q4",
    desc: "Accounts with declining order frequency",
    dataset: "customer_mart",
    lastOpened: "8 days ago",
    recency: "cool",
    schedule: "— off —",
    sharedWith: "— private —",
    visibility: "Private",
    favourite: false,
    tag: null,
  },
  {
    id: 16,
    name: "Procurement Lead Time Tracker",
    desc: "Vendor-wise PO to delivery days",
    dataset: "ops_mart + procurement",
    lastOpened: "10 days ago",
    recency: "old",
    schedule: "Monthly",
    sharedWith: "Procurement",
    visibility: "Team",
    favourite: false,
    tag: null,
  },
  {
    id: 17,
    name: "North Zone Territory Deep Dive",
    desc: "Delhi + Punjab territory analysis",
    dataset: "sales_mart",
    lastOpened: "14 days ago",
    recency: "old",
    schedule: "— off —",
    sharedWith: "— private —",
    visibility: "Private",
    favourite: false,
    tag: null,
  },
  {
    id: 18,
    name: "CGHS Billing Summary",
    desc: "Deprecated — use tender_mart instead",
    dataset: "cghs_mart",
    lastOpened: "18 days ago",
    recency: "old",
    schedule: "— off —",
    sharedWith: "Finance Team",
    visibility: "Team",
    favourite: false,
    tag: "deprecated",
  },
  {
    id: 19,
    name: "Top 20 Customers — Revenue Rank",
    desc: "Ranked by net value, Q4 FY26",
    dataset: "sales_mart",
    lastOpened: "20 days ago",
    recency: "old",
    schedule: "— off —",
    sharedWith: "Sales Ops Lead",
    visibility: "Team",
    favourite: false,
    tag: null,
  },
  {
    id: 20,
    name: "Scrap Cost Analysis — Plant-wise",
    desc: "Yield loss vs target",
    dataset: "mfg_mart",
    lastOpened: "25 days ago",
    recency: "old",
    schedule: "Monthly",
    sharedWith: "Plant Heads",
    visibility: "Team",
    favourite: false,
    tag: null,
  },
  {
    id: 21,
    name: "Service Complaint TAT",
    desc: "Ticket resolution time by region",
    dataset: "service_mart",
    lastOpened: "28 days ago",
    recency: "old",
    schedule: "— off —",
    sharedWith: "Service team",
    visibility: "Team",
    favourite: false,
    tag: null,
  },
  {
    id: 22,
    name: "PII Audit — Customer Fields",
    desc: "Masked field compliance review",
    dataset: "dim_customer (golden)",
    lastOpened: "30+ days ago",
    recency: "old",
    schedule: "— off —",
    sharedWith: "— private —",
    visibility: "Private",
    favourite: false,
    tag: null,
  },
  {
    id: 23,
    name: "Zone Manager KPI Dashboard",
    desc: "North / East / West / South targets vs actuals",
    dataset: "sales_mart",
    lastOpened: "30+ days ago",
    recency: "old",
    schedule: "Monthly",
    sharedWith: "Sales Ops Lead",
    visibility: "Team",
    favourite: false,
    tag: null,
  },
  {
    id: 24,
    name: "Channel Mix Analysis — FY26",
    desc: "Govt vs Private vs Retail share",
    dataset: "sales_mart",
    lastOpened: "30+ days ago",
    recency: "old",
    schedule: "— off —",
    sharedWith: "— private —",
    visibility: "Private",
    favourite: false,
    tag: null,
  },
  {
    id: 25,
    name: "Master Data Quality Report",
    desc: "Item + vendor completeness score",
    dataset: "master_data_mart",
    lastOpened: "30+ days ago",
    recency: "old",
    schedule: "Weekly",
    sharedWith: "MDM Team",
    visibility: "Team",
    favourite: false,
    tag: null,
  },
  {
    id: 26,
    name: "Tender Win / Loss Analysis",
    desc: "Bidding patterns and L1 analysis",
    dataset: "tender_mart",
    lastOpened: "30+ days ago",
    recency: "old",
    schedule: "— off —",
    sharedWith: "Tender team (4)",
    visibility: "Team",
    favourite: false,
    tag: null,
  },
  {
    id: 27,
    name: "Employee Attendance Summary",
    desc: "Absenteeism trend by department",
    dataset: "hr_mart",
    lastOpened: "30+ days ago",
    recency: "old",
    schedule: "Monthly",
    sharedWith: "HR Head",
    visibility: "Team",
    favourite: false,
    tag: null,
  },
  {
    id: 28,
    name: "Warranty Claim Cost — FY26",
    desc: "Claim values by product and region",
    dataset: "warranty_mart",
    lastOpened: "30+ days ago",
    recency: "old",
    schedule: "— off —",
    sharedWith: "Service team",
    visibility: "Team",
    favourite: false,
    tag: "sandbox",
  },
];

const TABS = [
  { label: "All", count: 28 },
  { label: "Favourites", count: 6 },
  { label: "Scheduled", count: 6 },
  { label: "Shared by me", count: 4 },
  { label: "Folders", count: 3 },
  { label: "Trash", count: 8 },
];

const DATASET_OPTIONS = ["Any dataset", "sales_mart", "finance_mart", "ops_mart", "customer_mart", "tender_mart", "service_mart", "mfg_mart", "hr_mart"];
const TIME_OPTIONS = ["Last 30 days", "Last 7 days", "Last 90 days", "All time"];
const OWNER_OPTIONS = ["Any owner", "Me", "CFO Office", "COO Office", "Plant Heads"];
const SORT_OPTIONS = ["Last opened", "Name A–Z", "Date created", "Schedule"];

/* ─── colour helpers ─── */
const NAVY = "#1e3d5c";
const recencyColor = { hot: "#2e7d32", warm: "#555555", cool: "#888888", old: "#aaaaaa" };
const scheduleColor = (s) => (s === "— off —" ? "#bbb" : "#1565c0");

/* ─── component ─── */
export default function MyReports({ activePage, onNavChange }) {
  const [activeTab, setActiveTab] = useState("All");
  const [datasetFilter, setDatasetFilter] = useState("Any dataset");
  const [timeFilter, setTimeFilter] = useState("Last 30 days");
  const [ownerFilter, setOwnerFilter] = useState("Any owner");
  const [sortBy, setSortBy] = useState("Last opened");
  const [showAll, setShowAll] = useState(false);
  const [viewMode, setViewMode] = useState("list");

  const tabFiltered = useMemo(() => {
    switch (activeTab) {
      case "Favourites": return ALL_REPORTS.filter((r) => r.favourite);
      case "Scheduled":  return ALL_REPORTS.filter((r) => r.schedule !== "— off —");
      case "Shared by me": return ALL_REPORTS.filter((r) => r.visibility === "Team");
      case "Trash":      return [];
      case "Folders":    return [];
      default:           return ALL_REPORTS;
    }
  }, [activeTab]);

  const filtered = useMemo(() => {
    return tabFiltered.filter((r) => {
      if (datasetFilter !== "Any dataset" && !r.dataset.includes(datasetFilter)) return false;
      return true;
    });
  }, [tabFiltered, datasetFilter]);

  const PAGE_SIZE = 10;
  const visibleReports = showAll ? filtered : filtered.slice(0, PAGE_SIZE);
  const remaining = filtered.length - PAGE_SIZE;

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", backgroundColor: "#f0f2f5", minHeight: "100vh" }}>
      <Navbar activePage={activePage} onNavChange={onNavChange} />

      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "28px 28px 40px" }}>

        {/* ── page header ── */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "20px" }}>
          <div>
            <h1 style={{ fontSize: "26px", fontWeight: 700, color: NAVY, marginBottom: "6px" }}>My Reports</h1>
            <p style={{ fontSize: "13px", color: "#888" }}>
              28 reports you've built &bull; 6 schedules running &bull; 4 shared with others
            </p>
          </div>
          <button style={{
            backgroundColor: NAVY, color: "#fff", border: "none",
            borderRadius: "4px", padding: "10px 20px", fontSize: "14px",
            fontWeight: 600, cursor: "pointer",
          }}>+ New Report</button>
        </div>

        {/* ── tabs ── */}
        <div style={{ display: "flex", borderBottom: "2px solid #e0e0e0", marginBottom: "16px", gap: 0 }}>
          {TABS.map(({ label, count }) => (
            <button
              key={label}
              onClick={() => { setActiveTab(label); setShowAll(false); }}
              style={{
                padding: "10px 20px", border: "none", background: "transparent",
                fontSize: "13px", cursor: "pointer", fontWeight: activeTab === label ? 700 : 400,
                color: activeTab === label ? NAVY : "#666",
                borderBottom: activeTab === label ? `3px solid ${NAVY}` : "3px solid transparent",
                marginBottom: "-2px",
              }}
            >
              {label} ({count})
            </button>
          ))}
        </div>

        {/* ── filter bar ── */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          backgroundColor: "#fff", border: "1px solid #e0e0e0", borderRadius: "6px",
          padding: "10px 16px", marginBottom: "0", flexWrap: "wrap", gap: "8px",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ fontSize: "13px", color: "#666" }}>Filter:</span>
            {[
              { value: datasetFilter, options: DATASET_OPTIONS, setter: setDatasetFilter },
              { value: timeFilter, options: TIME_OPTIONS, setter: setTimeFilter },
              { value: ownerFilter, options: OWNER_OPTIONS, setter: setOwnerFilter },
            ].map((f, i) => (
              <select
                key={i}
                value={f.value}
                onChange={(e) => f.setter(e.target.value)}
                style={filterSelectStyle}
              >
                {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            ))}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ fontSize: "13px", color: "#666" }}>Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={filterSelectStyle}
            >
              {SORT_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
            <div style={{ display: "flex", border: "1px solid #ccc", borderRadius: "4px", overflow: "hidden" }}>
              {["list", "grid"].map((m) => (
                <button
                  key={m}
                  onClick={() => setViewMode(m)}
                  style={{
                    width: "34px", height: "32px", border: "none", cursor: "pointer",
                    backgroundColor: viewMode === m ? NAVY : "#fff",
                    color: viewMode === m ? "#fff" : "#555",
                    fontSize: "14px", display: "flex", alignItems: "center", justifyContent: "center",
                  }}
                >
                  {m === "list" ? "☰" : "⊞"}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── table ── */}
        <div style={{ backgroundColor: "#fff", border: "1px solid #e0e0e0", borderRadius: "0 0 6px 6px", overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
            <thead>
              <tr style={{ borderBottom: "2px solid #e0e0e0" }}>
                {["Report Name", "Dataset", "Last opened", "Schedule", "Shared with", "Visibility", "Actions"].map((h) => (
                  <th
                    key={h}
                    style={{
                      padding: "11px 16px", textAlign: "left",
                      fontSize: "12px", fontWeight: 700,
                      color: NAVY, whiteSpace: "nowrap",
                    }}
                  >{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visibleReports.map((r, i) => (
                <tr
                  key={r.id}
                  style={{ borderBottom: "1px solid #f0f0f0", cursor: "pointer" }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#fafafa")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                >
                  {/* Report Name */}
                  <td style={{ padding: "12px 16px", maxWidth: "320px" }}>
                    <div style={{
                      fontWeight: 600, color: r.recency === "old" ? "#999" : "#1565c0",
                      marginBottom: r.desc || r.tag ? "3px" : 0,
                      fontSize: "13px",
                    }}>
                      {r.name}
                    </div>
                    {r.tag === "sandbox" && (
                      <span style={{ fontSize: "11px", color: "#e65100", fontWeight: 500 }}>
                        Sandbox — not certified
                      </span>
                    )}
                    {r.tag === "deprecated" && (
                      <span style={{ fontSize: "11px", color: "#999" }}>
                        Deprecated
                      </span>
                    )}
                    {r.desc && !r.tag && (
                      <div style={{ fontSize: "11px", color: "#aaa" }}>{r.desc}</div>
                    )}
                  </td>

                  {/* Dataset */}
                  <td style={{ padding: "12px 16px", color: "#555", whiteSpace: "nowrap" }}>
                    {r.dataset}
                  </td>

                  {/* Last opened */}
                  <td style={{ padding: "12px 16px", whiteSpace: "nowrap", color: recencyColor[r.recency] }}>
                    {r.lastOpened}
                  </td>

                  {/* Schedule */}
                  <td style={{ padding: "12px 16px", whiteSpace: "nowrap", color: scheduleColor(r.schedule) }}>
                    {r.schedule}
                  </td>

                  {/* Shared with */}
                  <td style={{
                    padding: "12px 16px", color: r.sharedWith === "— private —" ? "#bbb" : "#555",
                    fontStyle: r.sharedWith === "— private —" ? "italic" : "normal",
                    whiteSpace: "nowrap",
                  }}>
                    {r.sharedWith}
                  </td>

                  {/* Visibility */}
                  <td style={{ padding: "12px 16px", color: "#666" }}>
                    {r.visibility}
                  </td>

                  {/* Actions */}
                  <td style={{ padding: "12px 16px" }}>
                    <div style={{ display: "flex", gap: "6px" }}>
                      <ActionBtn title="Open">&#9654;</ActionBtn>
                      <ActionBtn title="Edit">&#9998;</ActionBtn>
                      <ActionBtn title="More">&#8942;</ActionBtn>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* ── footer ── */}
          <div style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "10px 16px", borderTop: "1px solid #f0f0f0",
            backgroundColor: "#fafafa",
          }}>
            <div style={{ fontSize: "13px", color: "#888" }}>
              {!showAll && remaining > 0 ? (
                <>
                  <span>+ {remaining} more reports — </span>
                  <span
                    style={{ color: "#1565c0", cursor: "pointer", fontWeight: 500 }}
                    onClick={() => setShowAll(true)}
                  >show all</span>
                </>
              ) : (
                <span>Showing all {filtered.length} reports</span>
              )}
            </div>
            <div style={{ fontSize: "13px", color: "#888" }}>
              Page 1 of {Math.ceil(ALL_REPORTS.length / PAGE_SIZE)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── tiny action button ── */
function ActionBtn({ title, children }) {
  return (
    <button
      title={title}
      style={{
        width: "26px", height: "26px", border: "1px solid #e0e0e0",
        borderRadius: "4px", backgroundColor: "#fff", cursor: "pointer",
        fontSize: "12px", color: "#666", display: "flex", alignItems: "center",
        justifyContent: "center", padding: 0,
      }}
      onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "#f0f0f0"; }}
      onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "#fff"; }}
    >
      {children}
    </button>
  );
}

/* ── shared style ── */
const filterSelectStyle = {
  padding: "6px 10px", border: "1px solid #d0d0d0", borderRadius: "4px",
  fontSize: "13px", color: "#333", backgroundColor: "#fff",
  cursor: "pointer", outline: "none",
};
