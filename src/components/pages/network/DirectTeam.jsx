// src/components/pages/network/DirectTeam.jsx

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import DashNavbar from "../DashNavbar";
import DashSidebar from "../DashSidebar";
import { Search, ChevronLeft, ChevronRight, Users, UserCheck, UserX } from "lucide-react";

const allData = [
  { id: 1, date: "2025-01-05", userId: "TM1001", name: "John Doe",       status: "Active",   package: "Basic"    },
  { id: 2, date: "2025-01-10", userId: "TM1002", name: "Jane Smith",     status: "Active",   package: "Premium"  },
  { id: 3, date: "2025-01-20", userId: "TM1003", name: "Mike Ross",      status: "Inactive", package: "None"     },
  { id: 4, date: "2025-02-02", userId: "TM1004", name: "Harvey Specter", status: "Active",   package: "Standard" },
];

export default function DirectTeam() {
  const [openSidebar, setOpenSidebar]   = useState(false);
  const [searchText,  setSearchText]    = useState("");
  const [entries,     setEntries]       = useState(10);
  const [currentPage, setCurrentPage]   = useState(1);

  const filteredData = useMemo(() =>
    allData.filter(({ userId, name, status }) => {
      const s = searchText.toLowerCase();
      return userId.toLowerCase().includes(s) ||
             name.toLowerCase().includes(s)   ||
             status.toLowerCase().includes(s);
    }),
  [searchText]);

  const totalPages = Math.max(Math.ceil(filteredData.length / entries), 1);
  const startIndex = (currentPage - 1) * entries;
  const pageData   = filteredData.slice(startIndex, startIndex + entries);

  const active   = allData.filter(u => u.status === "Active").length;
  const inactive = allData.length - active;

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--bg-dark, #0a0b10)", color: "var(--text-main, #fff)" }}>
      {/* Fixed sidebar */}
      <DashSidebar openSidebar={openSidebar} setOpenSidebar={setOpenSidebar} />

      {/* Content pushed right of sidebar */}
      <div style={{ marginLeft: "280px", flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <DashNavbar toggleSidebar={() => setOpenSidebar(true)} />

        {/* Main scrollable area */}
        <main style={{ padding: "100px 40px 40px", maxWidth: "1300px", width: "100%", margin: "0 auto", boxSizing: "border-box" }}>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>

            {/* Page header */}
            <div style={{ marginBottom: "28px" }}>
              <h1 style={{ fontSize: "28px", fontWeight: 900, marginBottom: "6px" }}>My Direct Team</h1>
              <p style={{ color: "var(--text-muted, #94a3b8)", fontSize: "14px" }}>
                All users who registered using your referral link.
              </p>
            </div>

            {/* Summary cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginBottom: "28px" }}>
              {[
                { label: "Total Directs", value: allData.length, icon: <Users size={20} />, color: "var(--primary, #00ff99)" },
                { label: "Active",        value: active,         icon: <UserCheck size={20} />, color: "#22c55e" },
                { label: "Inactive",      value: inactive,       icon: <UserX size={20} />,  color: "#ef4444" },
              ].map(card => (
                <div key={card.label} style={{
                  background: "var(--bg-card, #151921)",
                  border: "1px solid var(--border, rgba(255,255,255,0.1))",
                  borderRadius: "20px", padding: "22px",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "14px", color: card.color }}>
                    {card.icon}
                    <span style={{ fontSize: "11px", fontWeight: 800, textTransform: "uppercase", letterSpacing: "1px" }}>
                      {card.label}
                    </span>
                  </div>
                  <p style={{ fontSize: "32px", fontWeight: 900, color: card.color }}>{card.value}</p>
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
                <div style={{ position: "relative" }}>
                  <Search size={15} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted, #94a3b8)" }} />
                  <input
                    type="text"
                    placeholder="Search ID or name…"
                    value={searchText}
                    onChange={e => { setSearchText(e.target.value); setCurrentPage(1); }}
                    style={{
                      paddingLeft: "36px", paddingRight: "14px", height: "40px", width: "260px",
                      background: "rgba(0,0,0,0.25)", border: "1px solid var(--border, rgba(255,255,255,0.1))",
                      borderRadius: "10px", color: "white", fontSize: "13px", outline: "none",
                    }}
                  />
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", color: "var(--text-muted, #94a3b8)" }}>
                  <span>Show</span>
                  <select
                    value={entries}
                    onChange={e => { setEntries(Number(e.target.value)); setCurrentPage(1); }}
                    style={{ background: "var(--bg-surface, #1e242d)", border: "1px solid var(--border, rgba(255,255,255,0.1))", color: "white", padding: "6px 10px", borderRadius: "8px", outline: "none" }}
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
                      {["#", "Join Date", "User ID", "Name", "Status", "Package"].map(h => (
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
                      <tr key={row.id} style={{ cursor: "default" }}>
                        {[
                          <td key="sno"    style={tdStyle}>{startIndex + i + 1}</td>,
                          <td key="date"   style={tdStyle}>{row.date}</td>,
                          <td key="uid"    style={{ ...tdStyle, color: "var(--primary, #00ff99)", fontWeight: 700 }}>{row.userId}</td>,
                          <td key="name"   style={{ ...tdStyle, fontWeight: 600 }}>{row.name}</td>,
                          <td key="status" style={tdStyle}>
                            <span style={{
                              fontSize: "11px", fontWeight: 700, padding: "3px 10px", borderRadius: "50px",
                              background: row.status === "Active" ? "rgba(34,197,94,0.1)" : "rgba(239,68,68,0.1)",
                              color: row.status === "Active" ? "#22c55e" : "#ef4444",
                            }}>
                              {row.status}
                            </span>
                          </td>,
                          <td key="pkg" style={tdStyle}>{row.package}</td>,
                        ]}
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan={6} style={{ textAlign: "center", padding: "48px 0", color: "var(--text-muted, #94a3b8)", fontSize: "14px" }}>
                          No direct referrals found.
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
                    { label: <><ChevronLeft size={14} /> Prev</>, disabled: currentPage === 1,          onClick: () => setCurrentPage(p => p - 1) },
                    { label: <>Next <ChevronRight size={14} /></>, disabled: currentPage >= totalPages, onClick: () => setCurrentPage(p => p + 1) },
                  ].map((btn, i) => (
                    <button key={i} disabled={btn.disabled} onClick={btn.onClick} style={{
                      display: "flex", alignItems: "center", gap: "4px",
                      padding: "8px 14px", borderRadius: "8px", fontSize: "13px", fontWeight: 600,
                      background: btn.disabled ? "rgba(255,255,255,0.03)" : "var(--bg-surface, #1e242d)",
                      border: "1px solid var(--border, rgba(255,255,255,0.1))",
                      color: btn.disabled ? "var(--text-muted, #94a3b8)" : "white",
                      cursor: btn.disabled ? "not-allowed" : "pointer", opacity: btn.disabled ? 0.5 : 1,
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

// shared td style
const tdStyle = {
  padding: "13px 14px",
  background: "rgba(255,255,255,0.02)",
  fontSize: "14px",
  color: "var(--text-main, #fff)",
  borderTop: "1px solid var(--border, rgba(255,255,255,0.08))",
  borderBottom: "1px solid var(--border, rgba(255,255,255,0.08))",
  verticalAlign: "middle",
};