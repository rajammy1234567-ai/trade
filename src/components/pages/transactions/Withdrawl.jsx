import React, { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import DashSidebar from "../DashSidebar";
import DashNavbar from "../DashNavbar";
import { useAuth } from "../../../context/AuthContext";
import api from "../../../services/api";
import toast from "react-hot-toast";
import {
  Wallet,
  Calendar,
  AlertCircle,
  ArrowDownLeft,
  CheckCircle2,
  History,
} from "lucide-react";
import "../dashboard.css";

export default function Withdrawl() {
  const navigate = useNavigate();
  const { user, refreshUser } = useAuth();
  const [openSidebar, setOpenSidebar] = useState(false);
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [eligibility, setEligibility] = useState(null);
  const [checking, setChecking] = useState(true);

  const fetchEligibility = useCallback(async () => {
    try {
      setChecking(true);
      const { data } = await api.get("/withdrawals/eligibility");
      setEligibility(data.data);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load withdrawal info");
    } finally {
      setChecking(false);
    }
  }, []);

  useEffect(() => {
    fetchEligibility();
  }, [fetchEligibility, user?.balance]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const num = Number.parseFloat(amount);
    if (!amount || Number.isNaN(num) || num <= 0) {
      toast.error("Please enter a valid amount.");
      return;
    }
    try {
      setLoading(true);
      await api.post("/withdrawals/request", { amount: num });
      toast.success("Withdrawal request submitted!");
      setAmount("");
      if (refreshUser) await refreshUser();
      await fetchEligibility();
      setTimeout(() => navigate("/withdrawl-report"), 1500);
    } catch (err) {
      toast.error(err.response?.data?.message || "Withdrawal failed");
    } finally {
      setLoading(false);
    }
  };

  const withdrawAll = () => {
    if (eligibility?.balance) setAmount(String(eligibility.balance));
  };

  return (
    <div className="premium-layout">
      <DashSidebar openSidebar={openSidebar} setOpenSidebar={setOpenSidebar} />
      <div className="premium-content-wrapper">
        <DashNavbar toggleSidebar={() => setOpenSidebar(true)} />
        <main className="premium-main-content">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ maxWidth: "560px", margin: "0 auto" }}
          >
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
                <h1 style={{ fontSize: "28px", fontWeight: 900, marginBottom: "6px" }}>
                  Withdraw Earnings
                </h1>
                <p style={{ color: "var(--text-muted)", fontSize: "14px" }}>
                  Withdraw only on 6th & 21st Â· Min balance â‚¹300
                </p>
              </motion.div>
              <button
                type="button"
                className="nav-action-btn"
                onClick={() => navigate("/withdrawl-report")}
                title="Withdrawal history"
              >
                <History size={18} />
              </button>
            </motion.div>

            <motion.div className="card-premium" style={{ marginBottom: "20px", padding: "22px" }}>
              <motion.div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
                <Wallet size={22} style={{ color: "var(--primary)" }} />
                <span style={{ fontSize: "12px", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase" }}>
                  Available Balance
                </span>
              </motion.div>
              <p style={{ fontSize: "32px", fontWeight: 900, color: "var(--primary)" }}>
                â‚¹{(user?.balance ?? eligibility?.balance ?? 0).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
              </p>
            </motion.div>

            {checking ? (
              <motion.div className="card-premium" style={{ padding: "40px", textAlign: "center", color: "var(--text-muted)" }}>
                Checking eligibilityâ€¦
              </motion.div>
            ) : eligibility?.canWithdraw ? (
              <motion.div className="card-premium" style={{ padding: "24px" }}>
                <motion.div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    marginBottom: "20px",
                    padding: "12px 16px",
                    borderRadius: "12px",
                    background: "rgba(34, 197, 94, 0.1)",
                    border: "1px solid rgba(34, 197, 94, 0.25)",
                  }}
                >
                  <CheckCircle2 size={20} style={{ color: "#22c55e" }} />
                  <span style={{ fontSize: "14px", color: "#22c55e", fontWeight: 600 }}>
                    Today is a withdrawal day â€” you can withdraw now!
                  </span>
                </motion.div>
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                  <motion.div>
                    <label className="ref-code-label" style={{ display: "block", marginBottom: "8px" }}>
                      Withdrawal Amount (min â‚¹{eligibility.minWithdrawAmount})
                    </label>
                    <input
                      type="number"
                      min={eligibility.minWithdrawAmount}
                      max={eligibility.balance}
                      step="1"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder={`Min â‚¹${eligibility.minWithdrawAmount}`}
                      required
                      style={{
                        width: "100%",
                        padding: "14px 18px",
                        background: "rgba(0,0,0,0.2)",
                        border: "1px solid var(--border)",
                        borderRadius: "14px",
                        color: "white",
                        fontSize: "20px",
                        fontWeight: 700,
                        outline: "none",
                      }}
                    />
                    <button
                      type="button"
                      onClick={withdrawAll}
                      style={{
                        marginTop: "8px",
                        fontSize: "12px",
                        color: "var(--primary)",
                        background: "transparent",
                        border: "none",
                        cursor: "pointer",
                        fontWeight: 600,
                      }}
                    >
                      Withdraw full balance
                    </button>
                  </motion.div>
                  <motion.div
                    style={{
                      padding: "14px",
                      background: "rgba(255,255,255,0.03)",
                      borderRadius: "12px",
                      fontSize: "13px",
                      color: "var(--text-muted)",
                    }}
                  >
                    <p style={{ marginBottom: "6px" }}>
                      <strong style={{ color: "white" }}>Wallet:</strong> {user?.walletAddress || "â€”"}
                    </p>
                    <p>Amount will be sent to your saved wallet address after approval.</p>
                  </motion.div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-action btn-action-primary"
                    style={{
                      height: "56px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "10px",
                    }}
                  >
                    <ArrowDownLeft size={20} />
                    {loading ? "Processingâ€¦" : "Request Withdrawal"}
                  </button>
                </form>
              </motion.div>
            ) : (
              <motion.div className="card-premium" style={{ padding: "24px" }}>
                <motion.div style={{ display: "flex", gap: "14px", alignItems: "flex-start", marginBottom: "20px" }}>
                  <AlertCircle size={24} style={{ color: "#f59e0b", flexShrink: 0 }} />
                  <motion.div>
                    <p style={{ fontSize: "16px", fontWeight: 700, color: "#f59e0b", marginBottom: "8px" }}>
                      Withdrawal not available
                    </p>
                    <p style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.6 }}>
                      {eligibility?.reason ||
                        "Withdrawals are only on the 6th and 21st with minimum â‚¹300 balance."}
                    </p>
                  </motion.div>
                </motion.div>
                <motion.div
                  style={{
                    display: "grid",
                    gap: "12px",
                    padding: "16px",
                    background: "rgba(0,0,0,0.2)",
                    borderRadius: "12px",
                  }}
                >
                  <motion.div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "13px" }}>
                    <Calendar size={16} style={{ color: "var(--primary)" }} />
                    <span style={{ color: "var(--text-muted)" }}>
                      Next withdrawal: <strong style={{ color: "white" }}>{eligibility?.nextWithdrawalDate}</strong>
                    </span>
                  </motion.div>
                  <p style={{ fontSize: "13px", color: "var(--text-muted)" }}>
                    Allowed: <strong style={{ color: "white" }}>6th & 21st</strong> of every month
                  </p>
                  <p style={{ fontSize: "13px", color: "var(--text-muted)" }}>
                    Balance:{" "}
                    <strong style={{ color: (eligibility?.balance ?? 0) >= 300 ? "#22c55e" : "#ef4444" }}>
                      â‚¹{(eligibility?.balance ?? 0).toLocaleString("en-IN")}
                    </strong>{" "}
                    (min â‚¹300)
                  </p>
                  {!eligibility?.hasWallet && (
                    <button
                      type="button"
                      onClick={() => navigate("/dash-profile")}
                      className="btn-action"
                      style={{
                        marginTop: "8px",
                        background: "rgba(0, 255, 153, 0.1)",
                        color: "var(--primary)",
                        border: "1px solid rgba(0, 255, 153, 0.2)",
                      }}
                    >
                      Add wallet address in Profile
                    </button>
                  )}
                </motion.div>
              </motion.div>
            )}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
