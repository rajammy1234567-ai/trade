import React, { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import DashSidebar from "../DashSidebar";
import DashNavbar from "../DashNavbar";
import api from "../../../services/api";
import { toast } from "react-hot-toast";
import { RefreshCw, Search, ArrowUpRight } from "lucide-react";
import "../dashboard.css";

export default function DepositReport() {
  const [openSidebar, setOpenSidebar] = useState(false);
  const [deposits, setDeposits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [entries, setEntries] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const fetchDeposits = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/transactions/history", {
        params: { type: "deposit", days: "all" },
      });

      const list =
        data?.transactions ??
        data?.data?.transactions ??
        (Array.isArray(data) ? data : []);

      setDeposits(list);
    } catch (err) {
      console.error("Deposit fetch error:", err?.response?.data || err.message);
      toast.error(err.response?.data?.message || "Failed to load deposit history");
      setDeposits([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDeposits();
  }, [fetchDeposits]);

  const filteredDeposits = deposits.filter((item) => {
    const q = search.toLowerCase().trim();
    if (!q) return true;
    return (
      (item.description || "").toLowerCase().includes(q) ||
      (item.paymentId || "").toLowerCase().includes(q) ||
      (item.orderId || "").toLowerCase().includes(q) ||
      String(item.amount).includes(q)
    );
  });

  const totalPages = Math.ceil(filteredDeposits.length / entries) || 1;
  const startIndex = (currentPage - 1) * entries;
  const paginatedData = filteredDeposits.slice(startIndex, startIndex + entries);

  const showingStart = filteredDeposits.length === 0 ? 0 : startIndex + 1;
  const showingEnd = Math.min(startIndex + entries, filteredDeposits.length);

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
                  Deposit History
                </h1>
                <p style={{ color: "var(--text-muted)", fontSize: "14px" }}>
                  {loading ? "Loading…" : `${deposits.length} deposit transaction(s) on record`}
                </p>
              </motion.div>
              <button
                type="button"
                className="nav-action-btn"
                onClick={fetchDeposits}
                title="Refresh"
                disabled={loading}
              >
                <RefreshCw size={18} />
              </button>
            </motion.div>

            {/* Controls */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px', marginBottom: '20px' }}>
              <div style={{ position: 'relative', width: '100%', maxWidth: '360px' }}>
                <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  placeholder="Search by Txn ID or amount..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setCurrentPage(1);
                  }}
                  style={{
                    width: "100%",
                    padding: "12px 16px 12px 36px",
                    background: "rgba(0,0,0,0.25)",
                    border: "1px solid var(--border, rgba(255,255,255,0.1))",
                    borderRadius: "10px",
                    color: "white",
                    outline: "none",
                  }}
                />
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'white' }}>
                <span>Show</span>
                <select
                  value={entries}
                  onChange={(e) => {
                    setEntries(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                  style={{
                    background: "rgba(0,0,0,0.35)",
                    border: "1px solid var(--border, rgba(255,255,255,0.1))",
                    color: "white",
                    padding: "8px 12px",
                    borderRadius: "8px",
                    outline: "none"
                  }}
                >
                  <option value={10}>10</option>
                  <option value={25}>25</option>
                  <option value={50}>50</option>
                  <option value={100}>100</option>
                </select>
                <span>entries</span>
              </div>
            </div>

            {/* Table Container */}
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
                      {["Date", "Description", "Method", "Amount", "Status", "Transaction ID"].map((h) => (
                        <th
                          key={h}
                          style={{
                            padding: "14px 16px",
                            textAlign: h === "Amount" ? "right" : "left",
                            fontSize: "11px",
                            fontWeight: 800,
                            textTransform: "uppercase",
                            letterSpacing: "0.5px",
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
                        <td colSpan={6} style={{ textAlign: "center", padding: "48px", color: "var(--text-muted)" }}>
                          Loading deposits…
                        </td>
                      </tr>
                    ) : paginatedData.length > 0 ? (
                      paginatedData.map((t) => (
                        <tr key={t._id} style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                          <td style={{ padding: "14px 16px", color: "white" }}>
                            {t.createdAt
                              ? new Date(t.createdAt).toLocaleDateString("en-IN", {
                                  day: "2-digit",
                                  month: "short",
                                  year: "numeric",
                                })
                              : "—"}
                          </td>
                          <td style={{ padding: "14px 16px", color: "white" }}>
                            {t.description || "Deposit to Wallet"}
                          </td>
                          <td style={{ padding: "14px 16px", color: "var(--text-muted)", textTransform: "capitalize" }}>
                            {t.metadata?.method || "Razorpay"}
                          </td>
                          <td
                            style={{
                              padding: "14px 16px",
                              textAlign: "right",
                              fontWeight: 700,
                              color: "#22c55e",
                            }}
                          >
                            + ₹{Number(t.amount).toLocaleString("en-IN")}
                          </td>
                          <td style={{ padding: "14px 16px" }}>
                            <span
                              style={{
                                fontSize: "11px",
                                fontWeight: 700,
                                padding: "4px 10px",
                                borderRadius: "50px",
                                background: "rgba(34,197,94,0.15)",
                                color: "#22c55e",
                              }}
                            >
                              COMPLETED
                            </span>
                          </td>
                          <td
                            style={{
                              padding: "14px 16px",
                              fontSize: "12px",
                              fontFamily: "monospace",
                              color: "var(--text-muted)",
                            }}
                          >
                            {t.paymentId || t.orderId || "—"}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={6} style={{ textAlign: "center", padding: "48px", color: "var(--text-muted)" }}>
                          No deposit history found. Add funds to see them here.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </motion.div>
            </motion.div>

            {/* Pagination Controls */}
            {filteredDeposits.length > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px', flexWrap: 'wrap', gap: '10px', color: 'var(--text-muted)', fontSize: '13px' }}>
                <p>Showing {showingStart} to {showingEnd} of {filteredDeposits.length} entries</p>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(currentPage - 1)}
                    className="nav-action-btn"
                    style={{ padding: '6px 14px', height: 'auto', borderRadius: '6px' }}
                  >
                    Previous
                  </button>
                  <button
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage(currentPage + 1)}
                    className="nav-action-btn"
                    style={{ padding: '6px 14px', height: 'auto', borderRadius: '6px' }}
                  >
                    Next
                  </button>
                </div>
              </div>
            )}

          </motion.div>
        </main>
      </motion.div>
    </motion.div>
  );
}