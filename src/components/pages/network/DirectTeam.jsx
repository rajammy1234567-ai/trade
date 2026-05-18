// src/components/pages/network/DirectTeam.jsx

import React, { useMemo, useState, useEffect } from "react";
import { motion } from "framer-motion";
import DashNavbar from "../DashNavbar";
import DashSidebar from "../DashSidebar";
import { Search, ChevronLeft, ChevronRight, Users, UserCheck, UserX, RefreshCw } from "lucide-react";
import api from "../../../services/api";
import { toast } from "react-hot-toast";

const tdStyle = {
  padding: "13px 14px",
  background: "rgba(255,255,255,0.02)",
  fontSize: "14px",
  color: "var(--text-main, #fff)",
  borderTop: "1px solid rgba(255,255,255,0.06)",
  borderBottom: "1px solid rgba(255,255,255,0.06)",
  verticalAlign: "middle",
};

export default function DirectTeam() {
  const [openSidebar, setOpenSidebar] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [entries, setEntries] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [teamData, setTeamData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTeamData = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/users/team/direct");
      setTeamData(data.data || []);
    } catch (err) {
      toast.error("Failed to load direct team");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeamData();
  }, []);

  const filteredData = useMemo(() => {
    const s = searchText.toLowerCase().trim();
    return teamData.filter(
      ({ userId, name, email, status }) =>
        userId?.toLowerCase().includes(s) ||
        name?.toLowerCase().includes(s) ||
        email?.toLowerCase().includes(s) ||
        status?.toLowerCase().includes(s),
    );
  }, [searchText, teamData]);

  const totalPages = Math.max(Math.ceil(filteredData.length / entries), 1);
  const startIndex = (currentPage - 1) * entries;
  const pageData = filteredData.slice(startIndex, startIndex + entries);

  const active = teamData.filter((u) => u.status === "Active").length;
  const inactive = teamData.length - active;

  return (
    <div className="premium-layout">
      <DashSidebar openSidebar={openSidebar} setOpenSidebar={setOpenSidebar} />

      <div className="premium-content-wrapper">
        <DashNavbar toggleSidebar={() => setOpenSidebar(true)} />

        <main className="premium-main-content">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <motion.div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "28px" }}>
              <motion.div>
                <h1 style={{ fontSize: "28px", fontWeight: 900, marginBottom: "6px" }}>My Direct Team</h1>
                <p style={{ color: "var(--text-muted)", fontSize: "14px" }}>
                  Users who registered using your User ID or referral code.
                </p>
              </motion.div>
              <button className="nav-action-btn" onClick={fetchTeamData} title="Refresh">
                <RefreshCw size={18} />
              </button>
            </motion.div>

            <motion.div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginBottom: "28px" }}>
              {[
                { label: "Total Directs", value: teamData.length, icon: <Users size={20} />, color: "var(--primary, #00ff99)" },
                { label: "Active", value: active, icon: <UserCheck size={20} />, color: "#22c55e" },
                { label: "Inactive", value: inactive, icon: <UserX size={20} />, color: "#ef4444" },
              ].map((card) => (
                <motion.div
                  key={card.label}
                  style={{
                    background: "var(--bg-card, #151921)",
                    border: "1px solid var(--border, rgba(255,255,255,0.1))",
                    borderRadius: "20px",
                    padding: "22px",
                  }}
                >
                  <motion.div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "14px", color: card.color }}>
                    {card.icon}
                    <span style={{ fontSize: "11px", fontWeight: 800, textTransform: "uppercase", letterSpacing: "1px" }}>
                      {card.label}
                    </span>
                  </motion.div>
                  <p style={{ fontSize: "32px", fontWeight: 900, color: card.color }}>{card.value}</p>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              style={{
                background: "var(--bg-card, #151921)",
                border: "1px solid var(--border, rgba(255,255,255,0.1))",
                borderRadius: "20px",
                padding: "24px",
              }}
            >
              <motion.div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px", marginBottom: "20px" }}>
                <motion.div style={{ position: "relative" }}>
                  <Search size={15} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
                  <input
                    type="text"
                    placeholder="Search ID, name or email…"
                    value={searchText}
                    onChange={(e) => {
                      setSearchText(e.target.value);
                      setCurrentPage(1);
                    }}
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
                </motion.div>
                <motion.div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", color: "var(--text-muted)" }}>
                  <span>Show</span>
                  <select
                    value={entries}
                    onChange={(e) => {
                      setEntries(Number(e.target.value));
                      setCurrentPage(1);
                    }}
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
                </motion.div>
              </motion.div>

              <motion.div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "separate", borderSpacing: "0 8px" }}>
                  <thead>
                    <tr>
                      {["#", "Join Date", "User ID", "Name", "Email", "Status"].map((h) => (
                        <th
                          key={h}
                          style={{
                            textAlign: "left",
                            padding: "10px 14px",
                            fontSize: "11px",
                            fontWeight: 800,
                            textTransform: "uppercase",
                            letterSpacing: "1px",
                            color: "var(--text-muted)",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? (
                      <tr>
                        <td colSpan={6} style={{ textAlign: "center", padding: "60px 0", color: "var(--text-muted)" }}>
                          Loading direct team…
                        </td>
                      </tr>
                    ) : pageData.length > 0 ? (
                      pageData.map((row, i) => (
                        <tr key={row.userId}>
                          <td style={tdStyle}>{startIndex + i + 1}</td>
                          <td style={tdStyle}>
                            {row.createdAt ? new Date(row.createdAt).toLocaleDateString("en-IN") : "-"}
                          </td>
                          <td style={{ ...tdStyle, color: "#00ff99", fontWeight: 700 }} title={row.userId}>
                            {row.userId?.slice(-8).toUpperCase()}
                          </td>
                          <td style={{ ...tdStyle, fontWeight: 600 }}>{row.name}</td>
                          <td style={{ ...tdStyle, fontSize: "13px" }}>{row.email || "-"}</td>
                          <td style={tdStyle}>
                            <span
                              style={{
                                fontSize: "11px",
                                fontWeight: 700,
                                padding: "4px 12px",
                                borderRadius: "50px",
                                background: row.status === "Active" ? "rgba(34,197,94,0.15)" : "rgba(239,68,68,0.15)",
                                color: row.status === "Active" ? "#22c55e" : "#ef4444",
                              }}
                            >
                              {row.status}
                            </span>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={6} style={{ textAlign: "center", padding: "60px 0", color: "var(--text-muted)", fontSize: "14px" }}>
                          No direct referrals yet. Share your User ID or referral link!
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </motion.div>

              {filteredData.length > 0 && (
                <motion.div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "20px", fontSize: "13px", color: "var(--text-muted)" }}>
                  <span>
                    Showing {startIndex + 1}–{Math.min(startIndex + entries, filteredData.length)} of {filteredData.length}
                  </span>
                  <motion.div style={{ display: "flex", gap: "8px" }}>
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
                  </motion.div>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}
