import React, { useState } from "react";

/* ─── palette ─── */
const NAVY = "#1e3d5c";
const GOLD = "#f9a825";
const GREEN_PILL = "#2e7d32";
const ZONE_COLORS = { North: "#1e3d5c", East: "#4a7c4e", West: "#795548", South: "#b71c1c" };

/* ─── dummy data ─── */
const DIMENSIONS = [
  { name: "invoice_date", cal: true },
  { name: "customer_name", pii: true },
  { name: "customer_segment", added: true },
  { name: "product_family" },
  { name: "product_name" },
  { name: "zone", added: true },
  { name: "territory", added: true },
  { name: "country" },
  { name: "channel" },
  { name: "sales_rep" },
];

const MEASURES = [
  { name: "net_value_inr", agg: "SUM", active: true },
  { name: "gross_margin_pct", agg: "AVG", active: true },
  { name: "cogs_inr" },
  { name: "quantity" },
  { name: "sale_count" },
];

const RESULT_ROWS = [
  { zone: "North", territory: "Delhi-NCR-1", jan: 12.4, feb: 14.2, mar: 16.8, total: 43.4, yoy: 18, gm: 42 },
  { zone: "North", territory: "Punjab",       jan: 7.8,  feb: 9.1,  mar: 10.4, total: 27.3, yoy: 12, gm: 38 },
  { zone: "East",  territory: "Kolkata-North",jan: 9.2,  feb: 10.8, mar: 11.4, total: 31.4, yoy: 14, gm: 36 },
  { zone: "West",  territory: "Mumbai-South", jan: 11.6, feb: 12.4, mar: 14.2, total: 38.2, yoy: 11, gm: 41 },
  { zone: "West",  territory: "Pune-East",    jan: 8.4,  feb: 9.6,  mar: 11.0, total: 29.0, yoy: 22, gm: 39 },
  { zone: "South", territory: "Chennai",      jan: 5.8,  feb: 6.2,  mar: 5.4,  total: 17.4, yoy: -4, gm: 35 },
  { zone: "South", territory: "Bengaluru-Suburb", jan: 3.4, feb: 3.8, mar: 3.6, total: 10.8, yoy: -18, gm: 31 },
  { zone: "South", territory: "Hyderabad",    jan: 9.4,  feb: 11.2, mar: 13.6, total: 34.2, yoy: 28, gm: 44 },
];

/* ─── BarChart SVG ─── */
function QuickBarChart() {
  const monthColors = [NAVY, "#4a7c4e", GOLD];
  const maxVal = 20;
  const barW = 10, gap = 2, groupGap = 8;
  const chartH = 80;
  const totalW = RESULT_ROWS.length * (3 * barW + 2 * gap + groupGap);

  return (
    <svg width={totalW} height={chartH + 20} style={{ overflow: "visible" }}>
      {RESULT_ROWS.map((row, gi) => {
        const gx = gi * (3 * barW + 2 * gap + groupGap);
        return [row.jan, row.feb, row.mar].map((val, mi) => {
          const bh = Math.max(4, (val / maxVal) * chartH);
          const bx = gx + mi * (barW + gap);
          const by = chartH - bh;
          return (
            <rect
              key={`${gi}-${mi}`}
              x={bx} y={by} width={barW} height={bh}
              fill={ZONE_COLORS[row.zone] || monthColors[mi]}
              opacity={mi === 0 ? 1 : mi === 1 ? 0.75 : 0.55}
              rx={1}
            />
          );
        });
      }).flat()}
    </svg>
  );
}

/* ─── main component ─── */
export default function BuildReport({ dataset, onBack }) {
  const [activeDate, setActiveDate]     = useState("Q4 FY26");
  const [running, setRunning]           = useState(false);
  const [showAll, setShowAll]           = useState(false);
  const [vizType, setVizType]           = useState("Bar chart");
  const [fieldSearch, setFieldSearch]   = useState("");
  const [reportTitle]                   = useState("Sales by Territory — Q4 (untitled)");

  const handleRun = () => {
    setRunning(true);
    setTimeout(() => setRunning(false), 1200);
  };

  const dateRanges = ["Q4 FY26", "YTD", "L 30 d", "L 90 d", "Custom..."];
  const visibleRows = showAll ? RESULT_ROWS : RESULT_ROWS.slice(0, 8);

  const filteredDims  = DIMENSIONS.filter(d => d.name.includes(fieldSearch));
  const filteredMsrs  = MEASURES.filter(m => m.name.includes(fieldSearch));

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", backgroundColor: "#f0f2f5", minHeight: "100vh" }}>

      {/* ── TOP NAVBAR ── */}
      <div style={{
        backgroundColor: NAVY, height: "56px", display: "flex",
        alignItems: "center", justifyContent: "space-between", padding: "0 20px",
        position: "sticky", top: 0, zIndex: 200,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
          <span
            style={{ color: "#fff", fontWeight: 700, fontSize: "16px", cursor: "pointer", whiteSpace: "nowrap" }}
            onClick={onBack}
          >
            Appasamy Data Explorer
          </span>
          <span style={{ color: "#8ab4d4", fontSize: "13px" }}>Build Report</span>
          <span style={{ color: GOLD, fontSize: "14px", fontWeight: 600 }}>{reportTitle}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <button onClick={handleRun} style={navBtnStyle(running ? "#2e6da4" : "#2e6da4", "#fff")}>
            {running ? "Running…" : "Run"}
          </button>
          <button style={navBtnStyle("#fff", NAVY)}>Save</button>
          <button style={{ ...navBtnStyle(GOLD, "#fff"), fontWeight: 600 }}>Share</button>
          <div style={{
            width: 34, height: 34, borderRadius: "50%", backgroundColor: "#2e6da4",
            color: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "12px", fontWeight: 700, border: "2px solid #4a90c4",
          }}>DA</div>
        </div>
      </div>

      {/* ── SUB-HEADER ── */}
      <div style={{
        backgroundColor: "#fff", borderBottom: "1px solid #e0e0e0",
        padding: "8px 20px", display: "flex", alignItems: "center", justifyContent: "space-between",
        fontSize: "13px",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <span style={{ color: "#666" }}>Dataset:</span>
          <span style={{
            backgroundColor: "#e8f5e9", border: "1px solid #a5d6a7",
            borderRadius: "4px", padding: "3px 10px", fontWeight: 600,
            color: "#2e7d32", fontSize: "13px",
          }}>
            {dataset?.name || "sales_mart"}
          </span>
          <span style={{ color: "#888" }}>DQ 98.2%</span>
          <span style={{ color: "#bbb" }}>•</span>
          <span style={{ color: "#888" }}>hourly</span>
          <span style={{ color: "#bbb" }}>•</span>
          <span style={{ color: "#888" }}>12.4M rows</span>
          <span style={{ color: "#bbb" }}>•</span>
          <span style={{ color: "#888" }}>~280ms preview</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ color: "#888" }}>Visualisation:</span>
          {["Bar chart", "View SQL"].map((v) => (
            <button
              key={v}
              onClick={() => setVizType(v)}
              style={{
                padding: "5px 14px", fontSize: "13px", cursor: "pointer",
                border: "1px solid #ccc", borderRadius: "4px",
                backgroundColor: vizType === v ? NAVY : "#fff",
                color: vizType === v ? "#fff" : "#333",
              }}
            >{v}</button>
          ))}
        </div>
      </div>

      {/* ── THREE-COLUMN BODY ── */}
      <div style={{ display: "flex", gap: 0, height: "calc(100vh - 102px)", overflow: "hidden" }}>

        {/* ── LEFT: FIELDS PANEL ── */}
        <div style={{
          width: "240px", minWidth: "240px", backgroundColor: "#fff",
          borderRight: "1px solid #e0e0e0", overflowY: "auto", padding: "16px 12px",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
            <span style={{ fontWeight: 700, fontSize: "13px", color: NAVY, letterSpacing: "0.06em" }}>FIELDS</span>
            <span style={{ fontSize: "11px", color: "#999" }}>38 columns</span>
          </div>

          <input
            placeholder="search field..."
            value={fieldSearch}
            onChange={(e) => setFieldSearch(e.target.value)}
            style={{
              width: "100%", padding: "6px 10px", border: "1px solid #ddd",
              borderRadius: "4px", fontSize: "12px", marginBottom: "14px",
              outline: "none", boxSizing: "border-box",
            }}
          />

          <FieldSection title="DIMENSIONS (groupable)">
            {filteredDims.map((d) => (
              <FieldRow key={d.name} field={d} />
            ))}
          </FieldSection>

          <FieldSection title="MEASURES (numbers)">
            {filteredMsrs.map((m) => (
              <MeasureRow key={m.name} field={m} />
            ))}
          </FieldSection>

          <FieldSection title="CALCULATED FIELDS" titleColor={GOLD}>
            <div style={{
              padding: "6px 10px", backgroundColor: "#fff8e1", border: "1px solid #ffe082",
              borderRadius: "4px", fontSize: "12px", fontWeight: 600, color: "#795548", marginBottom: "4px",
            }}>
              my_avg_deal_size
            </div>
            <button style={addFieldBtn}>+ Add calculated field</button>
          </FieldSection>

          <div style={{ marginTop: "16px" }}>
            <div style={{ fontSize: "11px", fontWeight: 700, color: "#888", letterSpacing: "0.06em", marginBottom: "8px" }}>
              JOIN MORE DATA
            </div>
            {["customer_mart", "finance_mart"].map((j) => (
              <button key={j} style={joinBtn}>+ join {j}</button>
            ))}
          </div>
        </div>

        {/* ── CENTER PANEL ── */}
        <div style={{ flex: 1, overflowY: "auto", padding: "16px 20px", minWidth: 0 }}>

          {/* FILTERS */}
          <Section title="FILTERS" subtitle="Sensible defaults set automatically — adjust as needed">
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "12px" }}>
              {[
                { label: "DATE", value: "Q4 FY26" },
                { label: "ZONE", value: "All zones" },
                { label: "PRODUCT FAMILY", value: "All families" },
                { label: "CHANNEL", value: "All channels" },
              ].map((f) => (
                <div key={f.label} style={filterPillStyle}>
                  <span style={{ fontSize: "10px", color: "#888", display: "block" }}>{f.label}</span>
                  <span style={{ fontSize: "12px", fontWeight: 600, color: "#333" }}>{f.value}</span>
                </div>
              ))}
              <div style={{ ...filterPillStyle, border: "1.5px dashed #90caf9", backgroundColor: "#f0f7ff", cursor: "pointer" }}>
                <span style={{ fontSize: "12px", color: "#1565c0" }}>+ Add custom filter</span>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "8px" }}>
              <span style={{ fontSize: "12px", color: "#666" }}>Date range:</span>
              {dateRanges.map((d) => (
                <button
                  key={d}
                  onClick={() => setActiveDate(d)}
                  style={{
                    padding: "4px 12px", fontSize: "12px", cursor: "pointer", borderRadius: "4px",
                    border: activeDate === d ? "none" : "1px solid #ccc",
                    backgroundColor: activeDate === d ? NAVY : "#fff",
                    color: activeDate === d ? "#fff" : "#555",
                    fontWeight: activeDate === d ? 600 : 400,
                  }}
                >{d}</button>
              ))}
            </div>

            <div style={{ fontSize: "12px", color: "#555" }}>
              From: <strong>1-Jan-2026</strong> → To: <strong>31-Mar-2026</strong>
              <span style={{ color: "#999" }}> • 90 days</span>
              <span style={{ color: "#999", marginLeft: "24px", fontStyle: "italic" }}>Compare to: Q4 FY25 (auto)</span>
            </div>
          </Section>

          {/* LAYOUT */}
          <Section title="LAYOUT">
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <LayoutBox label="ROWS (group-by)">
                <GreenPill>zone</GreenPill>
                <GreenPill>territory</GreenPill>
                <DashedPill>+ drag field here</DashedPill>
              </LayoutBox>
              <LayoutBox label="COLUMNS (cross-tab)">
                <NavyPill>month(invoice_date)</NavyPill>
                <DashedPill>+ drag field here</DashedPill>
              </LayoutBox>
              <LayoutBox label="MEASURES (values)">
                <GoldPill>SUM(net_value)</GoldPill>
                <GoldPill>AVG(margin %)</GoldPill>
              </LayoutBox>
            </div>
          </Section>

          {/* RESULT TABLE */}
          <div style={{
            backgroundColor: "#fff", border: "1px solid #e0e0e0",
            borderRadius: "6px", overflow: "hidden", marginBottom: "16px",
          }}>
            <div style={{
              backgroundColor: NAVY, color: "#fff", padding: "10px 16px",
              display: "flex", justifyContent: "space-between", alignItems: "center",
            }}>
              <span style={{ fontSize: "13px", fontWeight: 600 }}>
                RESULT — Sales by Territory × Month — Q4 FY26
              </span>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <span style={{ fontSize: "11px", color: "#90caf9" }}>
                  22 rows • query took 286 ms • cost: 0.04
                </span>
                <button style={{
                  padding: "4px 14px", backgroundColor: GOLD, color: "#fff",
                  border: "none", borderRadius: "4px", fontSize: "12px", fontWeight: 600, cursor: "pointer",
                }}>Export</button>
              </div>
            </div>

            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
              <thead>
                <tr style={{ backgroundColor: "#f5f5f5", borderBottom: "2px solid #e0e0e0" }}>
                  {["Zone", "Territory", "Jan Cr", "Feb Cr", "Mar Cr", "Total Cr", "YoY %", "GM %"].map((h) => (
                    <th key={h} style={{
                      padding: "8px 12px", textAlign: h === "Zone" || h === "Territory" ? "left" : "right",
                      fontWeight: 600, color: "#555", fontSize: "12px",
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visibleRows.map((row, i) => {
                  const prevZone = i > 0 ? RESULT_ROWS[i - 1].zone : null;
                  const showZone = row.zone !== prevZone;
                  return (
                    <tr key={i} style={{ borderBottom: "1px solid #f0f0f0" }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#fafafa")}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                    >
                      <td style={{ padding: "8px 12px", fontWeight: showZone ? 700 : 400, color: showZone ? "#1a1a1a" : "transparent" }}>
                        {showZone ? row.zone : ""}
                      </td>
                      <td style={{ padding: "8px 12px", color: "#333" }}>{row.territory}</td>
                      <td style={numCell}>{row.jan}</td>
                      <td style={numCell}>{row.feb}</td>
                      <td style={numCell}>{row.mar}</td>
                      <td style={{ ...numCell, fontWeight: 700 }}>{row.total}</td>
                      <td style={{ ...numCell, color: row.yoy >= 0 ? "#2e7d32" : "#c62828", fontWeight: 600 }}>
                        {row.yoy >= 0 ? `+ ${row.yoy}%` : `– ${Math.abs(row.yoy)}%`}
                      </td>
                      <td style={{ ...numCell, color: row.gm >= 40 ? "#2e7d32" : "#555" }}>{row.gm}%</td>
                    </tr>
                  );
                })}
                {!showAll && (
                  <tr>
                    <td colSpan={8} style={{ padding: "8px 12px" }}>
                      <span
                        style={{ color: "#1565c0", fontSize: "12px", cursor: "pointer" }}
                        onClick={() => setShowAll(true)}
                      >+ 14 more rows…</span>
                    </td>
                  </tr>
                )}
              </tbody>
              <tfoot>
                <tr style={{ backgroundColor: "#f5f5f5", borderTop: "2px solid #e0e0e0" }}>
                  <td colSpan={2} style={{ padding: "9px 12px", fontWeight: 700, fontSize: "13px" }}>
                    TOTAL — All zones
                  </td>
                  <td style={{ ...numCell, fontWeight: 700 }}>68.0</td>
                  <td style={{ ...numCell, fontWeight: 700 }}>77.3</td>
                  <td style={{ ...numCell, fontWeight: 700 }}>86.4</td>
                  <td style={{ ...numCell, fontWeight: 700 }}>231.7</td>
                  <td style={{ ...numCell, fontWeight: 700, color: "#2e7d32" }}>+ 12.4%</td>
                  <td style={{ ...numCell, fontWeight: 700, color: "#2e7d32" }}>38.2%</td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* QUICK PREVIEW */}
          <div style={{
            backgroundColor: "#fff", border: "1px solid #e0e0e0",
            borderRadius: "6px", padding: "12px 16px",
          }}>
            <div style={{ fontSize: "12px", fontWeight: 700, color: "#555", marginBottom: "12px", letterSpacing: "0.06em" }}>
              QUICK PREVIEW <span style={{ fontWeight: 400, color: "#999" }}>(auto chart)</span>
            </div>
            <div style={{ overflowX: "auto", paddingBottom: "8px" }}>
              <QuickBarChart />
            </div>
            <div style={{ marginTop: "8px", fontSize: "12px", color: "#999" }}>
              Switch to:{" "}
              {["bar", "line", "pie", "map", "pivot..."].map((t, i) => (
                <span key={t}>
                  <span style={{ color: "#1565c0", cursor: "pointer" }}>{t}</span>
                  {i < 4 && <span style={{ margin: "0 4px" }}> </span>}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ── RIGHT: ACTIONS PANEL ── */}
        <div style={{
          width: "200px", minWidth: "200px", backgroundColor: "#fff",
          borderLeft: "1px solid #e0e0e0", overflowY: "auto", padding: "16px 12px",
        }}>
          <div style={{ fontSize: "11px", fontWeight: 700, color: NAVY, letterSpacing: "0.08em", marginBottom: "10px" }}>ACTIONS</div>
          {[
            { label: "Run", bg: NAVY, color: "#fff", onClick: handleRun },
            { label: "Save", bg: "#fff", color: "#333", border: true },
            { label: "Schedule", bg: "#fff", color: "#333", border: true },
            { label: "Share", bg: "#fff", color: "#333", border: true },
            { label: "Export", bg: GOLD, color: "#fff" },
          ].map(({ label, bg, color, border, onClick }) => (
            <button
              key={label}
              onClick={onClick}
              style={{
                width: "100%", padding: "8px", marginBottom: "6px",
                backgroundColor: bg, color, border: border ? "1px solid #ccc" : "none",
                borderRadius: "4px", fontSize: "13px", fontWeight: label === "Export" ? 600 : 400,
                cursor: "pointer",
              }}
            >{label}</button>
          ))}

          <div style={{ borderTop: "1px solid #eee", margin: "16px 0 10px" }} />

          <div style={{ fontSize: "11px", fontWeight: 700, color: NAVY, letterSpacing: "0.08em", marginBottom: "10px" }}>INSIGHTS</div>
          <div style={{ fontSize: "11px", color: "#888", marginBottom: "8px" }}>AI suggestions:</div>

          {[
            { label: "Hyderabad ▲28%", sub: "unusually high", bg: "#fce4ec", color: "#c62828" },
            { label: "South ▼4%", sub: "trend down 3 mo", bg: "#ffebee", color: "#b71c1c" },
            { label: "Pune ▲22%", sub: "3 large deals", bg: "#e8f5e9", color: "#2e7d32" },
          ].map((ins) => (
            <div key={ins.label} style={{
              backgroundColor: ins.bg, borderRadius: "4px",
              padding: "7px 10px", marginBottom: "6px", cursor: "pointer",
            }}>
              <div style={{ fontSize: "12px", fontWeight: 700, color: ins.color }}>{ins.label}</div>
              <div style={{ fontSize: "11px", color: "#666" }}>{ins.sub}</div>
            </div>
          ))}

          <div style={{ borderTop: "1px solid #eee", margin: "16px 0 10px" }} />

          <div style={{ fontSize: "11px", fontWeight: 700, color: NAVY, letterSpacing: "0.08em", marginBottom: "10px" }}>HISTORY</div>
          {[
            { label: "v3 — current", color: "#333", bold: true },
            { label: "v2 — 12 min ago", color: "#888" },
            { label: "v1 — 24 min ago", color: "#888" },
          ].map((h) => (
            <div key={h.label} style={{
              fontSize: "12px", color: h.color, fontWeight: h.bold ? 600 : 400,
              padding: "4px 0", cursor: "pointer",
            }}>{h.label}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── small sub-components ─── */
function FieldSection({ title, titleColor, children }) {
  return (
    <div style={{ marginBottom: "16px" }}>
      <div style={{ fontSize: "11px", fontWeight: 700, color: titleColor || "#888", letterSpacing: "0.06em", marginBottom: "6px" }}>
        {title}
      </div>
      {children}
    </div>
  );
}

function FieldRow({ field }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "5px 8px", borderRadius: "4px", marginBottom: "2px", cursor: "pointer",
      backgroundColor: field.added ? "#e3f2fd" : "transparent",
      border: field.added ? "1px solid #90caf9" : "1px solid transparent",
    }}
      onMouseEnter={(e) => { if (!field.added) e.currentTarget.style.backgroundColor = "#f5f5f5"; }}
      onMouseLeave={(e) => { if (!field.added) e.currentTarget.style.backgroundColor = "transparent"; }}
    >
      <span style={{ fontSize: "12px", color: "#333" }}>
        {field.cal && <span style={{ marginRight: 4, fontSize: 11 }}>📅</span>}
        {field.name}
      </span>
      <div style={{ display: "flex", gap: "4px" }}>
        {field.pii && (
          <span style={{ fontSize: "10px", backgroundColor: "#fff3e0", color: "#e65100", padding: "1px 5px", borderRadius: "3px", fontWeight: 600 }}>PII</span>
        )}
        {field.added && (
          <span style={{ fontSize: "10px", backgroundColor: "#1565c0", color: "#fff", padding: "1px 5px", borderRadius: "3px" }}>added</span>
        )}
      </div>
    </div>
  );
}

function MeasureRow({ field }) {
  return (
    <div style={{
      padding: "5px 8px", borderRadius: "4px", marginBottom: "2px", cursor: "pointer",
      backgroundColor: field.active ? "#e3f2fd" : "transparent",
      border: field.active ? "1px solid #90caf9" : "1px solid transparent",
    }}
      onMouseEnter={(e) => { if (!field.active) e.currentTarget.style.backgroundColor = "#f5f5f5"; }}
      onMouseLeave={(e) => { if (!field.active) e.currentTarget.style.backgroundColor = "transparent"; }}
    >
      <span style={{ fontSize: "12px", color: "#333" }}>
        {field.name}{field.agg && <span style={{ color: "#888" }}> • {field.agg}</span>}
      </span>
    </div>
  );
}

function Section({ title, subtitle, children }) {
  return (
    <div style={{ backgroundColor: "#fff", border: "1px solid #e0e0e0", borderRadius: "6px", padding: "14px 16px", marginBottom: "14px" }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: "10px", marginBottom: "12px" }}>
        <span style={{ fontSize: "13px", fontWeight: 700, color: NAVY, letterSpacing: "0.06em" }}>{title}</span>
        {subtitle && <span style={{ fontSize: "11px", color: "#aaa", fontStyle: "italic" }}>{subtitle}</span>}
      </div>
      {children}
    </div>
  );
}

function LayoutBox({ label, children }) {
  return (
    <div style={{ flex: 1, minWidth: "180px", border: "1px solid #e0e0e0", borderRadius: "6px", padding: "10px 12px" }}>
      <div style={{ fontSize: "11px", fontWeight: 700, color: "#888", letterSpacing: "0.06em", marginBottom: "8px" }}>{label}</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>{children}</div>
    </div>
  );
}

function GreenPill({ children }) {
  return <span style={{ backgroundColor: GREEN_PILL, color: "#fff", padding: "4px 12px", borderRadius: "14px", fontSize: "12px", fontWeight: 500 }}>{children}</span>;
}
function NavyPill({ children }) {
  return <span style={{ backgroundColor: NAVY, color: "#fff", padding: "4px 12px", borderRadius: "14px", fontSize: "12px", fontWeight: 500 }}>{children}</span>;
}
function GoldPill({ children }) {
  return <span style={{ backgroundColor: "#6d4c00", color: "#fff", padding: "4px 12px", borderRadius: "14px", fontSize: "12px", fontWeight: 500 }}>{children}</span>;
}
function DashedPill({ children }) {
  return <span style={{ border: "1.5px dashed #90caf9", color: "#90caf9", padding: "3px 10px", borderRadius: "14px", fontSize: "11px" }}>{children}</span>;
}

/* ─── shared styles ─── */
const navBtnStyle = (bg, color) => ({
  padding: "6px 18px", backgroundColor: bg, color, border: bg === "#fff" ? `1px solid #ccc` : "none",
  borderRadius: "4px", fontSize: "13px", fontWeight: 500, cursor: "pointer",
});
const numCell = { padding: "8px 12px", textAlign: "right", color: "#333" };
const filterPillStyle = {
  border: "1px solid #ccc", borderRadius: "6px", padding: "6px 12px",
  backgroundColor: "#fff", cursor: "pointer", minWidth: "100px",
};
const addFieldBtn = {
  width: "100%", padding: "6px", border: "1px dashed #ccc", borderRadius: "4px",
  backgroundColor: "transparent", fontSize: "12px", color: "#999", cursor: "pointer",
};
const joinBtn = {
  width: "100%", padding: "7px 10px", border: "1px solid #e0e0e0", borderRadius: "4px",
  backgroundColor: "#fff", fontSize: "12px", color: "#555", cursor: "pointer",
  textAlign: "left", marginBottom: "4px",
};
