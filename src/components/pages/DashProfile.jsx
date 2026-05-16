// src/components/pages/DashProfile.jsx

import React, { useState } from "react";
import { motion } from "framer-motion";
import DashNavbar from "./DashNavbar";
import DashSidebar from "./DashSidebar";
import { useAuth } from "../../context/AuthContext";
import api from "../../services/api";
import toast from "react-hot-toast";

import {
  User,
  Phone,
  Mail,
  Lock,
  Wallet,
  Edit2,
  Save,
  X,
  Shield,
  Key,
  ShieldCheck
} from "lucide-react";

import "./dashboard.css";

const DashProfile = () => {
  const { user, setUser } = useAuth();
  const [openSidebar, setOpenSidebar] = useState(false);
  const [isEditing, setIsEditing] = useState(null);
  const [formData, setFormData] = useState({
    name: user?.name || "",
    mobileNumber: user?.mobileNumber || "",
    walletAddress: user?.walletAddress || "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await api.patch("/users/updateMe", {
        name: formData.name,
        mobileNumber: formData.mobileNumber
      });
      setUser(response.data.data.user);
      toast.success("Profile updated successfully!");
      setIsEditing(null);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateWallet = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await api.patch("/users/updateMe", {
        walletAddress: formData.walletAddress
      });
      setUser(response.data.data.user);
      toast.success("Wallet address updated!");
      setIsEditing(null);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update wallet");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    if (formData.newPassword !== formData.confirmPassword) {
      return toast.error("New passwords do not match");
    }
    setLoading(true);
    try {
      await api.patch("/users/updatePassword", {
        currentPassword: formData.currentPassword,
        newPassword: formData.newPassword
      });
      toast.success("Password changed successfully!");
      setIsEditing(null);
      setFormData({ ...formData, currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to change password");
    } finally {
      setLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="premium-layout">
      <DashSidebar openSidebar={openSidebar} setOpenSidebar={setOpenSidebar} />
      
      <div className="premium-content-wrapper">
        <DashNavbar toggleSidebar={() => setOpenSidebar(true)} />
        
        <main className="premium-main-content">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            style={{ maxWidth: '1000px', margin: '0 auto' }}
          >
            <motion.div variants={itemVariants} className="mb-10">
              <h1 style={{ fontSize: '32px', fontWeight: 900, marginBottom: '8px' }}>Profile Settings</h1>
              <p style={{ color: 'var(--text-muted)' }}>Manage your personal information and security preferences.</p>
            </motion.div>

            <div className="bottom-grid">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                {/* Personal Info Card */}
                <motion.div variants={itemVariants} className="card-premium">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', paddingBottom: '16px', borderBottom: '1px solid var(--border)' }}>
                    <h3 style={{ fontSize: '18px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <User size={20} style={{ color: 'var(--primary)' }} /> Personal Details
                    </h3>
                    <button 
                      onClick={() => setIsEditing(isEditing === 'profile' ? null : 'profile')}
                      style={{ fontSize: '13px', fontWeight: 700, color: isEditing === 'profile' ? '#ef4444' : 'var(--primary)', background: 'transparent' }}
                    >
                      {isEditing === 'profile' ? 'Cancel' : 'Edit Profile'}
                    </button>
                  </div>

                  {isEditing === 'profile' ? (
                    <form onSubmit={handleUpdateProfile} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                      <div className="distribution-grid">
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                          <label className="ref-code-label">Full Name</label>
                          <input 
                            type="text" 
                            name="name" 
                            style={{ width: '100%', padding: '12px 16px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border)', borderRadius: '12px', color: 'white' }}
                            value={formData.name} 
                            onChange={handleChange} 
                            required 
                          />
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                          <label className="ref-code-label">Mobile Number</label>
                          <input 
                            type="text" 
                            name="mobileNumber" 
                            style={{ width: '100%', padding: '12px 16px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border)', borderRadius: '12px', color: 'white' }}
                            value={formData.mobileNumber} 
                            onChange={handleChange} 
                          />
                        </div>
                      </div>
                      <button type="submit" className="btn-action btn-action-primary" disabled={loading} style={{ width: 'fit-content' }}>
                        {loading ? "Updating..." : "Save Changes"}
                      </button>
                    </form>
                  ) : (
                    <div className="distribution-grid">
                      <div className="dist-card">
                        <p className="dist-label">Full Name</p>
                        <p className="dist-value">{user?.name}</p>
                      </div>
                      <div className="dist-card">
                        <p className="dist-label">Email Address</p>
                        <p className="dist-value" style={{ fontSize: '16px' }}>{user?.email}</p>
                      </div>
                      <div className="dist-card">
                        <p className="dist-label">Phone Number</p>
                        <p className="dist-value">{user?.mobileNumber || "N/A"}</p>
                      </div>
                      <div className="dist-card">
                        <p className="dist-label">User ID</p>
                        <p className="dist-value" style={{ color: 'var(--primary)' }}>{user?.referralCode}</p>
                      </div>
                    </div>
                  )}
                </motion.div>

                {/* Wallet Info Card */}
                <motion.div variants={itemVariants} className="card-premium">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', paddingBottom: '16px', borderBottom: '1px solid var(--border)' }}>
                    <h3 style={{ fontSize: '18px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Wallet size={20} style={{ color: 'var(--secondary)' }} /> Payout Wallet
                    </h3>
                    <button 
                      onClick={() => setIsEditing(isEditing === 'wallet' ? null : 'wallet')}
                      style={{ fontSize: '13px', fontWeight: 700, color: isEditing === 'wallet' ? '#ef4444' : 'var(--secondary)', background: 'transparent' }}
                    >
                      {isEditing === 'wallet' ? 'Cancel' : 'Update Wallet'}
                    </button>
                  </div>

                  {isEditing === 'wallet' ? (
                    <form onSubmit={handleUpdateWallet} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label className="ref-code-label">USDT Wallet Address (BEP20)</label>
                        <input 
                          type="text" 
                          name="walletAddress" 
                          style={{ width: '100%', padding: '12px 16px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border)', borderRadius: '12px', color: 'white', fontFamily: 'monospace' }}
                          value={formData.walletAddress} 
                          onChange={handleChange} 
                          required 
                        />
                      </div>
                      <button type="submit" className="btn-action" style={{ width: 'fit-content', background: 'var(--secondary)', color: '#000' }} disabled={loading}>
                        {loading ? "Updating..." : "Save Wallet"}
                      </button>
                    </form>
                  ) : (
                    <div style={{ padding: '20px', background: 'rgba(0,0,0,0.2)', borderRadius: '16px', border: '1px solid var(--border)' }}>
                      <p className="dist-label">Connected BEP20 Address</p>
                      <p style={{ fontFamily: 'monospace', color: 'var(--secondary)', wordBreak: 'break-all', marginTop: '4px' }}>
                        {user?.walletAddress || "No wallet linked yet"}
                      </p>
                    </div>
                  )}
                </motion.div>
              </div>

              {/* Security Sidebar */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <motion.div variants={itemVariants} className="card-premium">
                  <h3 style={{ fontSize: '18px', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <ShieldCheck size={20} style={{ color: '#ef4444' }} /> Security
                  </h3>

                  {isEditing === 'password' ? (
                    <form onSubmit={handleUpdatePassword} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      <input 
                        type="password" 
                        name="currentPassword" 
                        placeholder="Current Password" 
                        style={{ width: '100%', padding: '10px 14px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border)', borderRadius: '10px', color: 'white', fontSize: '14px' }}
                        value={formData.currentPassword} 
                        onChange={handleChange} 
                        required 
                      />
                      <input 
                        type="password" 
                        name="newPassword" 
                        placeholder="New Password" 
                        style={{ width: '100%', padding: '10px 14px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border)', borderRadius: '10px', color: 'white', fontSize: '14px' }}
                        value={formData.newPassword} 
                        onChange={handleChange} 
                        required 
                      />
                      <input 
                        type="password" 
                        name="confirmPassword" 
                        placeholder="Confirm Password" 
                        style={{ width: '100%', padding: '10px 14px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border)', borderRadius: '10px', color: 'white', fontSize: '14px' }}
                        value={formData.confirmPassword} 
                        onChange={handleChange} 
                        required 
                      />
                      <button type="submit" className="btn-action" style={{ background: '#ef4444', color: 'white', marginTop: '10px' }} disabled={loading}>
                        Update Password
                      </button>
                      <button type="button" onClick={() => setIsEditing(null)} style={{ background: 'transparent', color: 'var(--text-muted)', fontSize: '12px', fontWeight: 700 }}>
                        Cancel
                      </button>
                    </form>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      <div style={{ padding: '16px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)' }}>PASSWORD</span>
                        <button onClick={() => setIsEditing('password')} style={{ background: 'transparent', color: '#ef4444' }}><Edit2 size={16} /></button>
                      </div>
                      <div style={{ padding: '16px', background: 'rgba(34, 197, 94, 0.05)', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)' }}>2FA AUTH</span>
                        <span style={{ fontSize: '10px', fontWeight: 800, color: '#22c55e', background: 'rgba(34, 197, 94, 0.1)', padding: '2px 8px', borderRadius: '4px' }}>ENABLED</span>
                      </div>
                    </div>
                  )}
                </motion.div>
                
                <motion.div variants={itemVariants} className="card-premium" style={{ background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.1) 0%, transparent 100%)' }}>
                  <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                    <strong>Security Tip:</strong> Never share your password or referral code with anyone. Our support team will never ask for your password.
                  </p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default DashProfile;