import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Wallet, Landmark, QrCode, ArrowRight, Info, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const Deposit = () => {
    const [amount, setAmount] = useState('');
    const [method, setMethod] = useState('crypto');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!amount || amount <= 0) return toast.error('Please enter a valid amount');
        toast.success('Deposit request submitted! Please complete the payment.');
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold text-slate-900">Add Funds</h2>
                    <p className="text-slate-500">Deposit money into your trading wallet</p>
                </div>
                <div className="bg-primary-50 px-4 py-2 rounded-xl border border-primary-100 flex items-center space-x-3">
                    <Wallet className="w-5 h-5 text-primary-600" />
                    <div>
                        <p className="text-xs text-primary-600 font-bold uppercase">Current Balance</p>
                        <p className="text-lg font-bold text-slate-900">$0.00</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-6">
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="card-premium"
                    >
                        <form onSubmit={handleSubmit} className="space-y-8">
                            <div className="space-y-4">
                                <label className="text-lg font-bold text-slate-900">1. Select Payment Method</label>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <button 
                                        type="button"
                                        onClick={() => setMethod('crypto')}
                                        className={`p-4 rounded-2xl border-2 transition-all flex items-center space-x-4 ${method === 'crypto' ? 'border-primary-600 bg-primary-50' : 'border-slate-100 hover:border-slate-200'}`}
                                    >
                                        <div className={`p-3 rounded-xl ${method === 'crypto' ? 'bg-primary-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                                            <QrCode className="w-6 h-6" />
                                        </div>
                                        <div className="text-left">
                                            <p className="font-bold text-slate-900">Crypto Transfer</p>
                                            <p className="text-xs text-slate-500">USDT, BTC, ETH</p>
                                        </div>
                                    </button>
                                    <button 
                                        type="button"
                                        onClick={() => setMethod('bank')}
                                        className={`p-4 rounded-2xl border-2 transition-all flex items-center space-x-4 ${method === 'bank' ? 'border-primary-600 bg-primary-50' : 'border-slate-100 hover:border-slate-200'}`}
                                    >
                                        <div className={`p-3 rounded-xl ${method === 'bank' ? 'bg-primary-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                                            <Landmark className="w-6 h-6" />
                                        </div>
                                        <div className="text-left">
                                            <p className="font-bold text-slate-900">Bank Wire</p>
                                            <p className="text-xs text-slate-500">Direct deposit</p>
                                        </div>
                                    </button>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <label className="text-lg font-bold text-slate-900">2. Enter Amount</label>
                                <div className="relative">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-bold text-slate-400">$</div>
                                    <input 
                                        type="number" 
                                        required
                                        value={amount}
                                        onChange={(e) => setAmount(e.target.value)}
                                        className="w-full pl-10 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-2xl font-bold focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 outline-none transition-all"
                                        placeholder="0.00"
                                    />
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {[100, 500, 1000, 5000].map((val) => (
                                        <button 
                                            key={val}
                                            type="button"
                                            onClick={() => setAmount(val)}
                                            className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold hover:bg-slate-50 transition-colors"
                                        >
                                            +${val}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <button type="submit" className="w-full btn-primary py-4 flex items-center justify-center space-x-2 text-lg">
                                <span>Continue to Payment</span>
                                <ArrowRight className="w-5 h-5" />
                            </button>
                        </form>
                    </motion.div>
                </div>

                <div className="space-y-6">
                    <div className="bg-slate-900 rounded-3xl p-6 text-white overflow-hidden relative">
                        <div className="relative z-10">
                            <Info className="w-8 h-8 text-primary-400 mb-4" />
                            <h4 className="text-xl font-bold mb-4">Important Notes</h4>
                            <ul className="space-y-4 text-sm text-slate-400">
                                <li className="flex items-start space-x-3">
                                    <div className="w-1.5 h-1.5 rounded-full bg-primary-400 mt-1.5 flex-shrink-0" />
                                    <span>Minimum deposit amount is $10.00.</span>
                                </li>
                                <li className="flex items-start space-x-3">
                                    <div className="w-1.5 h-1.5 rounded-full bg-primary-400 mt-1.5 flex-shrink-0" />
                                    <span>Crypto deposits are usually confirmed within 15-30 minutes.</span>
                                </li>
                                <li className="flex items-start space-x-3">
                                    <div className="w-1.5 h-1.5 rounded-full bg-primary-400 mt-1.5 flex-shrink-0" />
                                    <span>Bank wires may take 1-3 business days.</span>
                                </li>
                            </ul>
                        </div>
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary-600/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
                    </div>

                    <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4 flex items-start space-x-3">
                        <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5" />
                        <p className="text-xs text-amber-700 leading-relaxed">
                            Please ensure you are sending funds from a wallet or account in your name to avoid delays in processing.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Deposit;
