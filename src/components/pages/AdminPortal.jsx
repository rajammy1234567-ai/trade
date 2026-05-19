import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import DashSidebar from "./DashSidebar";
import DashNavbar from "./DashNavbar";
import { useAuth } from "../../context/AuthContext";
import api from "../../services/api";
import toast from "react-hot-toast";
import {
  Users,
  ShieldCheck,
  ShieldAlert,
  Search,
  CheckCircle,
  XCircle,
  FileText,
  DollarSign,
  UserCheck,
  RefreshCw,
} from "lucide-react";
import "./dashboard.css";

export default function AdminPortal() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [openSidebar, setOpenSidebar] = useState(false);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("kyc"); // 'kyc' or 'members'
  
  // Rejection state
  const [rejectingUserId, setRejectingUserId] = useState(null);
  const [rejectReason, setRejectReason] = useState("");

  // Access Control check
  useEffect(() => {
    if (user && user.role !== "admin") {
      toast.error("Access Denied: Admin role required.");
      navigate("/dashboard");
    }
  }, [user, navigate]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/users/admin/users");
      if (data.status === "success") {
        setUsers(data.data);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to fetch platform members");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleKycReview = async (targetUserId, action, reason = "") => {
    try {
      const { data } = await api.post("/users/kyc/review", {
        targetUserId,
        action,
        rejectReason: reason,
      });
      toast.success(data.message || `KYC status set to ${action}!`);
      setRejectingUserId(null);
      setRejectReason("");
      fetchUsers();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update KYC status");
    }
  };

  // Compute Platform Metrics
  const totalUsers = users.length;
  const activePackages = users.filter((u) => u.isActive).length;
  const pendingKyc = users.filter((u) => u.kycStatus === "pending").length;
  const totalSystemBalance = users.reduce((sum, u) => sum + (u.balance || 0), 0);

  // Filter Users
  const filteredUsers = users.filter((u) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      u.name?.toLowerCase().includes(searchLower) ||
      u.email?.toLowerCase().includes(searchLower) ||
      u.kycStatus?.toLowerCase().includes(searchLower)
    );
  });

  const kycPendingUsers = filteredUsers.filter((u) => u.kycStatus === "pending");

  return (
    <div className="premium-layout">
      <DashSidebar openSidebar={openSidebar} setOpenSidebar={setOpenSidebar} />
      <div className="premium-content-wrapper">
        <DashNavbar toggleSidebar={() => setOpenSidebar(true)} />
        <main className="premium-main-content">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "28px" }}>
            <div>
              <h1 style={{ fontSize: "28px", fontWeight: 900, marginBottom: "6px" }}>
                Admin Control Portal
              </h1>
              <p style={{ color: "var(--text-muted)", fontSize: "14px" }}>
                Monitor system metrics, review verification queues, and manage platform members.
              </p>
            </div>
            <button
              onClick={fetchUsers}
              className="btn-action"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "8px 16px",
                background: "rgba(255,255,255,0.05)",
                border: "1px solid var(--border)",
                borderRadius: "10px",
                color: "white",
              }}
            >
              <RefreshCw size={16} className={loading ? "spin-animation" : ""} />
              Refresh Data
            </button>
          </div>

          {/* Quick Metrics Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "20px",
              marginBottom: "32px",
            }}
          >
            <div className="card-premium" style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <div style={{ padding: "12px", background: "rgba(0, 255, 153, 0.1)", borderRadius: "12px", color: "var(--primary)" }}>
                <Users size={24} />
              </div>
              <div>
                <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>TOTAL USERS</span>
                <h3 style={{ fontSize: "22px", fontWeight: 800, marginTop: "4px" }}>{totalUsers}</h3>
              </div>
            </div>

            <div className="card-premium" style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <div style={{ padding: "12px", background: "rgba(34, 197, 94, 0.1)", borderRadius: "12px", color: "#22c55e" }}>
                <UserCheck size={24} />
              </div>
              <div>
                <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>ACTIVE PACKAGES</span>
                <h3 style={{ fontSize: "22px", fontWeight: 800, marginTop: "4px" }}>{activePackages}</h3>
              </div>
            </div>

            <div className="card-premium" style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <div style={{ padding: "12px", background: "rgba(251, 191, 36, 0.1)", borderRadius: "12px", color: "#fbbf24" }}>
                <ShieldAlert size={24} />
              </div>
              <div>
                <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>PENDING KYC</span>
                <h3 style={{ fontSize: "22px", fontWeight: 800, marginTop: "4px" }}>{pendingKyc}</h3>
              </div>
            </div>

            <div className="card-premium" style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <div style={{ padding: "12px", background: "rgba(139, 92, 246, 0.1)", borderRadius: "12px", color: "#8b5cf6" }}>
                <DollarSign size={24} />
              </div>
              <div>
                <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>USER BALANCES</span>
                <h3 style={{ fontSize: "22px", fontWeight: 800, marginTop: "4px" }}>₹{totalSystemBalance.toFixed(2)}</h3>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div style={{ display: "flex", gap: "16px", marginBottom: "24px", borderBottom: "1px solid var(--border)", paddingBottom: "12px" }}>
            <button
              onClick={() => { setActiveTab("kyc"); setSearchTerm(""); }}
              style={{
                fontSize: "15px",
                fontWeight: 700,
                color: activeTab === "kyc" ? "var(--primary)" : "var(--text-muted)",
                background: "transparent",
                border: "none",
                cursor: "pointer",
                paddingBottom: "8px",
                borderBottom: activeTab === "kyc" ? "2px solid var(--primary)" : "none",
              }}
            >
              KYC Approval Queue ({pendingKyc})
            </button>
            <button
              onClick={() => { setActiveTab("members"); setSearchTerm(""); }}
              style={{
                fontSize: "15px",
                fontWeight: 700,
                color: activeTab === "members" ? "var(--primary)" : "var(--text-muted)",
                background: "transparent",
                border: "none",
                cursor: "pointer",
                paddingBottom: "8px",
                borderBottom: activeTab === "members" ? "2px solid var(--primary)" : "none",
              }}
            >
              Monitor Members ({totalUsers})
            </button>
          </div>

          {/* Search Bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid var(--border)",
              borderRadius: "10px",
              padding: "10px 16px",
              marginBottom: "24px",
              maxWidth: "400px",
            }}
          >
            <Search size={18} style={{ color: "var(--text-muted)" }} />
            <input
              type="text"
              placeholder={activeTab === "kyc" ? "Search pending requests..." : "Search name, email, or status..."}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                background: "transparent",
                border: "none",
                outline: "none",
                color: "white",
                width: "100%",
                fontSize: "14px",
              }}
            />
          </div>

          {/* TABLE VIEWS */}
          {loading ? (
            <div style={{ textAlign: "center", padding: "40px" }}>
              <RefreshCw size={36} className="spin-animation" style={{ color: "var(--primary)", margin: "0 auto 16px auto" }} />
              <p style={{ color: "var(--text-muted)" }}>Loading portal metrics...</p>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              {activeTab === "kyc" ? (
                /* KYC QUEUE TAB */
                <motion.div
                  key="kyc-tab"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="card-premium"
                  style={{ padding: "0", overflowX: "auto" }}
                >
                  <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                    <thead>
                      <tr style={{ borderBottom: "1px solid var(--border)", color: "var(--text-muted)", fontSize: "13px" }}>
                        <th style={{ padding: "18px 20px" }}>USER</th>
                        <th style={{ padding: "18px 20px" }}>DOCUMENT TYPE</th>
                        <th style={{ padding: "18px 20px" }}>DOCUMENT NUMBER</th>
                        <th style={{ padding: "18px 20px" }}>DATE SUBMITTED</th>
                        <th style={{ padding: "18px 20px" }}>ACTIONS</th>
                      </tr>
                    </thead>
                    <tbody>
                      {kycPendingUsers.length === 0 ? (
                        <tr>
                          <td colSpan="5" style={{ textAlign: "center", padding: "40px", color: "var(--text-muted)" }}>
                            <ShieldCheck size={40} style={{ color: "#22c55e", marginBottom: "12px" }} />
                            <p>No pending KYC verification requests in the queue.</p>
                          </td>
                        </tr>
                      ) : (
                        kycPendingUsers.map((u) => (
                          <React.Fragment key={u._id}>
                            <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.03)", fontSize: "14px" }}>
                              <td style={{ padding: "18px 20px" }}>
                                <div style={{ fontWeight: 700 }}>{u.name}</div>
                                <div style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "2px" }}>{u.email}</div>
                              </td>
                              <td style={{ padding: "18px 20px" }}>
                                <span style={{ fontWeight: 600, color: "var(--primary)" }}>{u.kycDocumentType}</span>
                              </td>
                              <td style={{ padding: "18px 20px", fontFamily: "monospace", letterSpacing: "0.5px" }}>
                                {u.kycDocumentNumber}
                              </td>
                              <td style={{ padding: "18px 20px", color: "var(--text-muted)" }}>
                                {u.kycSubmittedAt ? new Date(u.kycSubmittedAt).toLocaleDateString() : "—"}
                              </td>
                              <td style={{ padding: "18px 20px" }}>
                                <div style={{ display: "flex", gap: "10px" }}>
                                  <button
                                    onClick={() => handleKycReview(u._id, "verified")}
                                    className="btn-action"
                                    style={{
                                      background: "rgba(34, 197, 94, 0.15)",
                                      color: "#22c55e",
                                      border: "1px solid rgba(34, 197, 94, 0.3)",
                                      borderRadius: "8px",
                                      padding: "6px 12px",
                                      fontSize: "12px",
                                      display: "flex",
                                      alignItems: "center",
                                      gap: "4px",
                                    }}
                                  >
                                    <CheckCircle size={14} /> Approve
                                  </button>
                                  <button
                                    onClick={() => setRejectingUserId(rejectingUserId === u._id ? null : u._id)}
                                    className="btn-action"
                                    style={{
                                      background: "rgba(239, 68, 68, 0.15)",
                                      color: "#ef4444",
                                      border: "1px solid rgba(239, 68, 68, 0.3)",
                                      borderRadius: "8px",
                                      padding: "6px 12px",
                                      fontSize: "12px",
                                      display: "flex",
                                      alignItems: "center",
                                      gap: "4px",
                                    }}
                                  >
                                    <XCircle size={14} /> Reject
                                  </button>
                                </div>
                              </td>
                            </tr>
                            {rejectingUserId === u._id && (
                              <tr style={{ background: "rgba(239, 68, 68, 0.02)" }}>
                                <td colSpan="5" style={{ padding: "16px 20px", borderBottom: "1px solid rgba(239, 68, 68, 0.15)" }}>
                                  <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                                    <input
                                      type="text"
                                      placeholder="Enter rejection reason (e.g. Blurry photo, Details mismatch)..."
                                      value={rejectReason}
                                      onChange={(e) => setRejectReason(e.target.value)}
                                      style={{
                                        flex: 1,
                                        padding: "10px",
                                        background: "rgba(0,0,0,0.3)",
                                        border: "1px solid rgba(239,68,68,0.3)",
                                        borderRadius: "8px",
                                        color: "white",
                                        fontSize: "13px",
                                        outline: "none",
                                      }}
                                    />
                                    <button
                                      onClick={() => handleKycReview(u._id, "rejected", rejectReason)}
                                      className="btn-action"
                                      style={{
                                        background: "#ef4444",
                                        color: "white",
                                        padding: "10px 16px",
                                        borderRadius: "8px",
                                        fontSize: "13px",
                                        fontWeight: "bold",
                                      }}
                                    >
                                      Confirm Rejection
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            )}
                          </React.Fragment>
                        ))
                      )}
                    </tbody>
                  </table>
                </motion.div>
              ) : (
                /* MONITOR ALL MEMBERS TAB */
                <motion.div
                  key="members-tab"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="card-premium"
                  style={{ padding: "0", overflowX: "auto" }}
                >
                  <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                    <thead>
                      <tr style={{ borderBottom: "1px solid var(--border)", color: "var(--text-muted)", fontSize: "13px" }}>
                        <th style={{ padding: "18px 20px" }}>USER INFO</th>
                        <th style={{ padding: "18px 20px" }}>KYC STATUS</th>
                        <th style={{ padding: "18px 20px" }}>PACKAGE STATUS</th>
                        <th style={{ padding: "18px 20px" }}>WALLET BALANCE</th>
                        <th style={{ padding: "18px 20px" }}>ROLE</th>
                        <th style={{ padding: "18px 20px" }}>CREATED AT</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredUsers.length === 0 ? (
                        <tr>
                          <td colSpan="6" style={{ textAlign: "center", padding: "40px", color: "var(--text-muted)" }}>
                            No members found matching your search.
                          </td>
                        </tr>
                      ) : (
                        filteredUsers.map((u) => (
                          <tr key={u._id} style={{ borderBottom: "1px solid rgba(255,255,255,0.03)", fontSize: "14px" }}>
                            <td style={{ padding: "18px 20px" }}>
                              <div style={{ fontWeight: 700 }}>{u.name}</div>
                              <div style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "2px" }}>{u.email}</div>
                            </td>
                            <td style={{ padding: "18px 20px" }}>
                              {u.kycStatus === "verified" && (
                                <span style={{ fontSize: "11px", fontWeight: 700, padding: "4px 10px", background: "rgba(34, 197, 94, 0.1)", color: "#22c55e", borderRadius: "50px" }}>VERIFIED</span>
                              )}
                              {u.kycStatus === "pending" && (
                                <span style={{ fontSize: "11px", fontWeight: 700, padding: "4px 10px", background: "rgba(251, 191, 36, 0.1)", color: "#fbbf24", borderRadius: "50px" }}>PENDING</span>
                              )}
                              {u.kycStatus === "rejected" && (
                                <span style={{ fontSize: "11px", fontWeight: 700, padding: "4px 10px", background: "rgba(239, 68, 68, 0.1)", color: "#ef4444", borderRadius: "50px" }}>REJECTED</span>
                              )}
                              {(!u.kycStatus || u.kycStatus === "unverified") && (
                                <span style={{ fontSize: "11px", fontWeight: 700, padding: "4px 10px", background: "rgba(255, 255, 255, 0.05)", color: "var(--text-muted)", borderRadius: "50px" }}>UNVERIFIED</span>
                              )}
                            </td>
                            <td style={{ padding: "18px 20px" }}>
                              <span className={u.isActive ? "status-active" : "status-inactive"}>
                                {u.isActive ? "ACTIVE" : "INACTIVE"}
                              </span>
                            </td>
                            <td style={{ padding: "18px 20px", fontWeight: 700, color: "var(--primary)" }}>
                              ₹{u.balance?.toFixed(2) || "0.00"}
                            </td>
                            <td style={{ padding: "18px 20px", textTransform: "capitalize", fontWeight: 600 }}>
                              {u.role || "user"}
                            </td>
                            <td style={{ padding: "18px 20px", color: "var(--text-muted)" }}>
                              {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : "—"}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </main>
      </div>
    </div>
  );
}
