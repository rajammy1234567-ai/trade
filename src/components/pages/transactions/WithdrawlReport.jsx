import React, { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import DashSidebar from "../DashSidebar";
import DashNavbar from "../DashNavbar";
import api from "../../../services/api";
import { toast } from "react-hot-toast";
import { RefreshCw } from "lucide-react";

const statusColor = {
  completed: "#22c55e",
  pending: "#eab308",
  failed: "#ef4444",
  rejected: "#ef4444",
};

export default function WithdrawlReport() {
  const [openSidebar, setOpenSidebar] = useState(false);
  const [withdrawals, setWithdrawals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchHistory = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/withdrawals/history");
      setWithdrawals(data.data || []);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load withdrawal history");
      setWithdrawals([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  const filtered = withdrawals.filter((item) => {
    const q = search.toLowerCase().trim();
    if (!q) return true;
    return (
      String(item.amount).includes(q) ||
      (item.status || "").toLowerCase().includes(q) ||
      (item.description || "").toLowerCase().includes(q) ||
      (item.metadata?.walletAddress || "").toLowerCase().includes(q)
    );
  });

  return (
    <motion.div className="premium-layout">
      <DashSidebar openSidebar={openSidebar} setOpenSidebar={setOpenSidebar} />

      <motion.div className="premium-content-wrapper">
        <DashNavbar toggleSidebar={() => setOpenSidebar(true)} />

        <main className="premium-main-content">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            <motion.div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "24px",
                flexWrap: "wrap",
                gap: "12px",
              }}
            >
              <motion.div>
                <h1 style={{ fontSize: "28px", fontWeight: 900, color: "white", marginBottom: "6px" }}>
                  Withdrawal Report
                </h1>
                <p style={{ color: "var(--text-muted)", fontSize: "14px" }}>
                  {loading ? "Loading…" : `${withdrawals.length} withdrawal request(s)`}
                </p>
              </motion.div>
              <button
                type="button"
                className="nav-action-btn"
                onClick={fetchHistory}
                title="Refresh"
                disabled={loading}
              >
                <RefreshCw size={18} />
              </button>
            </motion.div>

            <input
              type="text"
              placeholder="Search amount, status or wallet…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                width: "100%",
                maxWidth: "400px",
                padding: "12px 16px",
                marginBottom: "20px",
                background: "rgba(0,0,0,0.25)",
                border: "1px solid var(--border, rgba(255,255,255,0.1))",
                borderRadius: "10px",
                color: "white",
                outline: "none",
              }}
            />

            <motion.div
              style={{
                background: "var(--bg-card, #151921)",
                border: "1px solid var(--border, rgba(255,255,255,0.1))",
                borderRadius: "16px",
                overflow: "hidden",
              }}
            >
              <motion.div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ background: "rgba(0,0,0,0.3)" }}>
                      {["Date", "Amount", "Wallet", "Status", "Description"].map((h) => (
                        <th
                          key={h}
                          style={{
                            padding: "14px 16px",
                            textAlign: "left",
                            fontSize: "11px",
                            fontWeight: 800,
                            textTransform: "uppercase",
                            color: "var(--text-muted)",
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
                        <td colSpan={5} style={{ textAlign: "center", padding: "48px", color: "var(--text-muted)" }}>
                          Loading…
                        </td>
                      </tr>
                    ) : filtered.length > 0 ? (
                      filtered.map((w) => (
                        <tr key={w._id} style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                          <td style={{ padding: "14px 16px", color: "white" }}>
                            {w.createdAt
                              ? new Date(w.createdAt).toLocaleDateString("en-IN", {
                                  day: "2-digit",
                                  month: "short",
                                  year: "numeric",
                                })
                              : "—"}
                          </td>
                          <td style={{ padding: "14px 16px", color: "#ef4444", fontWeight: 700 }}>
                            - ₹{Number(w.amount).toLocaleString("en-IN")}
                          </td>
                          <td
                            style={{
                              padding: "14px 16px",
                              fontSize: "12px",
                              fontFamily: "monospace",
                              color: "var(--text-muted)",
                              maxWidth: "180px",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                            }}
                            title={w.metadata?.walletAddress}
                          >
                            {w.metadata?.walletAddress || "—"}
                          </td>
                          <td style={{ padding: "14px 16px" }}>
                            <span
                              style={{
                                fontSize: "11px",
                                fontWeight: 700,
                                padding: "4px 10px",
                                borderRadius: "50px",
                                background: `${statusColor[w.status] || "#94a3b8"}20`,
                                color: statusColor[w.status] || "#94a3b8",
                              }}
                            >
                              {(w.status || "pending").toUpperCase()}
                            </span>
                          </td>
                          <td style={{ padding: "14px 16px", color: "var(--text-muted)", fontSize: "13px" }}>
                            {w.description || "Withdrawal request"}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={5} style={{ textAlign: "center", padding: "48px", color: "var(--text-muted)" }}>
                          No withdrawal requests yet
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </motion.div>
            </motion.div>
          </motion.div>
        </main>
      </motion.div>
    </motion.div>
  );
}
