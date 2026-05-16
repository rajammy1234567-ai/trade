import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Shield, Copy, Check, Save, Key } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const DashProfile = () => {
    const { user } = useAuth();
    const [copied, setCopied] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(user?.referralCode || '');
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
        toast.success('Referral code copied!');
    };

    const handleUpdate = (e) => {
        e.preventDefault();
        setIsSaving(true);
        setTimeout(() => {
            setIsSaving(false);
            toast.success('Profile updated successfully!');
        }, 1000);
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="card-premium"
            >
                <div className="flex items-center space-x-6 mb-8">
                    <div className="w-24 h-24 bg-primary-600 text-white rounded-2xl flex items-center justify-center text-3xl font-bold shadow-xl shadow-primary-200">
                        {user?.name?.[0] || 'U'}
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-slate-900">{user?.name || 'User'}</h2>
                        <p className="text-slate-500">{user?.email || 'user@example.com'}</p>
                        <div className="mt-2 flex items-center space-x-2">
                            <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-bold rounded-full uppercase tracking-wider">
                                {user?.isActive ? 'Active Account' : 'Inactive Account'}
                            </span>
                            <span className="px-2 py-0.5 bg-primary-100 text-primary-700 text-xs font-bold rounded-full uppercase tracking-wider">
                                {user?.role || 'User'}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                        <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
                            <User className="w-5 h-5 text-primary-600" />
                            <span>Personal Information</span>
                        </h3>
                        
                        <form onSubmit={handleUpdate} className="space-y-4">
                            <div>
                                <label className="text-sm font-semibold text-slate-700 block mb-1">Full Name</label>
                                <input 
                                    type="text" 
                                    defaultValue={user?.name}
                                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all"
                                />
                            </div>
                            <div>
                                <label className="text-sm font-semibold text-slate-700 block mb-1">Email Address</label>
                                <input 
                                    type="email" 
                                    defaultValue={user?.email}
                                    disabled
                                    className="w-full px-4 py-2.5 bg-slate-100 border border-slate-200 rounded-xl text-slate-500 cursor-not-allowed"
                                />
                            </div>
                            <button 
                                type="submit" 
                                disabled={isSaving}
                                className="btn-primary w-full flex items-center justify-center space-x-2"
                            >
                                {isSaving ? 'Saving...' : (
                                    <>
                                        <Save className="w-4 h-4" />
                                        <span>Update Profile</span>
                                    </>
                                )}
                            </button>
                        </form>
                    </div>

                    <div className="space-y-6">
                        <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
                            <Shield className="w-5 h-5 text-primary-600" />
                            <span>Account Security</span>
                        </h3>

                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                            <p className="text-sm text-slate-600 mb-4">Referral Code</p>
                            <div className="flex items-center justify-between bg-white p-3 rounded-lg border border-slate-100">
                                <span className="font-mono font-bold text-primary-600">{user?.referralCode || 'TRADEX123'}</span>
                                <button onClick={handleCopy} className="p-2 hover:bg-slate-50 rounded-lg transition-colors">
                                    {copied ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5 text-slate-400" />}
                                </button>
                            </div>
                        </div>

                        <div className="space-y-4">
                             <button className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl font-medium text-slate-700 hover:bg-slate-50 transition-all flex items-center justify-center space-x-2">
                                <Key className="w-4 h-4" />
                                <span>Change Password</span>
                             </button>
                             <p className="text-xs text-slate-400 text-center">
                                Last login: {new Date().toLocaleString()}
                             </p>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default DashProfile;
