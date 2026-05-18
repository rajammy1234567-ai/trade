import React, { useState } from 'react';
import DashSidebar from "./DashSidebar";
import DashNavbar from "./DashNavbar";
import { motion } from "framer-motion";
import { CreditCard, Building, Bitcoin, DollarSign, CheckCircle2 } from "lucide-react";
import { toast } from "react-hot-toast";
import "./dashboard.css";
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const paymentMethods = [
  { id: "bank", label: "Bank Transfer", icon: Building, desc: "ACH / Wire transfer" },
  { id: "card", label: "Credit / Debit Card", icon: CreditCard, desc: "Visa, MC, Amex" },
  { id: "crypto", label: "Cryptocurrency", icon: Bitcoin, desc: "BTC, ETH, USDT" },
];
const quickAmounts = [100, 500, 1000, 5000, 10000];

const AddFundsPage = () => {
  const navigate = useNavigate();
  const [openSidebar, setOpenSidebar] = useState(false);
  const [amount, setAmount] = useState("");
  const [selectedMethod, setSelectedMethod] = useState("bank");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const { user, refreshUser } = useAuth();

  const handlePayment = async (e) => {
    e.preventDefault();
    const num = Number.parseFloat(amount);
    if (!amount || Number.isNaN(num) || num <= 0) {
      toast.error("Please enter a valid amount.");
      return;
    }
    
    try {
      setLoading(true);
      const { data } = await api.post("/payment/create-order", {
        amount: num,
        purpose: "deposit",
      });

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: data.order.amount,
        currency: data.order.currency,
        name: "TradeMeta",
        description: "Add Funds",
        order_id: data.order.id,

        handler: async function (response) {
          try {
            await api.post("/payment/verify-deposit", {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              amount: num,
              description: description
            });

            if (refreshUser) {
              await refreshUser();
            }

            setSuccess(true);
            toast.success("Funds added successfully!");
            setTimeout(() => {
              navigate("/transaction-statement");
            }, 1500);

          } catch (err) {
            toast.error(err.response?.data?.message || "Payment Verification Failed");
          }
        },

        prefill: {
          name: user?.name,
          email: user?.email,
        },

        theme: {
          color: "#00ff99", // matched with primary color
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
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
            style={{ maxWidth: '800px', margin: '0 auto' }}
          >
            <motion.div variants={itemVariants} className="mb-10">
              <h1 style={{ fontSize: '32px', fontWeight: 900, marginBottom: '8px' }}>Add Funds</h1>
              <p style={{ color: 'var(--text-muted)' }}>Deposit funds to your Trade Meta account. All transactions are securely processed.</p>
            </motion.div>

            {success ? (
              <motion.div variants={itemVariants} className="card-premium" style={{ padding: '20px', background: 'rgba(0, 255, 153, 0.1)', display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                <CheckCircle2 size={24} style={{ color: 'var(--primary)' }} />
                <p style={{ fontSize: '15px', color: 'var(--primary)', fontWeight: 600 }}>
                  Deposit submitted successfully! Redirecting...
                </p>
              </motion.div>
            ) : null}

            <motion.div variants={itemVariants} className="card-premium">
              <form onSubmit={handlePayment} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                
                {/* AMOUNT SECTION */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <label className="ref-code-label" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <DollarSign size={18} style={{ color: 'var(--primary)' }} />
                    Deposit Amount
                  </label>
                  
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '8px' }}>
                    {quickAmounts.map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setAmount(v.toString())}
                        style={{
                          padding: '8px 16px',
                          borderRadius: '8px',
                          border: Number.parseFloat(amount) === v ? '1px solid var(--primary)' : '1px solid var(--border)',
                          background: Number.parseFloat(amount) === v ? 'rgba(0, 255, 153, 0.1)' : 'rgba(0,0,0,0.2)',
                          color: Number.parseFloat(amount) === v ? 'var(--primary)' : 'white',
                          fontWeight: 600,
                          cursor: 'pointer',
                          transition: 'all 0.2s ease'
                        }}
                      >
                        Rs {v}
                      </button>
                    ))}
                  </div>

                  <input 
                    type="number" 
                    placeholder="Enter custom amount"
                    style={{ width: '100%', padding: '14px 18px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border)', borderRadius: '14px', color: 'white', fontSize: '20px', fontWeight: 700 }}
                    value={amount} 
                    onChange={(e) => setAmount(e.target.value)} 
                    min="1"
                    required
                  />
                </div>

                {/* PAYMENT METHOD SECTION */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <label className="ref-code-label" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CreditCard size={18} style={{ color: 'var(--primary)' }} />
                    Payment Method
                  </label>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
                    {paymentMethods.map(({ id, label, icon: Icon, desc }) => (
                      <div
                        key={id}
                        onClick={() => setSelectedMethod(id)}
                        style={{
                          padding: '16px',
                          borderRadius: '12px',
                          border: selectedMethod === id ? '1px solid var(--primary)' : '1px solid var(--border)',
                          background: selectedMethod === id ? 'rgba(0, 255, 153, 0.05)' : 'rgba(0,0,0,0.2)',
                          cursor: 'pointer',
                          transition: 'all 0.2s ease',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '8px'
                        }}
                      >
                        <Icon size={24} style={{ color: selectedMethod === id ? 'var(--primary)' : 'var(--text-muted)' }} />
                        <span style={{ fontWeight: 600, color: selectedMethod === id ? 'var(--primary)' : 'white' }}>{label}</span>
                        <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{desc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* DESCRIPTION SECTION */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label className="ref-code-label">Description <span style={{ opacity: 0.5 }}>(optional)</span></label>
                  <textarea 
                    placeholder="Reference note for this deposit..."
                    rows={3}
                    style={{ width: '100%', padding: '14px 18px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border)', borderRadius: '14px', color: 'white', resize: 'none' }}
                    value={description} 
                    onChange={(e) => setDescription(e.target.value)} 
                  />
                </div>

                <div style={{ padding: '20px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '16px', border: '1px dotted var(--border)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Selected Method</span>
                    <span style={{ fontWeight: 600, color: 'var(--primary)' }}>{paymentMethods.find(m => m.id === selectedMethod)?.label}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Total Amount</span>
                    <span style={{ fontWeight: 800, color: 'var(--primary)', fontSize: '18px' }}>
                      Rs {amount ? Number.parseFloat(amount).toLocaleString() : '0.00'}
                    </span>
                  </div>
                </div>

                <button type="submit" disabled={loading || success} className="btn-action btn-action-primary" style={{ height: '60px', fontSize: '18px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  {loading ? (
                    "Processing Deposit..."
                  ) : (
                    <>Confirm Deposit</>
                  )}
                </button>
              </form>
            </motion.div>
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default AddFundsPage;
