import React, { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import DashSidebar from "../DashSidebar";
import DashNavbar from "../DashNavbar";
import api from "../../../services/api";
import { toast } from "react-hot-toast";
import { RefreshCw } from "lucide-react";

const CREDIT_TYPES = [
  "deposit",
  "activation",
  "referral_income",
  "level_income",
  "cashback_income",
  "reward",
  "incentive",
];

export default function TransactionStatement() {
  const [openSidebar, setOpenSidebar] = useState(false);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchTransactions = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/transactions/history", {
        params: { days: "all" },
      });

      const list =
        data?.transactions ??
        data?.data?.transactions ??
        (Array.isArray(data) ? data : []);

      setTransactions(list);
    } catch (err) {
      console.error("Transaction fetch error:", err?.response?.data || err.message);
      toast.error(err.response?.data?.message || "Failed to load transactions");
      setTransactions([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  const filteredTransactions = transactions.filter((item) => {
    const q = search.toLowerCase().trim();
    if (!q) return true;
    return (
      (item.description || "").toLowerCase().includes(q) ||
      (item.paymentId || "").toLowerCase().includes(q) ||
      (item.orderId || "").toLowerCase().includes(q) ||
      (item.type || "").toLowerCase().includes(q)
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
                  Transaction Statement
                </h1>
                <p style={{ color: "var(--text-muted)", fontSize: "14px" }}>
                  {loading ? "Loading…" : `${transactions.length} transaction(s) on record`}
                </p>
              </motion.div>
              <button
                type="button"
                className="nav-action-btn"
                onClick={fetchTransactions}
                title="Refresh"
                disabled={loading}
              >
                <RefreshCw size={18} />
              </button>
            </motion.div>

            <input
              type="text"
              placeholder="Search by description, type or Txn ID..."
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
                      {["Date", "Description", "Type", "Amount", "Status", "Txn ID"].map((h) => (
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
                          Loading transactions…
                        </td>
                      </tr>
                    ) : filteredTransactions.length > 0 ? (
                      filteredTransactions.map((t) => (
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
                            {t.description || (t.type === "activation" ? "Account activation" : "Deposit")}
                          </td>
                          <td style={{ padding: "14px 16px", color: "var(--text-muted)", textTransform: "capitalize" }}>
                            {t.type?.replace("_", " ")}
                          </td>
                          <td
                            style={{
                              padding: "14px 16px",
                              textAlign: "right",
                              fontWeight: 700,
                              color: CREDIT_TYPES.includes(t.type) ? "#22c55e" : "#ef4444",
                            }}
                          >
                            {CREDIT_TYPES.includes(t.type) ? "+" : "-"} ₹{Number(t.amount).toLocaleString("en-IN")}
                          </td>
                          <td style={{ padding: "14px 16px" }}>
                            <span
                              style={{
                                fontSize: "11px",
                                fontWeight: 700,
                                padding: "4px 10px",
                                borderRadius: "50px",
                                background:
                                  t.status === "completed" || t.status === "success"
                                    ? "rgba(34,197,94,0.15)"
                                    : "rgba(234,179,8,0.15)",
                                color:
                                  t.status === "completed" || t.status === "success" ? "#22c55e" : "#eab308",
                              }}
                            >
                              {(t.status === "success" ? "completed" : t.status)?.toUpperCase()}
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
                          {transactions.length === 0
                            ? "No transactions yet. Add funds or activate account to see history here."
                            : "No results match your search."}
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
