// src/components/pages/ActivateAccount.jsx

import React, { useState } from 'react';
import DashSidebar from "./DashSidebar";
import DashNavbar from "./DashNavbar";
import { motion } from "framer-motion";
import { Zap, Info, Wallet } from "lucide-react";
import toast from "react-hot-toast";
import "./dashboard.css";
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';  
import { useNavigate } from 'react-router-dom';

const ActivateAccount = () => {
  const navigate = useNavigate();
  const [openSidebar, setOpenSidebar] = useState(false);
   const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    userId: "",
    packageType: "",
    amount: "",
  });

  const { user, refreshUser } = useAuth();

   const handlePayment = async () => {
  try {
    const { data } = await api.post("/payment/create-order", {
      amount: form.amount,
    });

    console.log(data);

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
            amount: Number(form.amount),
            packageType: form.packageType,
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
        color: "#3399cc",
      },
    };

    const razorpay = new window.Razorpay(options);

    razorpay.open();

  } catch (error) {
    console.log(error);
    toast.error("Something went wrong");
  }
};


  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Activate ID Form:", form);
    // Add logic for account activation here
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
              <p style={{ color: 'var(--text-muted)' }}>Unlock premium trading features by activating your account with a package.</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <motion.div variants={itemVariants} className="card-premium" style={{ padding: '20px' }}>
                <p className="dist-label">Available Balance</p>
                <h4 style={{ fontSize: '24px', color: 'var(--primary)' }}>Rs {(user?.balance ?? 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</h4>
              </motion.div>
              
              <motion.div variants={itemVariants} className="col-span-2 card-premium" style={{ padding: '20px', background: 'rgba(0, 255, 153, 0.05)', display: 'flex', alignItems: 'center', gap: '16px' }}>
                <Info size={24} style={{ color: 'var(--primary)' }} />
                <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                  Choose a package and enter the amount. Minimum activation amount is <strong>Rs.100</strong> or multiples of 100.
                </p>
              </motion.div>
            </div>

            <motion.div variants={itemVariants} className="card-premium">
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label className="ref-code-label">Target User ID</label>
                    <input 
                      type="text" 
                      name="userId" 
                      placeholder="Enter User ID to activate"
                      style={{ width: '100%', padding: '14px 18px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border)', borderRadius: '14px', color: 'white' }}
                      value={form.userId} 
                      onChange={handleChange} 
                      required
                    />
                  </div>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label className="ref-code-label">Package Type</label>
                    <select
                      name="packageType"
                      style={{ width: '100%', padding: '14px 18px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border)', borderRadius: '14px', color: 'white', appearance: 'none' }}
                      value={form.packageType}
                      onChange={handleChange}
                      required
                    >
                      <option value="" style={{ background: 'var(--bg-card)' }}>Select a Package</option>
                      <option value="basic" style={{ background: 'var(--bg-card)' }}>Basic Package (1% Daily)</option>
                      <option value="standard" style={{ background: 'var(--bg-card)' }}>Standard Package (1.5% Daily)</option>
                      <option value="premium" style={{ background: 'var(--bg-card)' }}>Premium Package (2% Daily)</option>
                    </select>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label className="ref-code-label">Activation Amount </label>
                  <input 
                    type="number" 
                    name="amount" 
                    placeholder="e.g. 100, 200, 500"
                    style={{ width: '100%', padding: '14px 18px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border)', borderRadius: '14px', color: 'white', fontSize: '20px', fontWeight: 700 }}
                    value={form.amount} 
                    onChange={handleChange} 
                    min="100"
                    step="100"
                    required
                  />
                </div>

                <div style={{ padding: '20px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '16px', border: '1px dotted var(--border)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Package Yield</span>
                    <span style={{ fontWeight: 700 }}>Variable Daily ROI</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Total Amount</span>
                    <span style={{ fontWeight: 800, color: 'var(--primary)', fontSize: '18px' }}>Rs {form.amount || '0.00'}</span>
                  </div>
                </div>

                <button onClick={handlePayment} disabled={loading} className="btn-action btn-action-primary" style={{ height: '60px', fontSize: '18px' }}>
                  <Zap size={20} /> {
          loading
          ? "Processing..."
          : "Activate Account Now"
        }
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
