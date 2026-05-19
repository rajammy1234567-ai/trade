// src/components/pages/DashboardLayout.jsx

import React, { useState } from "react";
import { motion } from "framer-motion";
import { useAuth } from "../../context/AuthContext";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

import {
  Wallet,
  TrendingUp,
  Users,
  Zap,
  ArrowUpRight,
  ArrowDownLeft,
  CircleDollarSign,
  PieChart,
  History,
  ShieldCheck,
  Copy,
  ExternalLink,
  ChevronRight
} from "lucide-react";

import DashSidebar from "./DashSidebar";
import DashNavbar from "./DashNavbar";
import "./dashboard.css";

const StatCard = ({ title, value, icon: Icon, trend, colorClass }) => (
  <div className="card-premium">
    <div className="flex justify-between items-start mb-4" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <div className={`stat-icon-wrapper ${colorClass}`}>
        <Icon size={24} style={{ color: 'inherit' }} />
      </div>
      {trend && (
        <div className={`trend-badge ${trend > 0 ? 'trend-up' : 'trend-down'}`}>
          {trend > 0 ? '+' : ''}{trend}%
          {trend > 0 ? <ArrowUpRight size={14} /> : <ArrowDownLeft size={14} />}
        </div>
      )}
    </div>
    <div>
      <p className="stat-label">{title}</p>
      <h3 className="stat-value">{value}</h3>
    </div>
  </div>
);

const DashboardLayout = () => {
  const { user } = useAuth();
  const [openSidebar, setOpenSidebar] = useState(false);

  const navigate = useNavigate();

  const userId = user?._id || user?.id;

  const copyReferralLink = () => {
    const ref = userId || user?.referralCode;
    const link = `${window.location.origin}/signup?ref=${ref}`;
    navigator.clipboard.writeText(link);
    toast.success("Referral link copied!");
  };

  const copyUserId = () => {
    if (userId) {
      navigator.clipboard.writeText(userId);
      toast.success("User ID copied!");
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100 } }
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
          >
            {/* Header Section */}
            <motion.div variants={itemVariants} className="header-flex" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '24px', marginBottom: '40px' }}>
              <div style={{ flex: '1 1 300px' }}>
                <h1 style={{ fontSize: '36px', fontWeight: 900, marginBottom: '8px' }}>
                  Welcome back, <span style={{ color: 'var(--primary)' }}>{user?.name || 'Trader'}</span> 👋
                </h1>
                <p style={{ color: 'var(--text-muted)', fontWeight: 500 }}>Monitor your trading performance and network growth.</p>
              </div>
              
              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', flex: '1 1 auto', justifyContent: 'flex-end', minWidth: '280px' }}>
                <div className="referral-box">
                  <div>
                    <p className="ref-code-label">My User ID (for referrals)</p>
                    <p className="ref-code" style={{ fontSize: '13px' }} title={userId}>
                      {userId ? `${userId.slice(0, 8)}…${userId.slice(-6)}` : '—'}
                    </p>
                  </div>
                  <button onClick={copyUserId} className="copy-btn" title="Copy User ID">
                    <Copy size={20} />
                  </button>
                </div>
                <div className="referral-box">
                  <div>
                    <p className="ref-code-label">Referral Code</p>
                    <p className="ref-code">{user?.referralCode || 'NOTSET'}</p>
                  </div>
                  <button onClick={copyReferralLink} className="copy-btn" title="Copy Referral Link">
                    <Copy size={20} />
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div variants={itemVariants} className="quick-actions-grid">
              <button onClick={() => navigate("/add-funds")} className="btn-action btn-action-primary" >
                <CircleDollarSign size={20} /> Add Funds
              </button>
              <button onClick={() => navigate("/activate-account")} className="btn-action" style={{ background: 'rgba(255, 165, 0, 0.1)', color: 'orange', border: '1px solid rgba(255, 165, 0, 0.2)' }}>
                <Zap size={20} /> Activate Id
              </button>
              <button onClick={() => navigate("/withdrawl")} className="btn-action" style={{ background: 'rgba(34, 197, 94, 0.1)', color: '#22c55e', border: '1px solid rgba(34, 197, 94, 0.2)' }}>
                <ExternalLink size={20} /> Withdraw
              </button>
              <button className="btn-action btn-action-secondary">
                <History size={20} /> History
              </button>
            </motion.div>

            {/* Main Stats Grid */}
            <motion.div variants={itemVariants} className="stats-grid">
              <StatCard 
                title="Total Balance" 
                value={`Rs ${user?.balance?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) || '0.00'}`} 
                icon={Wallet} 
                trend={12.4} 
                colorClass="text-primary" 
              />
              <StatCard 
                title="Total Earnings" 
                value={`$${user?.totalEarnings?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) || '0.00'}`} 
                icon={TrendingUp} 
                trend={8.2} 
                colorClass="text-secondary" 
              />
              <StatCard 
                title="Direct Referrals" 
                value={user?.directReferrals ?? "0"} 
                icon={Users} 
                trend={4.5} 
                colorClass="text-accent" 
              />
              <StatCard 
                title="Team Size" 
                value={user?.teamSize || "0"} 
                icon={ShieldCheck} 
                trend={15.0} 
                colorClass="text-primary" 
              />
            </motion.div>

            {/* Bottom Section */}
            <div className="bottom-grid">
              {/* Earning Breakdown */}
              <motion.div variants={itemVariants} className="card-premium">
                <div className="flex justify-between items-center mb-8" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                  <h3 style={{ fontSize: '20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <PieChart size={24} style={{ color: 'var(--primary)' }} /> Earning Distribution
                  </h3>
                  <button className="text-muted" style={{ fontSize: '13px', background: 'transparent', color: 'var(--text-muted)' }}>View Details <ChevronRight size={14} /></button>
                </div>
                
                <div className="distribution-grid">
                  {[
                    { label: 'Referral Income', val: user?.referralEarnings, color: 'var(--primary)' },
                    { label: 'Level Income', val: user?.levelEarnings, color: 'var(--secondary)' },
                    { label: 'Cashback Income', val: user?.cashbackEarnings, color: '#fbbf24' },
                    { label: 'Royalty Incentive', val: user?.royaltyEarnings || 0, color: '#a855f7' }
                  ].map((item) => (
                    <div key={item.label} className="dist-card">
                      <p className="dist-label">{item.label}</p>
                      <p className="dist-value" style={{ color: item.color }}>
                        ${item.val?.toLocaleString(undefined, { minimumFractionDigits: 2 }) || '0.00'}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Account Status Card */}
              <motion.div variants={itemVariants} className="card-premium" style={{ background: 'linear-gradient(135deg, rgba(0, 255, 153, 0.05) 0%, transparent 100%)' }}>
                <h3 style={{ fontSize: '20px', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <ShieldCheck size={24} style={{ color: 'var(--primary)' }} /> Account Security
                </h3>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '14px' }}>
                    <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)' }}>ACCOUNT STATUS</span>
                    <span className={user?.isActive ? 'status-active' : 'status-inactive'}>
                      {user?.isActive ? 'ACTIVE' : 'INACTIVE'}
                    </span>
                  </div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '14px' }}>
                    <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)' }}>KYC VERIFICATION</span>
                    {user?.kycStatus === 'verified' && (
                      <span style={{ fontSize: '11px', fontWeight: 700, padding: '4px 12px', background: 'rgba(34, 197, 94, 0.1)', color: '#22c55e', borderRadius: '50px' }}>VERIFIED</span>
                    )}
                    {user?.kycStatus === 'pending' && (
                      <span style={{ fontSize: '11px', fontWeight: 700, padding: '4px 12px', background: 'rgba(251, 191, 36, 0.1)', color: '#fbbf24', borderRadius: '50px' }}>PENDING</span>
                    )}
                    {user?.kycStatus === 'rejected' && (
                      <span style={{ fontSize: '11px', fontWeight: 700, padding: '4px 12px', background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', borderRadius: '50px' }}>REJECTED</span>
                    )}
                    {(!user?.kycStatus || user?.kycStatus === 'unverified') && (
                      <span style={{ fontSize: '11px', fontWeight: 700, padding: '4px 12px', background: 'rgba(255, 255, 255, 0.05)', color: 'var(--text-muted)', borderRadius: '50px' }}>UNVERIFIED</span>
                    )}
                  </div>
                </div>

                <div style={{ marginTop: '30px' }}>
                  {user?.kycStatus === 'verified' && (
                    <button className="btn-action btn-action-primary" style={{ width: '100%', background: 'rgba(34, 197, 94, 0.1)', color: '#22c55e', border: '1px solid rgba(34, 197, 94, 0.2)' }} disabled>
                      Verification Complete
                    </button>
                  )}
                  {user?.kycStatus === 'pending' && (
                    <button className="btn-action btn-action-primary" style={{ width: '100%', background: 'rgba(251, 191, 36, 0.1)', color: '#fbbf24', border: '1px solid rgba(251, 191, 36, 0.2)' }} disabled>
                      Review In Progress
                    </button>
                  )}
                  {user?.kycStatus === 'rejected' && (
                    <button className="btn-action btn-action-primary" style={{ width: '100%', background: '#ef4444', color: 'white' }} onClick={() => navigate('/kyc')}>
                      Re-submit KYC Documents
                    </button>
                  )}
                  {(!user?.kycStatus || user?.kycStatus === 'unverified') && (
                    <button className="btn-action btn-action-primary" style={{ width: '100%' }} onClick={() => navigate('/kyc')}>
                      Complete KYC Verification
                    </button>
                  )}
                  <p style={{ fontSize: '12px', color: 'var(--text-muted)', textAlign: 'center', marginTop: '12px' }}>
                    Verification helps protect your funds and increase withdrawal limits.
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;