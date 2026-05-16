import React from 'react';
import { motion } from 'framer-motion';
import { 
    Wallet, 
    TrendingUp, 
    Users, 
    ArrowUpRight, 
    ArrowDownLeft,
    Clock,
    DollarSign,
    Percent
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const StatCard = ({ title, value, icon: Icon, trend, color }) => (
    <div className="card-premium flex flex-col justify-between">
        <div className="flex justify-between items-start mb-4">
            <div className={`p-3 rounded-2xl ${color}`}>
                <Icon className="w-6 h-6 text-white" />
            </div>
            {trend && (
                <div className={`flex items-center space-x-1 text-sm font-bold ${trend > 0 ? 'text-green-500' : 'text-red-500'}`}>
                    <span>{trend > 0 ? '+' : ''}{trend}%</span>
                    {trend > 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownLeft className="w-4 h-4" />}
                </div>
            )}
        </div>
        <div>
            <p className="text-slate-500 text-sm font-medium">{title}</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">{value}</h3>
        </div>
    </div>
);

const Dashboard = () => {
    const { user } = useAuth();

    const stats = [
        { title: 'Total Balance', value: `$${user?.balance?.toFixed(2) || '0.00'}`, icon: Wallet, color: 'bg-primary-600', trend: 12.5 },
        { title: 'Total Earnings', value: `$${user?.totalEarnings?.toFixed(2) || '0.00'}`, icon: TrendingUp, color: 'bg-green-600', trend: 8.2 },
        { title: 'Referral Income', value: `$${user?.referralEarnings?.toFixed(2) || '0.00'}`, icon: Users, color: 'bg-blue-600', trend: 5.4 },
        { title: 'Active Investment', value: `$0.00`, icon: DollarSign, color: 'bg-amber-600' },
    ];

    const recentTransactions = [
        { id: 1, type: 'Deposit', amount: 500, date: '2024-05-15', status: 'Completed', icon: ArrowUpRight, color: 'text-green-500' },
        { id: 2, type: 'Referral Bonus', amount: 50, date: '2024-05-14', status: 'Completed', icon: Users, color: 'text-blue-500' },
        { id: 3, type: 'Withdrawal', amount: -120, date: '2024-05-12', status: 'Pending', icon: ArrowDownLeft, color: 'text-amber-500' },
    ];

    return (
        <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <motion.div
                        key={stat.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                    >
                        <StatCard {...stat} />
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Transactions */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="lg:col-span-2 card-premium"
                >
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-bold text-slate-900">Recent Transactions</h3>
                        <button className="text-sm font-bold text-primary-600 hover:text-primary-700 transition-colors">View All</button>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="text-left border-b border-slate-100 pb-4">
                                    <th className="font-semibold text-slate-500 text-sm pb-4">Type</th>
                                    <th className="font-semibold text-slate-500 text-sm pb-4">Amount</th>
                                    <th className="font-semibold text-slate-500 text-sm pb-4">Date</th>
                                    <th className="font-semibold text-slate-500 text-sm pb-4">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {recentTransactions.map((tx) => (
                                    <tr key={tx.id} className="group hover:bg-slate-50/50 transition-colors">
                                        <td className="py-4">
                                            <div className="flex items-center space-x-3">
                                                <div className={`p-2 rounded-lg bg-slate-100 ${tx.color}`}>
                                                    <tx.icon className="w-4 h-4" />
                                                </div>
                                                <span className="font-bold text-slate-700">{tx.type}</span>
                                            </div>
                                        </td>
                                        <td className={`py-4 font-bold ${tx.amount > 0 ? 'text-green-600' : 'text-slate-900'}`}>
                                            {tx.amount > 0 ? '+' : ''}${Math.abs(tx.amount)}
                                        </td>
                                        <td className="py-4 text-slate-500 text-sm">{tx.date}</td>
                                        <td className="py-4">
                                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${tx.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                                                {tx.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </motion.div>

                {/* Team Info / Referral */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="card-premium bg-slate-900 text-white border-0"
                >
                    <h3 className="text-xl font-bold mb-6">Referral Program</h3>
                    <div className="space-y-6">
                        <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                            <p className="text-slate-400 text-xs uppercase tracking-wider font-bold mb-2">Your Referral Code</p>
                            <div className="flex items-center justify-between">
                                <span className="text-xl font-mono font-bold text-primary-400">{user?.referralCode || 'TRADEX123'}</span>
                                <button className="p-2 hover:bg-slate-700 rounded-lg transition-colors text-slate-400 hover:text-white">
                                    <Clock className="w-5 h-5" />
                                </button>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <span className="text-slate-400">Total Referrals</span>
                                <span className="font-bold">{user?.teamSize || 0}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-slate-400">Level Earnings</span>
                                <span className="font-bold">${user?.levelEarnings?.toFixed(2) || '0.00'}</span>
                            </div>
                        </div>

                        <button className="w-full btn-primary bg-primary-500 hover:bg-primary-600 border-0 shadow-lg shadow-primary-900/40">
                            Copy Referral Link
                        </button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Dashboard;
