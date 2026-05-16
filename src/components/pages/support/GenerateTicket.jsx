// src/components/pages/support/GenerateTicket.jsx

import React, { useState } from "react";
import { motion } from "framer-motion";
import DashSidebar from "../DashSidebar";
import DashNavbar from "../DashNavbar";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  TicketCheck,
  Send,
  HelpCircle,
  AlertCircle,
  CreditCard,
  ShieldAlert,
  MessageSquare,
  ArrowRight
} from "lucide-react";
import "../dashboard.css";

const CATEGORIES = [
  { icon: <CreditCard size={18} />, label: "Payment / Deposit" },
  { icon: <ShieldAlert size={18} />, label: "Withdrawal Issue" },
  { icon: <HelpCircle size={18} />, label: "Account Problem" },
  { icon: <MessageSquare size={18} />, label: "KYC / Verification" },
  { icon: <AlertCircle size={18} />, label: "Technical Bug" },
  { icon: <HelpCircle size={18} />, label: "Other Inquiry" },
];

export default function GenerateTicket() {
  const [openSidebar, setOpenSidebar] = useState(false);
  const [category, setCategory] = useState("");
  const [subject, setSubject] = useState("");
  const [query, setQuery] = useState("");
  const [priority, setPriority] = useState("normal");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!category) return toast.error("Please select a category.");
    setLoading(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    toast.success("Ticket submitted! We'll respond within 24 hours.");
    setCategory("");
    setSubject("");
    setQuery("");
    setPriority("normal");
  };

  const inputStyle = {
    width: "100%",
    padding: "14px 18px",
    background: "rgba(0,0,0,0.2)",
    border: "1px solid var(--border)",
    borderRadius: "14px",
    color: "white",
    fontSize: "14px",
    outline: "none",
    transition: "border-color 0.3s",
  };

  return (
    <div className="premium-layout">
      <DashSidebar openSidebar={openSidebar} setOpenSidebar={setOpenSidebar} />
      <div className="premium-content-wrapper">
        <DashNavbar toggleSidebar={() => setOpenSidebar(true)} />
        <main className="premium-main-content">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {/* Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "32px" }}>
              <div>
                <h1 style={{ fontSize: "28px", fontWeight: 900 }}>Create Support Ticket</h1>
                <p style={{ color: "var(--text-muted)" }}>Describe your issue and our team will respond as soon as possible.</p>
              </div>
              <button
                className="btn-action btn-action-secondary"
                style={{ padding: "10px 20px" }}
                onClick={() => navigate("/ticket-status")}
              >
                View My Tickets <ArrowRight size={16} />
              </button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: "24px" }}>
              {/* Main Form */}
              <div className="card-premium">
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                  {/* Category Grid */}
                  <div>
                    <label style={{ fontSize: "12px", fontWeight: 800, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "1px", display: "block", marginBottom: "14px" }}>
                      Select Category *
                    </label>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px" }}>
                      {CATEGORIES.map((cat) => (
                        <button
                          key={cat.label}
                          type="button"
                          onClick={() => setCategory(cat.label)}
                          style={{
                            padding: "14px 10px",
                            borderRadius: "14px",
                            border: `1px solid ${category === cat.label ? "var(--primary)" : "var(--border)"}`,
                            background: category === cat.label ? "rgba(0, 255, 153, 0.08)" : "rgba(0,0,0,0.2)",
                            color: category === cat.label ? "var(--primary)" : "var(--text-muted)",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            gap: "8px",
                            fontSize: "12px",
                            fontWeight: 600,
                            transition: "0.3s",
                            cursor: "pointer",
                          }}
                        >
                          {cat.icon}
                          {cat.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Subject */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <label style={{ fontSize: "12px", fontWeight: 800, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "1px" }}>
                      Subject *
                    </label>
                    <input
                      type="text"
                      placeholder="Brief summary of your issue"
                      style={inputStyle}
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      required
                    />
                  </div>

                  {/* Priority */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <label style={{ fontSize: "12px", fontWeight: 800, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "1px" }}>
                      Priority Level
                    </label>
                    <div style={{ display: "flex", gap: "12px" }}>
                      {["low", "normal", "high", "urgent"].map((p) => {
                        const colors = { low: "#22c55e", normal: "#3b82f6", high: "#f59e0b", urgent: "#ef4444" };
                        return (
                          <button
                            key={p}
                            type="button"
                            onClick={() => setPriority(p)}
                            style={{
                              flex: 1,
                              padding: "10px",
                              borderRadius: "10px",
                              border: `1px solid ${priority === p ? colors[p] : "var(--border)"}`,
                              background: priority === p ? `${colors[p]}15` : "rgba(0,0,0,0.2)",
                              color: priority === p ? colors[p] : "var(--text-muted)",
                              fontWeight: 700,
                              fontSize: "12px",
                              textTransform: "capitalize",
                              cursor: "pointer",
                              transition: "0.3s",
                            }}
                          >
                            {p}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Query Message */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <label style={{ fontSize: "12px", fontWeight: 800, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "1px" }}>
                      Describe Your Issue *
                    </label>
                    <textarea
                      placeholder="Explain your issue in detail. Include transaction IDs, dates, or any relevant information..."
                      style={{ ...inputStyle, height: "160px", resize: "vertical" }}
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-action btn-action-primary"
                    style={{ height: "56px", fontSize: "16px" }}
                    disabled={loading}
                  >
                    {loading ? (
                      <span style={{ opacity: 0.7 }}>Submitting...</span>
                    ) : (
                      <><Send size={18} /> Submit Ticket</>
                    )}
                  </button>
                </form>
              </div>

              {/* Info Sidebar */}
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div className="card-premium" style={{ background: "linear-gradient(135deg, rgba(0, 255, 153, 0.05) 0%, transparent 100%)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
                    <div style={{ width: "40px", height: "40px", borderRadius: "12px", background: "rgba(0,255,153,0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <TicketCheck size={20} style={{ color: "var(--primary)" }} />
                    </div>
                    <h3 style={{ fontSize: "16px" }}>Support Policy</h3>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                    {[
                      { title: "Response Time", value: "Within 24 hours" },
                      { title: "Working Days", value: "Mon – Sat" },
                      { title: "Support Hours", value: "9 AM – 6 PM IST" },
                    ].map((info) => (
                      <div key={info.title} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px", background: "rgba(0,0,0,0.2)", borderRadius: "10px" }}>
                        <span style={{ fontSize: "12px", color: "var(--text-muted)", fontWeight: 600 }}>{info.title}</span>
                        <span style={{ fontSize: "13px", fontWeight: 700, color: "var(--text-main)" }}>{info.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="card-premium" style={{ background: "linear-gradient(135deg, rgba(59, 130, 246, 0.05) 0%, transparent 100%)" }}>
                  <h3 style={{ fontSize: "15px", marginBottom: "16px", color: "var(--secondary)" }}>Before submitting...</h3>
                  <ul style={{ display: "flex", flexDirection: "column", gap: "10px", paddingLeft: "0", listStyle: "none" }}>
                    {[
                      "Check your wallet balance in the dashboard",
                      "Ensure KYC is completed for withdrawals",
                      "Include your Transaction ID if relevant",
                      "Attach any screenshots if needed",
                    ].map((tip, i) => (
                      <li key={i} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                        <span style={{ color: "var(--primary)", fontWeight: 900, marginTop: "2px" }}>→</span>
                        <span style={{ fontSize: "13px", color: "var(--text-muted)", lineHeight: "1.5" }}>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}