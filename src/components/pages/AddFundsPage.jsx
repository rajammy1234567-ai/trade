import React, { useState } from 'react';
import DashSidebar from "./DashSidebar";
import DashNavbar from "./DashNavbar";
import { motion } from "framer-motion";
import { CreditCard, Building, Bitcoin, DollarSign, CheckCircle2, Copy, Check } from "lucide-react";
import { toast } from "react-hot-toast";
import "./dashboard.css";
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const paymentMethods = [
  { id: "upi", label: "UPI / Razorpay", icon: CreditCard, desc: "UPI, Cards, Netbanking (INR)" },
  { id: "crypto", label: "Cryptocurrency", icon: Bitcoin, desc: "USDT (TRC20 / BEP20)" },
  { id: "bank", label: "Bank Transfer", icon: Building, desc: "Direct IMPS / NEFT Transfer" },
];

const quickAmounts = [100, 500, 1000, 5000, 10000];

const AddFundsPage = () => {
  const navigate = useNavigate();
  const [openSidebar, setOpenSidebar] = useState(false);
  const [amount, setAmount] = useState("");
  const [selectedMethod, setSelectedMethod] = useState("upi");
  const [description, setDescription] = useState("");
  const [txHash, setTxHash] = useState("");
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const { user, refreshUser } = useAuth();

  const cryptoAddress = "TYgq65vXhYfPZ3y1v2C7M9oQfN88888888"; // High-fidelity mock corporate wallet address

  const handleCopy = () => {
    navigator.clipboard.writeText(cryptoAddress);
    setCopied(true);
    toast.success("Wallet address copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    const num = Number.parseFloat(amount);
    if (!amount || Number.isNaN(num) || num <= 0) {
      toast.error("Please enter a valid amount.");
      return;
    }

    if (selectedMethod === "crypto") {
      if (!txHash || txHash.trim().length < 10) {
        toast.error("Please enter a valid Transaction Hash / TxID.");
        return;
      }
      try {
        setLoading(true);
        await api.post("/payment/crypto-deposit", {
          amount: num,
          txHash: txHash.trim(),
          network: "USDT-TRC20"
        });
        setSuccess(true);
        toast.success("Crypto deposit submitted for verification!");
        setTimeout(() => {
          navigate("/deposit-report");
        }, 2000);
      } catch (err) {
        toast.error(err.response?.data?.message || "Failed to submit crypto deposit");
      } finally {
        setLoading(false);
      }
      return;
    }

    if (selectedMethod === "bank") {
      toast.error("Direct Bank Transfer is undergoing server updates. Please use UPI/Razorpay or Crypto for instant deposit.");
      return;
    }

    // Razorpay Flow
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
              description: description || "Deposit to Wallet"
            });

            if (refreshUser) {
              await refreshUser();
            }

            setSuccess(true);
            toast.success("Funds added successfully!");
            setTimeout(() => {
              navigate("/deposit-report");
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
          color: "#00ff99",
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong initializing payment gateway");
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
            <motion.div variants={itemVariants} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
              <div>
                <h1 style={{ fontSize: '32px', fontWeight: 900, marginBottom: '8px' }}>Add Funds</h1>
                <p style={{ color: 'var(--text-muted)' }}>Deposit funds to your Trade Meta account instantly via secure gateways.</p>
              </div>
              <button 
                onClick={() => navigate("/deposit-report")}
                className="nav-action-btn"
                style={{ fontSize: '13px', padding: '10px 20px', height: 'auto', borderRadius: '10px' }}
              >
                Deposit History
              </button>
            </motion.div>

            {success ? (
              <motion.div variants={itemVariants} className="card-premium" style={{ padding: '20px', background: 'rgba(0, 255, 153, 0.1)', display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                <CheckCircle2 size={24} style={{ color: 'var(--primary)' }} />
                <p style={{ fontSize: '15px', color: 'var(--primary)', fontWeight: 600 }}>
                  Deposit submitted successfully! Redirecting to report...
                </p>
              </motion.div>
            ) : null}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '24px' }}>
              
              {/* Payment Settings Card */}
              <motion.div variants={itemVariants} className="card-premium">
                <form onSubmit={handlePayment} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  
                  {/* AMOUNT SECTION */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <label className="ref-code-label" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <DollarSign size={18} style={{ color: 'var(--primary)' }} />
                      Deposit Amount (₹ INR Equivalent)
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
                          ₹{v}
                        </button>
                      ))}
                    </div>

                    <input 
                      type="number" 
                      placeholder="Enter custom deposit amount (Min ₹100)"
                      style={{ width: '100%', padding: '14px 18px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border)', borderRadius: '14px', color: 'white', fontSize: '20px', fontWeight: 700 }}
                      value={amount} 
                      onChange={(e) => setAmount(e.target.value)} 
                      min="100"
                      required
                    />
                  </div>

                  {/* PAYMENT METHOD SECTION */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <label className="ref-code-label" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <CreditCard size={18} style={{ color: 'var(--primary)' }} />
                      Select Payment Method
                    </label>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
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

                  {/* CRYPTO PAYMENT SUB-FORM */}
                  {selectedMethod === "crypto" && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      style={{ padding: '20px', background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--border)', borderRadius: '16px', display: 'flex', flexDirection: 'column', gap: '16px' }}
                    >
                      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', alignItems: 'center' }}>
                        {/* Mock QR Code representation */}
                        <div style={{ width: '120px', height: '120px', background: 'white', borderRadius: '12px', padding: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%' }}>
                            {/* SVG mockup of a standard QR code */}
                            <path d="M0,0 h30 v30 h-30 z M0,10 h20 v10 h-20 z M70,0 h30 v30 h-30 z M80,10 h10 v10 h-10 z M0,70 h30 v30 h-30 z M10,80 h10 v10 h-10 z M40,40 h20 v20 h-20 z" fill="#000" />
                            <rect x="10" y="10" width="10" height="10" fill="#000" />
                            <rect x="80" y="10" width="10" height="10" fill="#000" />
                            <rect x="10" y="80" width="10" height="10" fill="#000" />
                            <rect x="40" y="20" width="10" height="15" fill="#000" />
                            <rect x="25" y="45" width="15" height="10" fill="#000" />
                            <rect x="65" y="65" width="20" height="20" fill="#000" />
                            <rect x="85" y="85" width="15" height="15" fill="#000" />
                          </svg>
                        </div>
                        <div style={{ flex: 1 }}>
                          <h4 style={{ fontSize: '16px', fontWeight: 700, color: 'white', marginBottom: '6px' }}>Direct USDT-TRC20 Wallet</h4>
                          <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '12px' }}>
                            Scan the QR or copy the address below to transfer USDT. Minimum deposit is ₹100 equivalent (~1.2 USDT).
                          </p>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'rgba(0,0,0,0.3)', padding: '10px 14px', borderRadius: '10px', border: '1px solid var(--border)' }}>
                            <span style={{ fontSize: '12px', fontFamily: 'monospace', color: 'white', wordBreak: 'break-all' }}>{cryptoAddress}</span>
                            <button 
                              type="button" 
                              onClick={handleCopy} 
                              style={{ background: 'transparent', border: 'none', color: 'var(--primary)', cursor: 'pointer' }}
                            >
                              {copied ? <Check size={16} /> : <Copy size={16} />}
                            </button>
                          </div>
                        </div>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label className="ref-code-label">Transaction Hash / TxID (USDT transfer check): *</label>
                        <input 
                          type="text" 
                          placeholder="Paste your 64-character transaction hash here"
                          style={{ width: '100%', padding: '12px 16px', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--border)', borderRadius: '10px', color: 'white', fontFamily: 'monospace' }}
                          value={txHash}
                          onChange={(e) => setTxHash(e.target.value)}
                          required={selectedMethod === "crypto"}
                        />
                      </div>
                    </motion.div>
                  )}

                  {/* DESCRIPTION / NOTES SECTION */}
                  {selectedMethod !== "crypto" && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <label className="ref-code-label">Reference Note <span style={{ opacity: 0.5 }}>(optional)</span></label>
                      <textarea 
                        placeholder="Add a custom note to this transaction statement..."
                        rows={2}
                        style={{ width: '100%', padding: '14px 18px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border)', borderRadius: '14px', color: 'white', resize: 'none' }}
                        value={description} 
                        onChange={(e) => setDescription(e.target.value)} 
                      />
                    </div>
                  )}

                  {/* SUMMARY SECTION */}
                  <div style={{ padding: '20px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '16px', border: '1px dotted var(--border)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Selected Gateway</span>
                      <span style={{ fontWeight: 600, color: 'var(--primary)' }}>{paymentMethods.find(m => m.id === selectedMethod)?.label}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Total Amount</span>
                      <span style={{ fontWeight: 800, color: 'var(--primary)', fontSize: '18px' }}>
                        ₹{amount ? Number.parseFloat(amount).toLocaleString("en-IN", { minimumFractionDigits: 2 }) : '0.00'}
                      </span>
                    </div>
                  </div>

                  <button type="submit" disabled={loading || success} className="btn-action btn-action-primary" style={{ height: '60px', fontSize: '18px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    {loading ? (
                      "Processing..."
                    ) : selectedMethod === "crypto" ? (
                      "Submit Crypto Deposit"
                    ) : (
                      "Launch Razorpay Gateway"
                    )}
                  </button>
                </form>
              </motion.div>

            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default AddFundsPage;
