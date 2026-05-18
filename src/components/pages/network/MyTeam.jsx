// src/components/pages/network/MyTeam.jsx

import React, { useMemo, useState, useEffect } from "react";
import { motion } from "framer-motion";
import DashNavbar from "../DashNavbar";
import DashSidebar from "../DashSidebar";
import { Search, ChevronLeft, ChevronRight, Filter, RefreshCw } from "lucide-react";
import api from '../../../services/api';
import { toast } from "react-hot-toast";

const LEVEL_COLORS = ["", "#00ff99", "#00bfff", "#a855f7", "#f59e0b"];

const tdStyle = {
  padding: "13px 14px",
  background: "rgba(255,255,255,0.02)",
  fontSize: "14px",
  color: "var(--text-main, #fff)",
  borderTop: "1px solid rgba(255,255,255,0.06)",
  borderBottom: "1px solid rgba(255,255,255,0.06)",
  verticalAlign: "middle",
};

export default function MyTeam() {
  const [openSidebar, setOpenSidebar] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [levelFilter, setLevelFilter] = useState("all");
  const [entries, setEntries] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [teamData, setTeamData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch team data
  const fetchTeamData = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/users/team/full');
      setTeamData(data.data || []);
    } catch (err) {
      toast.error("Failed to load team data");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeamData();
  }, []);

  // Filtered and searched data
  const filteredData = useMemo(() => {
    const s = searchText.toLowerCase().trim();

    return teamData.filter((user) => {
      const matchSearch =
        user.userId?.toLowerCase().includes(s) ||
        user.name?.toLowerCase().includes(s) ||
        user.email?.toLowerCase().includes(s);

      const matchLevel =
        levelFilter === "all" || user.level === parseInt(levelFilter);

      return matchSearch && matchLevel;
    });
  }, [searchText, levelFilter, teamData]);

  const totalPages = Math.max(Math.ceil(filteredData.length / entries), 1);
  const startIndex = (currentPage - 1) * entries;
  const pageData = filteredData.slice(startIndex, startIndex + entries);

  // Level Stats (Level 1, 2, 3)
  const levelStats = [1, 2, 3].map((l) => ({
    level: l,
    count: teamData.filter((u) => u.level === l).length,
    active: teamData.filter((u) => u.level === l && u.status === "Active").length,
  }));

  return (
    <div className="premium-layout">
      <DashSidebar openSidebar={openSidebar} setOpenSidebar={setOpenSidebar} />

      <div className="premium-content-wrapper">
        <DashNavbar toggleSidebar={() => setOpenSidebar(true)} />

        <main className="premium-main-content">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>

            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: "28px" }}>
              <div>
                <h1 style={{ fontSize: "28px", fontWeight: 900, marginBottom: "6px" }}>My Team</h1>
                <p style={{ color: "var(--text-muted)", fontSize: "14px" }}>
                  Your complete downline — direct referrals and their teams (all levels).
                </p>
              </div>
              <button className="nav-action-btn" onClick={fetchTeamData} title="Refresh">
                <RefreshCw size={18} />
              </button>
            </div>

            {/* Level Breakdown Cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginBottom: "28px" }}>
              {levelStats.map(({ level, count, active }) => (
                <div
                  key={level}
                  onClick={() => setLevelFilter(levelFilter === String(level) ? "all" : String(level))}
                  style={{
                    background: "var(--bg-card, #151921)",
                    border: `1px solid ${LEVEL_COLORS[level]}30`,
                    borderRadius: "20px",
                    padding: "22px",
                    cursor: "pointer",
                    boxShadow: levelFilter === String(level) ? `0 0 20px ${LEVEL_COLORS[level]}25` : "none",
                    transition: "0.3s",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
                    <span style={{
                      fontSize: "11px",
                      fontWeight: 800,
                      textTransform: "uppercase",
                      letterSpacing: "1px",
                      color: LEVEL_COLORS[level],
                    }}>
                      LEVEL {level}
                    </span>
                    <span style={{
                      fontSize: "10px",
                      fontWeight: 700,
                      padding: "2px 8px",
                      borderRadius: "4px",
                      background: `${LEVEL_COLORS[level]}15`,
                      color: LEVEL_COLORS[level],
                    }}>
                      {active} Active
                    </span>
                  </div>
                  <p style={{ fontSize: "36px", fontWeight: 900, color: LEVEL_COLORS[level] }}>{count}</p>
                  <p style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "4px" }}>Total members</p>
                </div>
              ))}
            </div>

            {/* Table Card */}
            <div style={{
              background: "var(--bg-card, #151921)",
              border: "1px solid var(--border, rgba(255,255,255,0.1))",
              borderRadius: "20px",
              padding: "24px",
            }}>
              {/* Controls */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px", marginBottom: "20px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  {/* Search */}
                  <div style={{ position: "relative" }}>
                    <Search size={15} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
                    <input
                      type="text"
                      placeholder="Search by User ID, Name or Email..."
                      value={searchText}
                      onChange={(e) => { setSearchText(e.target.value); setCurrentPage(1); }}
                      style={{
                        paddingLeft: "36px",
                        paddingRight: "14px",
                        height: "40px",
                        width: "260px",
                        background: "rgba(0,0,0,0.25)",
                        border: "1px solid var(--border, rgba(255,255,255,0.1))",
                        borderRadius: "10px",
                        color: "white",
                        fontSize: "13px",
                        outline: "none",
                      }}
                    />
                  </div>

                  {/* Level Filter */}
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <Filter size={14} style={{ color: "var(--text-muted)" }} />
                    <select
                      value={levelFilter}
                      onChange={(e) => { setLevelFilter(e.target.value); setCurrentPage(1); }}
                      style={{
                        background: "rgba(0,0,0,0.25)",
                        border: "1px solid var(--border, rgba(255,255,255,0.1))",
                        color: "white",
                        padding: "8px 12px",
                        borderRadius: "10px",
                        outline: "none",
                        fontSize: "13px",
                      }}
                    >
                      <option value="all">All Levels</option>
                      <option value="1">Level 1</option>
                      <option value="2">Level 2</option>
                      <option value="3">Level 3</option>
                    </select>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", color: "var(--text-muted)" }}>
                  <span>Show</span>
                  <select
                    value={entries}
                    onChange={(e) => { setEntries(Number(e.target.value)); setCurrentPage(1); }}
                    style={{
                      background: "var(--bg-surface, #1e242d)",
                      border: "1px solid var(--border)",
                      color: "white",
                      padding: "6px 10px",
                      borderRadius: "8px",
                      outline: "none",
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
                      {["#", "Join Date", "User ID", "Name", "Email", "Level", "Status"].map((h) => (
                        <th key={h} style={{
                          textAlign: "left",
                          padding: "10px 14px",
                          fontSize: "11px",
                          fontWeight: 800,
                          textTransform: "uppercase",
                          letterSpacing: "1px",
                          color: "var(--text-muted)",
                          whiteSpace: "nowrap",
                        }}>
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? (
                      <tr>
                        <td colSpan={7} style={{ textAlign: "center", padding: "60px 0", color: "var(--text-muted)" }}>
                          Loading team members...
                        </td>
                      </tr>
                    ) : pageData.length > 0 ? (
                      pageData.map((row, i) => (
                        <tr key={row.userId || i}>
                          <td style={tdStyle}>{startIndex + i + 1}</td>
                          <td style={tdStyle}>
                            {row.createdAt ? new Date(row.createdAt).toLocaleDateString('en-IN') : '-'}
                          </td>
                          <td style={{ ...tdStyle, color: "#00ff99", fontWeight: 700 }}>{row.userId}</td>
                          <td style={{ ...tdStyle, fontWeight: 600 }}>{row.name}</td>
                          <td style={{ ...tdStyle, fontSize: "13px" }}>{row.email || '-'}</td>
                          <td style={tdStyle}>
                            <span style={{
                              fontSize: "11px",
                              fontWeight: 700,
                              padding: "4px 10px",
                              borderRadius: "50px",
                              background: `${LEVEL_COLORS[row.level] || "#94a3b8"}20`,
                              color: LEVEL_COLORS[row.level] || "#94a3b8",
                            }}>
                              L{row.level}
                            </span>
                          </td>
                          <td style={tdStyle}>
                            <span style={{
                              fontSize: "11px",
                              fontWeight: 700,
                              padding: "4px 12px",
                              borderRadius: "50px",
                              background: row.status === "Active" ? "rgba(34,197,94,0.15)" : "rgba(239,68,68,0.15)",
                              color: row.status === "Active" ? "#22c55e" : "#ef4444",
                            }}>
                              {row.status || "Inactive"}
                            </span>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={7} style={{ textAlign: "center", padding: "60px 0", color: "var(--text-muted)", fontSize: "14px" }}>
                          No team members found. Share your referral link to grow your team!
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {filteredData.length > 0 && (
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "20px", fontSize: "13px", color: "var(--text-muted)" }}>
                  <span>
                    Showing {startIndex + 1}–{Math.min(startIndex + entries, filteredData.length)} of {filteredData.length}
                  </span>

                  <div style={{ display: "flex", gap: "8px" }}>
                    <button
                      disabled={currentPage === 1}
                      onClick={() => setCurrentPage((p) => p - 1)}
                      style={{
                        padding: "8px 14px",
                        borderRadius: "8px",
                        background: "var(--bg-surface)",
                        border: "1px solid var(--border)",
                        color: currentPage === 1 ? "var(--text-muted)" : "white",
                        cursor: currentPage === 1 ? "not-allowed" : "pointer",
                        opacity: currentPage === 1 ? 0.5 : 1,
                      }}
                    >
                      <ChevronLeft size={14} /> Prev
                    </button>
                    <button
                      disabled={currentPage >= totalPages}
                      onClick={() => setCurrentPage((p) => p + 1)}
                      style={{
                        padding: "8px 14px",
                        borderRadius: "8px",
                        background: "var(--bg-surface)",
                        border: "1px solid var(--border)",
                        color: currentPage >= totalPages ? "var(--text-muted)" : "white",
                        cursor: currentPage >= totalPages ? "not-allowed" : "pointer",
                        opacity: currentPage >= totalPages ? 0.5 : 1,
                      }}
                    >
                      Next <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}