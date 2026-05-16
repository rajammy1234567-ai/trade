// src/components/pages/network/MyTeam.jsx

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import DashNavbar from "../DashNavbar";
import DashSidebar from "../DashSidebar";
import { Search, ChevronLeft, ChevronRight, Users, Filter } from "lucide-react";

const allData = [
  { id: 1, date: "2025-01-05", userId: "TM1001", name: "John Doe",      level: 1, status: "Active"   },
  { id: 2, date: "2025-01-10", userId: "TM1002", name: "Jane Smith",    level: 1, status: "Active"   },
  { id: 3, date: "2025-01-12", userId: "TM1005", name: "Alex Brown",    level: 2, status: "Active"   },
  { id: 4, date: "2025-01-15", userId: "TM1006", name: "Sara White",    level: 2, status: "Inactive" },
  { id: 5, date: "2025-01-20", userId: "TM1003", name: "Mike Ross",     level: 1, status: "Inactive" },
  { id: 6, date: "2025-01-25", userId: "TM1007", name: "Bob Green",     level: 3, status: "Active"   },
  { id: 7, date: "2025-02-01", userId: "TM1008", name: "Lisa Turner",   level: 3, status: "Active"   },
];

const LEVEL_COLORS = ["", "#00ff99", "#00bfff", "#a855f7", "#f59e0b"];

export default function MyTeam() {
  const [openSidebar, setOpenSidebar] = useState(false);
  const [searchText,  setSearchText]  = useState("");
  const [levelFilter, setLevelFilter] = useState("all");
  const [entries,     setEntries]     = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const filteredData = useMemo(() => allData.filter(({ userId, name, level }) => {
    const s = searchText.toLowerCase();
    const matchSearch = userId.toLowerCase().includes(s) || name.toLowerCase().includes(s);
    const matchLevel  = levelFilter === "all" || level === parseInt(levelFilter);
    return matchSearch && matchLevel;
  }), [searchText, levelFilter]);

  const totalPages = Math.max(Math.ceil(filteredData.length / entries), 1);
  const startIndex = (currentPage - 1) * entries;
  const pageData   = filteredData.slice(startIndex, startIndex + entries);

  // Level breakdown stats
  const levelStats = [1, 2, 3].map(l => ({
    level: l,
    count: allData.filter(u => u.level === l).length,
    active: allData.filter(u => u.level === l && u.status === "Active").length,
  }));

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--bg-dark, #0a0b10)", color: "var(--text-main, #fff)" }}>
      <DashSidebar openSidebar={openSidebar} setOpenSidebar={setOpenSidebar} />

      <div style={{ marginLeft: "280px", flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <DashNavbar toggleSidebar={() => setOpenSidebar(true)} />

        <main style={{ padding: "100px 40px 40px", maxWidth: "1300px", width: "100%", margin: "0 auto", boxSizing: "border-box" }}>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>

            {/* Header */}
            <div style={{ marginBottom: "28px" }}>
              <h1 style={{ fontSize: "28px", fontWeight: 900, marginBottom: "6px" }}>My Total Team</h1>
              <p style={{ color: "var(--text-muted, #94a3b8)", fontSize: "14px" }}>
                Full multi-level downline network across all referral generations.
              </p>
            </div>

            {/* Level breakdown */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginBottom: "28px" }}>
              {levelStats.map(({ level, count, active }) => (
                <div key={level} style={{
                  background: "var(--bg-card, #151921)",
                  border: `1px solid ${LEVEL_COLORS[level]}30`,
                  borderRadius: "20px", padding: "22px",
                  cursor: "pointer",
                  boxShadow: levelFilter === String(level) ? `0 0 20px ${LEVEL_COLORS[level]}25` : "none",
                  transition: "0.3s",
                }}
                  onClick={() => setLevelFilter(levelFilter === String(level) ? "all" : String(level))}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
                    <span style={{
                      fontSize: "11px", fontWeight: 800, textTransform: "uppercase", letterSpacing: "1px",
                      color: LEVEL_COLORS[level],
                    }}>
                      Level {level}
                    </span>
                    <span style={{
                      fontSize: "10px", fontWeight: 700, padding: "2px 8px", borderRadius: "4px",
                      background: `${LEVEL_COLORS[level]}15`, color: LEVEL_COLORS[level],
                    }}>
                      {active} Active
                    </span>
                  </div>
                  <p style={{ fontSize: "36px", fontWeight: 900, color: LEVEL_COLORS[level] }}>{count}</p>
                  <p style={{ fontSize: "12px", color: "var(--text-muted, #94a3b8)", marginTop: "4px" }}>Total members</p>
                </div>
              ))}
            </div>

            {/* Table card */}
            <div style={{
              background: "var(--bg-card, #151921)",
              border: "1px solid var(--border, rgba(255,255,255,0.1))",
              borderRadius: "20px", padding: "24px",
            }}>
              {/* Controls */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px", marginBottom: "20px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  {/* Search */}
                  <div style={{ position: "relative" }}>
                    <Search size={15} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted, #94a3b8)" }} />
                    <input
                      type="text"
                      placeholder="Search user…"
                      value={searchText}
                      onChange={e => { setSearchText(e.target.value); setCurrentPage(1); }}
                      style={{
                        paddingLeft: "36px", paddingRight: "14px", height: "40px", width: "220px",
                        background: "rgba(0,0,0,0.25)", border: "1px solid var(--border, rgba(255,255,255,0.1))",
                        borderRadius: "10px", color: "white", fontSize: "13px", outline: "none",
                      }}
                    />
                  </div>

                  {/* Level filter */}
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <Filter size={14} style={{ color: "var(--text-muted, #94a3b8)" }} />
                    <select
                      value={levelFilter}
                      onChange={e => { setLevelFilter(e.target.value); setCurrentPage(1); }}
                      style={{
                        background: "rgba(0,0,0,0.25)", border: "1px solid var(--border, rgba(255,255,255,0.1))",
                        color: "white", padding: "8px 12px", borderRadius: "10px", outline: "none", fontSize: "13px",
                      }}
                    >
                      <option value="all">All Levels</option>
                      <option value="1">Level 1</option>
                      <option value="2">Level 2</option>
                      <option value="3">Level 3</option>
                    </select>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", color: "var(--text-muted, #94a3b8)" }}>
                  <span>Show</span>
                  <select
                    value={entries}
                    onChange={e => { setEntries(Number(e.target.value)); setCurrentPage(1); }}
                    style={{
                      background: "var(--bg-surface, #1e242d)", border: "1px solid var(--border, rgba(255,255,255,0.1))",
                      color: "white", padding: "6px 10px", borderRadius: "8px", outline: "none",
                    }}
                  >
                    <option value={10}>10</option>
                    <option value={25}>25</option>
                    <option value={50}>50</option>
                  </select>
                  <span>entries</span>
                </div>
              </div>

              {/* Table */}
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "separate", borderSpacing: "0 8px" }}>
                  <thead>
                    <tr>
                      {["#", "Join Date", "User ID", "Name", "Level", "Status"].map(h => (
                        <th key={h} style={{
                          textAlign: "left", padding: "10px 14px",
                          fontSize: "11px", fontWeight: 800, textTransform: "uppercase",
                          letterSpacing: "1px", color: "var(--text-muted, #94a3b8)", whiteSpace: "nowrap",
                        }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {pageData.length > 0 ? pageData.map((row, i) => (
                      <tr key={row.id}>
                        <td style={tdStyle}>{startIndex + i + 1}</td>
                        <td style={tdStyle}>{row.date}</td>
                        <td style={{ ...tdStyle, color: "var(--primary, #00ff99)", fontWeight: 700 }}>{row.userId}</td>
                        <td style={{ ...tdStyle, fontWeight: 600 }}>{row.name}</td>
                        <td style={tdStyle}>
                          <span style={{
                            fontSize: "12px", fontWeight: 800, padding: "3px 10px", borderRadius: "50px",
                            background: `${LEVEL_COLORS[row.level]}15`,
                            color: LEVEL_COLORS[row.level],
                          }}>
                            L{row.level}
                          </span>
                        </td>
                        <td style={tdStyle}>
                          <span style={{
                            fontSize: "11px", fontWeight: 700, padding: "3px 10px", borderRadius: "50px",
                            background: row.status === "Active" ? "rgba(34,197,94,0.1)" : "rgba(239,68,68,0.1)",
                            color: row.status === "Active" ? "#22c55e" : "#ef4444",
                          }}>
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan={6} style={{ textAlign: "center", padding: "48px 0", color: "var(--text-muted, #94a3b8)", fontSize: "14px" }}>
                          No members found for the selected filter.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px", marginTop: "16px", fontSize: "13px", color: "var(--text-muted, #94a3b8)" }}>
                <span>
                  Showing {filteredData.length === 0 ? 0 : startIndex + 1}–{Math.min(startIndex + entries, filteredData.length)} of {filteredData.length}
                </span>
                <div style={{ display: "flex", gap: "8px" }}>
                  {[
                    { label: <><ChevronLeft size={14} /> Prev</>,  disabled: currentPage === 1,         onClick: () => setCurrentPage(p => p - 1) },
                    { label: <>Next <ChevronRight size={14} /></>, disabled: currentPage >= totalPages, onClick: () => setCurrentPage(p => p + 1) },
                  ].map((btn, i) => (
                    <button key={i} disabled={btn.disabled} onClick={btn.onClick} style={{
                      display: "flex", alignItems: "center", gap: "4px",
                      padding: "8px 14px", borderRadius: "8px", fontSize: "13px", fontWeight: 600,
                      background: "var(--bg-surface, #1e242d)",
                      border: "1px solid var(--border, rgba(255,255,255,0.1))",
                      color: btn.disabled ? "var(--text-muted, #94a3b8)" : "white",
                      cursor: btn.disabled ? "not-allowed" : "pointer",
                      opacity: btn.disabled ? 0.5 : 1,
                      transition: "0.2s",
                    }}>
                      {btn.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}

const tdStyle = {
  padding: "13px 14px",
  background: "rgba(255,255,255,0.02)",
  fontSize: "14px",
  color: "var(--text-main, #fff)",
  borderTop: "1px solid rgba(255,255,255,0.06)",
  borderBottom: "1px solid rgba(255,255,255,0.06)",
  verticalAlign: "middle",
};