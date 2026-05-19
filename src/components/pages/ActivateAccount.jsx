import React, { useState } from 'react';
import DashSidebar from "./DashSidebar";
import DashNavbar from "./DashNavbar";
import { motion } from "framer-motion";
import { Zap, Info, Wallet, CreditCard, Sparkles } from "lucide-react";
import toast from "react-hot-toast";
import "./dashboard.css";
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';  
import { useNavigate } from 'react-router-dom';

const ActivateAccount = () => {
  const navigate = useNavigate();
  const [openSidebar, setOpenSidebar] = useState(false);
  const [loading, setLoading] = useState(false);
  const [payMethod, setPayMethod] = useState("wallet"); // "wallet" or "gateway"
  const [form, setForm] = useState({
    userId: "",
    packageType: "",
    amount: "",
  });

  const { user, refreshUser } = useAuth();

  const handleBalanceActivation = async () => {
    const num = Number(form.amount);
    if (!form.amount || Number.isNaN(num) || num < 100) {
      toast.error("Please enter a valid activation amount (min ₹100).");
      return;
    }
    if (user.balance < num) {
      toast.error("Insufficient balance in your wallet.");
      return;
    }

    try {
      setLoading(true);
      const { data } = await api.post("/payment/activate-with-balance", {
        amount: num,
        packageType: form.packageType,
        targetUserId: form.userId,
      });

      if (refreshUser) await refreshUser();
      toast.success(data.message || "Account activated successfully!");
      setTimeout(() => {
        navigate("/transaction-statement");
      }, 1500);
    } catch (err) {
      toast.error(err.response?.data?.message || "Wallet activation failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleGatewayPayment = async () => {
    const num = Number(form.amount);
    if (!form.amount || Number.isNaN(num) || num < 100) {
      toast.error("Please enter a valid activation amount (min ₹100).");
      return;
    }

    try {
      setLoading(true);
      const { data } = await api.post("/payment/create-order", {
        amount: num,
      });

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: data.order.amount,
        currency: data.order.currency,
        name: "TradeMeta",
        description: "Account Activation",
        order_id: data.order.id,

        handler: async function (response) {
          try {
            await api.post("/payment/verify-payment", {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              amount: num,
              packageType: form.packageType,
              targetUserId: form.userId,
            });

            if (refreshUser) await refreshUser();

            toast.success("Account activated successfully!");
            setTimeout(() => {
              navigate("/transaction-statement");
            }, 1500);

          } catch (err) {
            toast.error(err.response?.data?.message || "Payment verification failed");
          }
        },

        prefill: {
          name: user?.name,
          email: user?.email,
        },

        theme: {
          color: "#00ff99",
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();

    } catch (error) {
      console.error("Gateway activation error:", error);
      toast.error("Failed to initialize gateway. Please use wallet balance if available.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (payMethod === "wallet") {
      handleBalanceActivation();
    } else {
      handleGatewayPayment();
    }
  };

  const autofillSelf = () => {
    setForm((prev) => ({ ...prev, userId: user?.referralCode || user?._id || "" }));
    toast.success("Filled self referral ID!");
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
            style={{ maxWidth: '800px', margin: '0 auto' }}
          >
            <motion.div variants={itemVariants} className="mb-10">
              <h1 style={{ fontSize: '32px', fontWeight: 900, marginBottom: '8px' }}>Activate Account</h1>
              <p style={{ color: 'var(--text-muted)' }}>Unlock premium trading features and downline levels by activating your account.</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '24px' }}>
              <motion.div variants={itemVariants} className="card-premium" style={{ padding: '20px' }}>
                <p style={{ color: 'var(--text-muted)', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', marginBottom: '6px' }}>Available Balance</p>
                <h4 style={{ fontSize: '24px', color: 'var(--primary)', fontWeight: 800 }}>₹{(user?.balance ?? 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</h4>
              </motion.div>
              
              <motion.div variants={itemVariants} className="card-premium" style={{ padding: '20px' }}>
                <p style={{ color: 'var(--text-muted)', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', marginBottom: '6px' }}>Account Status</p>
                <h4 style={{ fontSize: '24px', color: user?.isActive ? '#22c55e' : '#ef4444', fontWeight: 800 }}>
                  {user?.isActive ? "ACTIVE" : "INACTIVE"}
                </h4>
              </motion.div>
              
              <motion.div variants={itemVariants} className="card-premium" style={{ padding: '20px', background: 'rgba(0, 255, 153, 0.05)', display: 'flex', alignItems: 'center', gap: '16px', gridColumn: 'span 2' }}>
                <Info size={24} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                  Choose a package, enter the target member's User ID (or click "Self"), specify the amount, and pay using wallet or Razorpay. Minimum is <strong>₹100</strong>.
                </p>
              </motion.div>
            </div>

            <motion.div variants={itemVariants} className="card-premium">
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                
                {/* DUAL SELECTOR */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                  
                  {/* TARGET ID */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <label className="ref-code-label">Target User ID / Referral Code *</label>
                      <button 
                        type="button" 
                        onClick={autofillSelf}
                        style={{ background: 'transparent', border: 'none', color: 'var(--primary)', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}
                      >
                        [ Use Self ]
                      </button>
                    </div>
                    <input 
                      type="text" 
                      name="userId" 
                      placeholder="Enter Referral Code or ID to activate"
                      style={{ width: '100%', padding: '14px 18px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border)', borderRadius: '14px', color: 'white' }}
                      value={form.userId} 
                      onChange={handleChange} 
                      required
                    />
                  </div>
                  
                  {/* PACKAGE TYPE */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label className="ref-code-label">Package Type *</label>
                    <select
                      name="packageType"
                      style={{ width: '100%', padding: '14px 18px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border)', borderRadius: '14px', color: 'white', appearance: 'none' }}
                      value={form.packageType}
                      onChange={handleChange}
                      required
                    >
                      <option value="" style={{ background: 'var(--bg-card)' }}>Select a Package</option>
                      <option value="basic" style={{ background: 'var(--bg-card)' }}>Basic Package (1% Daily ROI)</option>
                      <option value="standard" style={{ background: 'var(--bg-card)' }}>Standard Package (1.5% Daily ROI)</option>
                      <option value="premium" style={{ background: 'var(--bg-card)' }}>Premium Package (2% Daily ROI)</option>
                    </select>
                  </div>
                </div>

                {/* ACTIVATION AMOUNT */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label className="ref-code-label">Activation Amount (₹ INR) *</label>
                  <input 
                    type="number" 
                    name="amount" 
                    placeholder="e.g. 100, 500, 1000, 5000"
                    style={{ width: '100%', padding: '14px 18px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border)', borderRadius: '14px', color: 'white', fontSize: '20px', fontWeight: 700 }}
                    value={form.amount} 
                    onChange={handleChange} 
                    min="100"
                    step="100"
                    required
                  />
                </div>

                {/* PAYMENT METHOD SELECTOR */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <label className="ref-code-label">Select Payment Mode</label>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
                    
                    {/* Pay via wallet balance */}
                    <div
                      onClick={() => setPayMethod("wallet")}
                      style={{
                        padding: '16px',
                        borderRadius: '12px',
                        border: payMethod === "wallet" ? '1px solid var(--primary)' : '1px solid var(--border)',
                        background: payMethod === "wallet" ? 'rgba(0, 255, 153, 0.05)' : 'rgba(0,0,0,0.2)',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '6px'
                      }}
                    >
                      <Wallet size={24} style={{ color: payMethod === "wallet" ? 'var(--primary)' : 'var(--text-muted)' }} />
                      <span style={{ fontWeight: 700, color: payMethod === "wallet" ? 'var(--primary)' : 'white' }}>Pay via Wallet Balance</span>
                      <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Fastest activation</span>
                    </div>

                    {/* Pay via razorpay */}
                    <div
                      onClick={() => setPayMethod("gateway")}
                      style={{
                        padding: '16px',
                        borderRadius: '12px',
                        border: payMethod === "gateway" ? '1px solid var(--primary)' : '1px solid var(--border)',
                        background: payMethod === "gateway" ? 'rgba(0, 255, 153, 0.05)' : 'rgba(0,0,0,0.2)',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '6px'
                      }}
                    >
                      <CreditCard size={24} style={{ color: payMethod === "gateway" ? 'var(--primary)' : 'var(--text-muted)' }} />
                      <span style={{ fontWeight: 700, color: payMethod === "gateway" ? 'var(--primary)' : 'white' }}>Pay via Live Gateway</span>
                      <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>UPI / Cards / Banking</span>
                    </div>

                  </div>
                </div>

                {/* YIELD & SUMMARY */}
                <div style={{ padding: '20px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '16px', border: '1px dotted var(--border)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Package Yield</span>
                    <span style={{ fontWeight: 700, color: 'var(--primary)' }}>Variable Daily ROI</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Total Amount</span>
                    <span style={{ fontWeight: 800, color: 'var(--primary)', fontSize: '18px' }}>₹{form.amount ? Number(form.amount).toLocaleString("en-IN", { minimumFractionDigits: 2 }) : '0.00'}</span>
                  </div>
                </div>

                <button type="submit" disabled={loading} className="btn-action btn-action-primary" style={{ height: '60px', fontSize: '18px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' }}>
                  <Zap size={20} /> 
                  {loading ? "Processing activation..." : `Activate Account (${payMethod === "wallet" ? "Wallet" : "Gateway"})`}
                </button>
              </form>
            </motion.div>
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default ActivateAccount;
