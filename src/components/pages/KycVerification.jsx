import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import DashSidebar from "./DashSidebar";
import DashNavbar from "./DashNavbar";
import { useAuth } from "../../context/AuthContext";
import api from "../../services/api";
import toast from "react-hot-toast";
import {
  Shield,
  ShieldCheck,
  ShieldAlert,
  Clock,
  FileText,
  UploadCloud,
  CheckCircle,
  HelpCircle,
} from "lucide-react";
import "./dashboard.css";

export default function KycVerification() {
  const navigate = useNavigate();
  const { user, refreshUser } = useAuth();
  const [openSidebar, setOpenSidebar] = useState(false);
  const [documentType, setDocumentType] = useState("Aadhaar");
  const [documentNumber, setDocumentNumber] = useState("");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);
  const [mockFileName, setMockFileName] = useState("");

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setMockFileName(e.target.files[0].name);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!documentNumber.trim() || !fullName.trim()) {
      toast.error("Please fill in all the details.");
      return;
    }

    try {
      setLoading(true);
      const { data } = await api.post("/users/kyc/submit", {
        documentType,
        documentNumber,
      });
      toast.success(data.message || "KYC documents submitted successfully!");
      if (refreshUser) await refreshUser();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to submit KYC");
    } finally {
      setLoading(false);
    }
  };

  const kycStatus = user?.kycStatus || "unverified";

  return (
    <div className="premium-layout">
      <DashSidebar openSidebar={openSidebar} setOpenSidebar={setOpenSidebar} />
      <div className="premium-content-wrapper">
        <DashNavbar toggleSidebar={() => setOpenSidebar(true)} />
        <main className="premium-main-content">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ maxWidth: "600px", margin: "0 auto" }}
          >
            <div style={{ marginBottom: "24px" }}>
              <h1 style={{ fontSize: "28px", fontWeight: 900, marginBottom: "6px" }}>
                Identity Verification (KYC)
              </h1>
              <p style={{ color: "var(--text-muted)", fontSize: "14px" }}>
                Complete identity clearance to enable instant withdrawals.
              </p>
            </div>

            {/* STATUS: VERIFIED */}
            {kycStatus === "verified" && (
              <motion.div
                className="card-premium"
                style={{
                  textAlign: "center",
                  padding: "40px 24px",
                  border: "1px solid rgba(34, 197, 94, 0.3)",
                  background: "linear-gradient(135deg, rgba(34, 197, 94, 0.05) 0%, transparent 100%)",
                }}
              >
                <div
                  style={{
                    width: "80px",
                    height: "80px",
                    borderRadius: "50%",
                    background: "rgba(34, 197, 94, 0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 20px auto",
                  }}
                >
                  <ShieldCheck size={44} style={{ color: "#22c55e" }} />
                </div>
                <h2 style={{ fontSize: "22px", fontWeight: 800, color: "#22c55e", marginBottom: "12px" }}>
                  Verification Complete!
                </h2>
                <p style={{ color: "var(--text-muted)", fontSize: "14px", lineHeight: 1.6, marginBottom: "24px" }}>
                  Congratulations! Your KYC documents have been reviewed and approved. Your account is fully compliant, and you have unlocked unlimited access to withdrawals and trading operations.
                </p>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "12px",
                    padding: "16px",
                    background: "rgba(0,0,0,0.2)",
                    borderRadius: "14px",
                    textAlign: "left",
                    fontSize: "13px",
                  }}
                >
                  <div>
                    <span style={{ color: "var(--text-muted)" }}>Doc Type:</span>
                    <p style={{ fontWeight: 700, marginTop: "2px" }}>{user?.kycDocumentType || "Verified ID"}</p>
                  </div>
                  <div>
                    <span style={{ color: "var(--text-muted)" }}>Status:</span>
                    <p style={{ fontWeight: 700, color: "#22c55e", marginTop: "2px" }}>ACTIVE / VERIFIED</p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* STATUS: PENDING */}
            {kycStatus === "pending" && (
              <motion.div
                className="card-premium"
                style={{
                  textAlign: "center",
                  padding: "40px 24px",
                  border: "1px solid rgba(251, 191, 36, 0.3)",
                  background: "linear-gradient(135deg, rgba(251, 191, 36, 0.05) 0%, transparent 100%)",
                }}
              >
                <div
                  style={{
                    width: "80px",
                    height: "80px",
                    borderRadius: "50%",
                    background: "rgba(251, 191, 36, 0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 20px auto",
                  }}
                >
                  <Clock size={44} style={{ color: "#fbbf24" }} />
                </div>
                <h2 style={{ fontSize: "22px", fontWeight: 800, color: "#fbbf24", marginBottom: "12px" }}>
                  Verification In Progress
                </h2>
                <p style={{ color: "var(--text-muted)", fontSize: "14px", lineHeight: 1.6, marginBottom: "20px" }}>
                  We are currently reviewing your submitted KYC document details. Verification is typically completed within 12 to 24 hours. You will be notified automatically.
                </p>
                <div
                  style={{
                    padding: "14px",
                    background: "rgba(255,255,255,0.03)",
                    borderRadius: "12px",
                    fontSize: "13px",
                    color: "var(--text-muted)",
                    textAlign: "left",
                  }}
                >
                  <p style={{ marginBottom: "6px" }}>
                    <strong style={{ color: "white" }}>Submitted ID:</strong> {user?.kycDocumentType}
                  </p>
                  <p>
                    <strong style={{ color: "white" }}>Doc Number:</strong>{" "}
                    {user?.kycDocumentNumber ? `•••• ${user.kycDocumentNumber.slice(-4)}` : "—"}
                  </p>
                </div>
              </motion.div>
            )}

            {/* STATUS: UNVERIFIED or REJECTED */}
            {(kycStatus === "unverified" || kycStatus === "rejected") && (
              <motion.div className="card-premium" style={{ padding: "28px" }}>
                {kycStatus === "rejected" && (
                  <motion.div
                    style={{
                      display: "flex",
                      gap: "14px",
                      background: "rgba(239, 68, 68, 0.1)",
                      border: "1px solid rgba(239, 68, 68, 0.25)",
                      borderRadius: "14px",
                      padding: "16px",
                      marginBottom: "24px",
                    }}
                  >
                    <ShieldAlert size={24} style={{ color: "#ef4444", flexShrink: 0 }} />
                    <div>
                      <h4 style={{ fontSize: "15px", fontWeight: 700, color: "#ef4444", marginBottom: "4px" }}>
                        Previous KYC Rejected
                      </h4>
                      <p style={{ fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.5 }}>
                        Reason: <strong>{user?.kycRejectReason || "Invalid or illegible documents."}</strong>
                      </p>
                      <p style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "6px" }}>
                        Please review the reject reason and submit clear details below.
                      </p>
                    </div>
                  </motion.div>
                )}

                <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "20px", display: "flex", alignItems: "center", gap: "10px" }}>
                  <Shield size={20} style={{ color: "var(--primary)" }} /> Submit Documents
                </h3>

                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                  <div>
                    <label className="ref-code-label">Select Document Type</label>
                    <select
                      value={documentType}
                      onChange={(e) => setDocumentType(e.target.value)}
                      style={{
                        width: "100%",
                        padding: "12px 16px",
                        background: "rgba(0,0,0,0.25)",
                        border: "1px solid var(--border)",
                        borderRadius: "10px",
                        color: "white",
                        outline: "none",
                      }}
                    >
                      <option value="Aadhaar" style={{ background: "#111" }}>Aadhaar Card (India)</option>
                      <option value="PAN" style={{ background: "#111" }}>PAN Card (India)</option>
                      <option value="Passport" style={{ background: "#111" }}>Passport (International)</option>
                    </select>
                  </div>

                  <div>
                    <label className="ref-code-label">Full Name (As on Document)</label>
                    <input
                      type="text"
                      placeholder="e.g. John Doe"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                      style={{
                        width: "100%",
                        padding: "12px 16px",
                        background: "rgba(0,0,0,0.25)",
                        border: "1px solid var(--border)",
                        borderRadius: "10px",
                        color: "white",
                        outline: "none",
                      }}
                    />
                  </div>

                  <div>
                    <label className="ref-code-label">Document Number</label>
                    <input
                      type="text"
                      placeholder={documentType === "Aadhaar" ? "12 Digit Aadhaar Number" : "Document identification number"}
                      value={documentNumber}
                      onChange={(e) => setDocumentNumber(e.target.value)}
                      required
                      style={{
                        width: "100%",
                        padding: "12px 16px",
                        background: "rgba(0,0,0,0.25)",
                        border: "1px solid var(--border)",
                        borderRadius: "10px",
                        color: "white",
                        outline: "none",
                      }}
                    />
                  </div>

                  <div>
                    <label className="ref-code-label">Upload Document Front Photo</label>
                    <div
                      style={{
                        border: "2px dashed var(--border)",
                        borderRadius: "12px",
                        padding: "24px",
                        textAlign: "center",
                        background: "rgba(255,255,255,0.01)",
                        cursor: "pointer",
                        position: "relative",
                      }}
                    >
                      <input
                        type="file"
                        accept="image/*,application/pdf"
                        onChange={handleFileChange}
                        style={{
                          position: "absolute",
                          top: 0,
                          left: 0,
                          width: "100%",
                          height: "100%",
                          opacity: 0,
                          cursor: "pointer",
                        }}
                      />
                      <UploadCloud size={32} style={{ color: "var(--primary)", marginBottom: "8px", margin: "0 auto" }} />
                      <p style={{ fontSize: "14px", fontWeight: 600, color: "white", marginBottom: "4px" }}>
                        {mockFileName || "Click to upload Front Side"}
                      </p>
                      <p style={{ fontSize: "11px", color: "var(--text-muted)" }}>
                        Supports JPEG, PNG or PDF. Max size 5MB.
                      </p>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-action btn-action-primary"
                    style={{
                      height: "48px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "10px",
                      marginTop: "10px",
                    }}
                  >
                    <CheckCircle size={18} />
                    {loading ? "Submitting..." : "Submit for Verification"}
                  </button>
                </form>
              </motion.div>
            )}

            <div style={{ display: "flex", justifyContent: "center", gap: "24px", marginTop: "24px" }}>
              <button
                onClick={() => navigate("/dashboard")}
                style={{
                  fontSize: "13px",
                  color: "var(--text-muted)",
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                Back to Dashboard
              </button>
              <button
                onClick={() => navigate("/generate-ticket")}
                style={{
                  fontSize: "13px",
                  color: "var(--primary)",
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                }}
              >
                <HelpCircle size={14} /> Need Help? Contact Support
              </button>
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}
