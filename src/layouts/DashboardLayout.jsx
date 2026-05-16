import React, { useState } from 'react';
import { Link, useLocation, Outlet, useNavigate } from 'react-router-dom';
import { 
    LayoutDashboard, 
    User, 
    Users, 
    ArrowLeftRight, 
    FileText, 
    LifeBuoy, 
    LogOut, 
    Menu, 
    X,
    Bell,
    ChevronDown,
    PlusCircle
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

const DashboardLayout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const { user, logout } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    const menuItems = [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
        { name: 'Profile', icon: User, path: '/dash-profile' },
        { name: 'Network', icon: Users, path: '/my-team', subItems: [
            { name: 'Direct Team', path: '/my-direct-team' },
            { name: 'My Team', path: '/my-team' },
            { name: 'Tree View', path: '/my-tree' },
        ]},
        { name: 'Transactions', icon: ArrowLeftRight, path: '/deposit', subItems: [
            { name: 'Deposit', path: '/deposit' },
            { name: 'Withdrawal', path: '/withdrawl' },
            { name: 'Statement', path: '/transaction-statement' },
        ]},
        { name: 'Reports', icon: FileText, path: '/referal-income', subItems: [
            { name: 'Referral Income', path: '/referal-income' },
            { name: 'Level Income', path: '/level-income' },
            { name: 'Cashback', path: '/cashback-income' },
        ]},
        { name: 'Support', icon: LifeBuoy, path: '/generate-ticket' },
    ];

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-slate-50 flex">
            {/* Sidebar */}
            <aside 
                className={`fixed inset-y-0 left-0 z-40 w-64 bg-slate-900 text-slate-400 transition-transform duration-300 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:relative lg:translate-x-0`}
            >
                <div className="h-full flex flex-col">
                    <div className="p-6 flex items-center space-x-3">
                        <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold">T</div>
                        <span className="text-xl font-display font-bold text-white tracking-tight">TradeX</span>
                    </div>

                    <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
                        {menuItems.map((item) => {
                            const isActive = location.pathname === item.path || item.subItems?.some(s => s.path === location.pathname);
                            return (
                                <div key={item.name}>
                                    <Link 
                                        to={item.path}
                                        className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${isActive ? 'bg-primary-600 text-white shadow-lg shadow-primary-900/20' : 'hover:bg-slate-800 hover:text-white'}`}
                                    >
                                        <item.icon className="w-5 h-5" />
                                        <span className="font-medium">{item.name}</span>
                                    </Link>
                                    {item.subItems && isActive && (
                                        <div className="ml-12 mt-2 space-y-1 border-l border-slate-800 pl-4">
                                            {item.subItems.map((sub) => (
                                                <Link 
                                                    key={sub.path}
                                                    to={sub.path}
                                                    className={`block py-2 text-sm transition-colors ${location.pathname === sub.path ? 'text-primary-400 font-semibold' : 'hover:text-white'}`}
                                                >
                                                    {sub.name}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </nav>

                    <div className="p-4 border-t border-slate-800">
                        <button 
                            onClick={handleLogout}
                            className="flex items-center space-x-3 px-4 py-3 w-full rounded-xl text-red-400 hover:bg-red-500/10 transition-colors"
                        >
                            <LogOut className="w-5 h-5" />
                            <span className="font-medium">Logout</span>
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Header */}
                <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-30">
                    <button 
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                        className="p-2 hover:bg-slate-100 rounded-lg lg:hidden"
                    >
                        {isSidebarOpen ? <X /> : <Menu />}
                    </button>

                    <div className="hidden lg:block">
                        <h1 className="text-xl font-bold text-slate-900">
                            {menuItems.find(i => i.path === location.pathname || i.subItems?.some(s => s.path === location.pathname))?.name || 'Dashboard'}
                        </h1>
                    </div>

                    <div className="flex items-center space-x-4">
                        <button className="p-2 hover:bg-slate-100 rounded-full relative text-slate-500">
                            <Bell className="w-6 h-6" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                        </button>

                        <div className="relative">
                            <button 
                                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                                className="flex items-center space-x-3 p-1 pl-3 hover:bg-slate-100 rounded-full transition-colors border border-slate-100"
                            >
                                <div className="text-right hidden sm:block">
                                    <p className="text-sm font-bold text-slate-900 leading-none">{user?.name || 'User'}</p>
                                    <p className="text-xs text-slate-500 mt-1 uppercase tracking-wider">{user?.role || 'User'}</p>
                                </div>
                                <div className="w-10 h-10 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center font-bold">
                                    {user?.name?.[0] || 'U'}
                                </div>
                                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isUserMenuOpen ? 'rotate-180' : ''}`} />
                            </button>

                            <AnimatePresence>
                                {isUserMenuOpen && (
                                    <motion.div 
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 10 }}
                                        className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-50"
                                    >
                                        <Link to="/dash-profile" className="flex items-center space-x-3 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50">
                                            <User className="w-4 h-4" />
                                            <span>My Profile</span>
                                        </Link>
                                        <button onClick={handleLogout} className="flex items-center space-x-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 w-full text-left border-t border-slate-50 mt-1">
                                            <LogOut className="w-4 h-4" />
                                            <span>Logout</span>
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
