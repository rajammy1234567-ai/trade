// src/components/pages/support/TicketStatus.jsx

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import DashSidebar from "../DashSidebar";
import DashNavbar from "../DashNavbar";
import { useNavigate } from "react-router-dom";
import {
  TicketCheck,
  Clock,
  CheckCircle,
  XCircle,
  MessageCircle,
  ChevronDown,
  ChevronUp,
  Plus,
  Search,
  Filter
} from "lucide-react";
import "../dashboard.css";

// Sample ticket data
const SAMPLE_TICKETS = [
  {
    id: "TKT-20250101",
    subject: "Withdrawal not received",
    category: "Withdrawal Issue",
    priority: "high",
    status: "Open",
    date: "2025-01-01",
    lastUpdate: "2 hours ago",
    messages: [
      { from: "user", text: "I submitted a withdrawal of $200 on Jan 1st but haven't received it yet. My wallet address is correct.", time: "Jan 1, 10:00 AM" },
      { from: "support", text: "Thank you for reaching out! We're looking into your withdrawal request. Please allow 24-48 hours for processing.", time: "Jan 1, 12:00 PM" },
    ],
  },
  {
    id: "TKT-20241215",
    subject: "KYC document rejected",
    category: "KYC / Verification",
    priority: "normal",
    status: "Resolved",
    date: "2024-12-15",
    lastUpdate: "5 days ago",
    messages: [
      { from: "user", text: "My KYC was rejected but my documents are valid. Please re-check.", time: "Dec 15, 9:00 AM" },
      { from: "support", text: "We've reviewed and approved your KYC. Your account is now fully verified!", time: "Dec 16, 11:00 AM" },
    ],
  },
  {
    id: "TKT-20241201",
    subject: "Referral income not credited",
    category: "Payment / Deposit",
    priority: "urgent",
    status: "Closed",
    date: "2024-12-01",
    lastUpdate: "20 days ago",
    messages: [
      { from: "user", text: "My referral TM1002 activated 2 days ago but I haven't received the referral bonus.", time: "Dec 1, 8:00 AM" },
      { from: "support", text: "This has been resolved. The referral bonus has been credited to your wallet. Please check your balance.", time: "Dec 2, 3:00 PM" },
    ],
  },
];

const STATUS_CONFIG = {
  Open:     { color: "#3b82f6", bg: "rgba(59, 130, 246, 0.1)", icon: <Clock size={14} /> },
  Resolved: { color: "#22c55e", bg: "rgba(34, 197, 94, 0.1)",   icon: <CheckCircle size={14} /> },
  Closed:   { color: "#94a3b8", bg: "rgba(148, 163, 184, 0.1)", icon: <XCircle size={14} /> },
};

const PRIORITY_COLORS = {
  low:    { color: "#22c55e", label: "Low" },
  normal: { color: "#3b82f6", label: "Normal" },
  high:   { color: "#f59e0b", label: "High" },
  urgent: { color: "#ef4444", label: "Urgent" },
};

const TicketCard = ({ ticket }) => {
  const [expanded, setExpanded] = useState(false);
  const { color, bg, icon } = STATUS_CONFIG[ticket.status] || STATUS_CONFIG.Closed;
  const priorityCfg = PRIORITY_COLORS[ticket.priority] || PRIORITY_COLORS.normal;

  return (
    <motion.div
      layout
      className="card-premium"
      style={{ padding: 0, overflow: "hidden", cursor: "pointer" }}
    >
      {/* Ticket Header Row */}
      <div
        onClick={() => setExpanded(!expanded)}
        style={{ padding: "20px 24px", display: "flex", alignItems: "center", gap: "16px" }}
      >
        {/* Icon */}
        <div style={{ width: "44px", height: "44px", borderRadius: "12px", background: bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <TicketCheck size={20} style={{ color }} />
        </div>

        {/* Info */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px", flexWrap: "wrap" }}>
            <span style={{ fontSize: "13px", fontWeight: 800, color: "var(--primary)", fontFamily: "monospace" }}>{ticket.id}</span>
            <span style={{ fontSize: "10px", fontWeight: 800, padding: "2px 8px", borderRadius: "6px", background: `${priorityCfg.color}20`, color: priorityCfg.color, textTransform: "uppercase" }}>
              {priorityCfg.label}
            </span>
          </div>
          <p style={{ fontSize: "15px", fontWeight: 700, color: "var(--text-main)", marginBottom: "4px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
            {ticket.subject}
          </p>
          <div style={{ display: "flex", gap: "16px", fontSize: "12px", color: "var(--text-muted)" }}>
            <span>{ticket.category}</span>
            <span>·</span>
            <span>Updated {ticket.lastUpdate}</span>
          </div>
        </div>

        {/* Status + chevron */}
        <div style={{ display: "flex", alignItems: "center", gap: "14px", flexShrink: 0 }}>
          <span style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", fontWeight: 700, padding: "5px 12px", borderRadius: "50px", background: bg, color }}>
            {icon} {ticket.status}
          </span>
          {expanded ? <ChevronUp size={18} style={{ color: "var(--text-muted)" }} /> : <ChevronDown size={18} style={{ color: "var(--text-muted)" }} />}
        </div>
      </div>

      {/* Expandable Thread */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{ overflow: "hidden", borderTop: "1px solid var(--border)" }}
          >
            <div style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "16px" }}>
              {ticket.messages.map((msg, idx) => {
                const isUser = msg.from === "user";
                return (
                  <div key={idx} style={{ display: "flex", flexDirection: isUser ? "row-reverse" : "row", gap: "12px", alignItems: "flex-end" }}>
                    {/* Avatar */}
                    <div style={{
                      width: "32px", height: "32px", borderRadius: "50%",
                      background: isUser ? "var(--gradient)" : "rgba(255,255,255,0.05)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: "13px", fontWeight: 800, color: isUser ? "#000" : "var(--text-muted)",
                      flexShrink: 0,
                    }}>
                      {isUser ? "U" : "S"}
                    </div>
                    {/* Bubble */}
                    <div style={{
                      maxWidth: "70%",
                      padding: "12px 16px",
                      borderRadius: isUser ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                      background: isUser ? "rgba(0, 255, 153, 0.1)" : "rgba(255,255,255,0.04)",
                      border: `1px solid ${isUser ? "rgba(0, 255, 153, 0.2)" : "var(--border)"}`,
                    }}>
                      <p style={{ fontSize: "14px", color: "var(--text-main)", marginBottom: "6px", lineHeight: "1.5" }}>{msg.text}</p>
                      <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>{msg.time}</span>
                    </div>
                  </div>
                );
              })}

              {ticket.status === "Open" && (
                <div style={{ marginTop: "8px", display: "flex", gap: "12px" }}>
                  <input
                    type="text"
                    placeholder="Type your reply..."
                    style={{
                      flex: 1, padding: "12px 16px",
                      background: "rgba(0,0,0,0.2)", border: "1px solid var(--border)",
                      borderRadius: "12px", color: "white", fontSize: "14px", outline: "none",
                    }}
                  />
                  <button className="btn-action btn-action-primary" style={{ padding: "10px 20px" }}>
                    <MessageCircle size={16} /> Reply
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const TicketStatus = () => {
  const [openSidebar, setOpenSidebar] = useState(false);
  const [statusFilter, setStatusFilter] = useState("All");
  const [searchText, setSearchText] = useState("");
  const navigate = useNavigate();

  const filtered = SAMPLE_TICKETS.filter((t) => {
    const matchStatus = statusFilter === "All" || t.status === statusFilter;
    const matchSearch = t.subject.toLowerCase().includes(searchText.toLowerCase()) ||
                        t.id.toLowerCase().includes(searchText.toLowerCase());
    return matchStatus && matchSearch;
  });

  const counts = {
    All: SAMPLE_TICKETS.length,
    Open: SAMPLE_TICKETS.filter((t) => t.status === "Open").length,
    Resolved: SAMPLE_TICKETS.filter((t) => t.status === "Resolved").length,
    Closed: SAMPLE_TICKETS.filter((t) => t.status === "Closed").length,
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
                <h1 style={{ fontSize: "28px", fontWeight: 900 }}>My Tickets</h1>
                <p style={{ color: "var(--text-muted)" }}>Track all your support requests and their current status.</p>
              </div>
              <button
                className="btn-action btn-action-primary"
                style={{ padding: "10px 20px" }}
                onClick={() => navigate("/generate-ticket")}
              >
                <Plus size={16} /> New Ticket
              </button>
            </div>

            {/* Stats Cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "28px" }}>
              {Object.entries(counts).map(([label, count]) => {
                const cfg = label === "All" ? { color: "var(--primary)", bg: "rgba(0,255,153,0.1)" } : STATUS_CONFIG[label] || { color: "var(--text-muted)", bg: "rgba(255,255,255,0.05)" };
                return (
                  <button
                    key={label}
                    onClick={() => setStatusFilter(label)}
                    style={{
                      padding: "20px", borderRadius: "18px", textAlign: "left",
                      background: statusFilter === label ? cfg.bg : "var(--bg-card)",
                      border: `1px solid ${statusFilter === label ? cfg.color : "var(--border)"}`,
                      transition: "0.3s", cursor: "pointer",
                    }}
                  >
                    <p style={{ fontSize: "11px", fontWeight: 800, color: "var(--text-muted)", textTransform: "uppercase", marginBottom: "8px" }}>{label}</p>
                    <p style={{ fontSize: "28px", fontWeight: 900, color: statusFilter === label ? cfg.color : "var(--text-main)" }}>{count}</p>
                  </button>
                );
              })}
            </div>

            {/* Search */}
            <div style={{ position: "relative", marginBottom: "24px" }}>
              <Search size={16} style={{ position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
              <input
                type="text"
                placeholder="Search by ticket ID or subject..."
                style={{
                  width: "100%", paddingLeft: "44px", padding: "14px 14px 14px 44px",
                  background: "var(--bg-card)", border: "1px solid var(--border)",
                  borderRadius: "14px", color: "white", fontSize: "14px", outline: "none",
                }}
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
            </div>

            {/* Ticket List */}
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {filtered.length > 0 ? (
                filtered.map((ticket) => (
                  <TicketCard key={ticket.id} ticket={ticket} />
                ))
              ) : (
                <div className="card-premium" style={{ textAlign: "center", padding: "60px" }}>
                  <TicketCheck size={40} style={{ color: "var(--text-muted)", margin: "0 auto 16px" }} />
                  <p style={{ color: "var(--text-muted)", fontSize: "16px" }}>No tickets found for this filter.</p>
                  <button className="btn-action btn-action-primary" style={{ margin: "20px auto 0", width: "fit-content" }} onClick={() => navigate("/generate-ticket")}>
                    <Plus size={16} /> Create First Ticket
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default TicketStatus;